import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { AnimationMixer, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { emotions } from '../../src/features/character-model/emotions.ts';
import { createTurnRig } from '../../src/features/forest-3d/turn.ts';

const bytes = await readFile(new URL('../../art/longneck/animated.glb', import.meta.url));
const {scene, animations} = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset + bytes.byteLength), ''
);
const mixer = new AnimationMixer(scene);
const skin = scene.getObjectByName('Skin_|_Continuous_sculpt');
assert.ok(skin?.isSkinnedMesh && skin.geometry.attributes.color);
assert.equal(skin.skeleton.bones.length, 40);
const checks = {Breathe:'Head', Curious:'Head', Greet:'LeftCheek', Walk:'LeftForeFoot'};
for (const emotion of Object.keys(emotions)) checks[emotion]='Head';
assert.deepEqual(animations.map(clip => clip.name).sort(),Object.keys(checks).sort());
const turn=createTurnRig(scene);
for (const clip of animations) {
  assert.ok(clip.validate());
  for (const track of clip.tracks) {
    const n = track.getValueSize();
    for (let i=0; i<n; ++i) {
      assert.ok(Math.abs(track.values[i]-track.values.at(i-n)) < .0001, track.name+' loop seam');
    }
  }
  const bone = scene.getObjectByName(checks[clip.name]);
  const action = mixer.clipAction(clip).play();
  mixer.setTime(0);
  const origin = bone.getWorldPosition(new Vector3());
  let travel = 0;
  for (let i=1; i<=24; ++i) {
    mixer.setTime(clip.duration*i/24);
    travel=Math.max(travel,origin.distanceTo(bone.getWorldPosition(new Vector3())));
  }
  assert.ok(travel>.01, clip.name+' has no movement');
  if (clip.name in emotions) {
    for (const bone of ['LeftBrow','RightGaze','LeftCheek']) {
      assert.ok(clip.tracks.some(track=>track.name.startsWith(bone+'.') && track.times.length>2),
        clip.name+' lacks movement on '+bone);
    }
  }
  if (clip.name==='Walk') {
    // Add the stride translation used by the forest and check each toe in
    // world space. The foot may only lift or travel during the swing phase.
    assert.ok(Math.abs(clip.duration-40/24)<1e-5);
    for (const [i,name] of ['RightFore','RightHind','LeftFore','LeftHind'].entries()) {
      const foot=scene.getObjectByName(name+'Foot');
      mixer.setTime((40-i*10)%40/40*clip.duration);
      const toe=foot.worldToLocal(foot.getWorldPosition(new Vector3()).add(new Vector3(0,-.362,.45)));
      let contact, peak=0;
      for (let f=0; f<=40; f+=.25) {
        mixer.setTime(((f+40-i*10)%40)/40*clip.duration);
        const p=foot.localToWorld(toe.clone());
        p.z+=1.12*f/40;
        peak=Math.max(peak,p.y);
        if (f<15) continue;
        contact ??= p.clone();
        assert.ok(Math.abs(p.y)<.001, name+' lifted during support');
        assert.ok(p.distanceTo(contact)<.001, name+' slid during support');
      }
      assert.ok(peak>.13,name+' did not lift');
    }
  }
  if (clip.name==='Greet' || clip.name==='Curious') {
    const gaze=scene.getObjectByName('LeftGaze');
    const cheek=scene.getObjectByName('RightCheek');
    mixer.setTime(0);
    const initial = gaze.quaternion.clone(), rest=cheek.position.clone();
    mixer.setTime(clip.duration/2);
    assert.ok(gaze.quaternion.angleTo(initial)>.05);
    assert.ok(cheek.position.distanceTo(rest)>.03);
  }
  console.log(clip.name, clip.duration+'s', 'loop verified');
  action.stop();
}

for (const yaw of [.36, -.92, 1.6, 2.42, Math.PI, -Math.PI]) {
  const feet=['RightFore','RightHind','LeftFore','LeftHind'].map(name=>{
    const foot=scene.getObjectByName(name+'Foot');
    return {foot, toe:foot.worldToLocal(foot.getWorldPosition(new Vector3()).add(new Vector3(0,-.362,.45)))};
  });
  for (let i=0;i<=480;i++) {
    scene.rotation.y=turn.apply(yaw,i/480);
    let supports=0;
    for (const state of feet) {
      const p=state.foot.localToWorld(state.toe.clone());
      assert.ok(p.y>-.001, 'Foot penetrates ground');
      if (p.y<.0001) {
        supports++;
        state.anchor ??= p;
        assert.ok(state.anchor.distanceTo(p)<.001,'Foot drift in turn');
      } else state.anchor=undefined;
    }
    assert.ok(supports>=2,'Insufficient support');
    turn.restore();
  }
  assert.ok(Math.abs(scene.rotation.y-yaw)<1e-6);
  scene.rotation.y=0;
}
console.log('Turns verified in both directions');
