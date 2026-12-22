import { AnimationMixer, LoopOnce, LoopRepeat, MathUtils, Mesh, SkinnedMesh, Vector3, type AnimationAction } from 'three';
import { loadCharacter } from '../character-model/loader';
import { emotions, type Emotion } from '../character-model/emotions';
import { createTurnRig } from './turn';

type Gesture = 'Greet' | 'Curious' | Emotion;
const scale = .74;

export async function loadActor(url: string) {
  const {scene:model, animations} = await loadCharacter(url);
  const mixer = new AnimationMixer(model);
  const action = (name:string) => mixer.clipAction(animations.find(clip=>clip.name===name)!);
  const idle = action('Breathe').play();
  const walk = action('Walk').play();
  const gestures: Record<string,AnimationAction> = { Greet:action('Greet'), Curious:action('Curious'),
    ...Object.fromEntries(Object.keys(emotions).map(name=>[name,action(name)])) };
  const speed = 1.12 * scale / walk.getClip().duration;
  let gesture: Gesture | undefined;
  for (const clip of Object.values(gestures)) {
    clip.setLoop(LoopOnce,1);
    clip.clampWhenFinished = true;
    clip.setEffectiveWeight(0);
  }
  gestures.Curious.setDuration(5);
  const turn = createTurnRig(model);
  let walkWeight = 0;

  model.traverse(obj => {
    if (obj instanceof SkinnedMesh) {
      obj.castShadow = obj.name.startsWith('Skin');
      // Animated geometry can leave the bounds computed on its first frame.
      obj.frustumCulled = false;
    }
  });
  model.updateMatrixWorld(true);
  const head = model.getObjectByName('Head')!;
  const center = head.worldToLocal(new Vector3(0,5.28,1.68));
  const nose = head.worldToLocal(new Vector3(0,5.36,2.39));
  const feet = ['RightFore','RightHind','LeftFore','LeftHind'].map(name=>model.getObjectByName(name+'Foot')!);
  model.scale.setScalar(scale);

  function react(name?: Gesture, restart=false) {
    if (gesture===name && !restart) return;
    if (!name && restart && gesture) gestures[gesture].stop().setEffectiveWeight(0);
    gesture = name;
    if (name) gestures[name].reset().play();
  }
  function showEmotion(name:Emotion, still:boolean) {
    react(name,true);
    const clip=gestures[name];
    clip.setLoop(LoopRepeat,Infinity).setDuration(4.5);
    if (still) {
      for (const action of Object.values(gestures)) action.setEffectiveWeight(0);
      clip.time=clip.getClip().duration*(name==='Hope' ? .8 : .52);
      clip.setEffectiveWeight(1);
      walkWeight=0;
    }
  }
  function update(dt:number, moving:boolean) {
    const previous = walkWeight;
    if (moving && !walkWeight) walk.reset().play();
    walkWeight = MathUtils.clamp(previous+(moving ? 1 : -1)*dt/.24,0,1);
    walk.setEffectiveWeight(walkWeight);
    // Fade out the prior expression before assigning the remaining weight
    // to the current action. A quick tap never resets the whole face.
    let remaining = 1-walkWeight;
    for (const [name,clip] of Object.entries(gestures)) {
      if (name===gesture) continue;
      const weight = MathUtils.clamp(clip.weight-dt/.21,0,remaining);
      clip.setEffectiveWeight(weight);
      if (weight===0 && clip.isScheduled()) clip.stop();
      remaining-=weight;
    }
    if (gesture) {
      const clip=gestures[gesture];
      const left=(clip.getClip().duration-clip.time)/clip.timeScale;
      const weight=Math.min(remaining,clip.weight+dt/.21,clip.loop===LoopRepeat ? 1 : MathUtils.smoothstep(left,0,.24));
      clip.setEffectiveWeight(weight);
      remaining-=weight;
      if (clip.loop===LoopOnce && left<=0) gesture=undefined;
    }
    idle.setEffectiveWeight(remaining);
    mixer.update(dt);
    return speed*dt*(walkWeight+previous)*.5;
  }
  return {
    model, feet, react, update, showEmotion, turn,
    get walking() { return walkWeight>0; },
    headPosition: () => head.localToWorld(center.clone()),
    perch: () => head.localToWorld(nose.clone()),
    dispose() {
      mixer.stopAllAction();
      model.traverse(obj=>{
        if (obj instanceof SkinnedMesh) obj.skeleton.dispose();
        if (obj instanceof Mesh) {
          obj.material.dispose();
          obj.geometry.dispose();
        }
      });
    },
  };
}
