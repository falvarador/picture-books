import * as THREE from 'three';
import { loadCharacter } from '../character-model/loader';

// Crop the illustrated sheet in its native coordinates. Keep one world unit
// per 100 pixels in both views, even when the model is viewed on a phone.
const views = [
  {angle:0, center:226, width:342, face:226, offset:0},
  {angle:90, center:697, width:598, face:511, offset:.19},
  {angle:38, center:1237, width:470, face:1086, offset:.37},
  {angle:180, center:1695, width:389, face:1666, offset:.1},
];

export async function startPreview(root: HTMLElement, signal: AbortSignal) {
  const canvas = root.querySelector('canvas')!;
  const label = root.querySelector('p')!;
  const drawing = root.querySelector<SVGSVGElement>('.drawing')!;
  const cropWindow = drawing.querySelector('svg')!;
  const sheet = drawing.querySelector('image')!;
  const zoom = root.querySelector<HTMLButtonElement>('[data-close]')!;
  const angles = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const motions = [...root.querySelectorAll<HTMLButtonElement>('[data-motion]')];
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4,4,4,-4,.1,60);
  const model = new THREE.Group();
  scene.add(model);
  const mixer = new THREE.AnimationMixer(model);
  let frame=0;
  const observer = new ResizeObserver(updateView);
  function dispose() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    mixer.stopAllAction();
    scene.traverse(obj => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        obj.material.dispose();
        if (obj instanceof THREE.SkinnedMesh) obj.skeleton.dispose();
      }
    });
    renderer.dispose();
  }
  signal.addEventListener('abort', dispose, {once:true});
  const gltf = await loadCharacter(root.dataset.model!).catch(error => {
    dispose();
    throw error;
  });
  model.add(gltf.scene);
  if (signal.aborted) return dispose();
  const key = new THREE.DirectionalLight(0xfff8eb, 1.83);
  key.position.set(4,7,5);
  const rim = new THREE.DirectionalLight(0xffdf9e,1.4);
  rim.position.set(-3,5,-5);
  scene.add(key, rim, new THREE.HemisphereLight(0xfffdf9,0xfff1df,2.24));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.5,5.6), new THREE.ShaderMaterial({
    transparent:true, depthWrite:false,
    vertexShader:'varying vec2 v;void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.28,.14,.05,.32*pow(max(0.,1.-length(v-.5)*2.),2.));}',
  }));
  shadow.rotation.x=-Math.PI/2;
  model.add(shadow);

  let preset=2, angle=views[preset].angle, close=false;
  let motion='', last=0;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  function updateView() {
    const width=canvas.clientWidth, height=canvas.clientHeight;
    if (!width || !height) return;
    const v=views[preset];
    const span=close ? 212 : 678;
    const crop=close ? 232 : v.width;
    const x=(close ? v.face : v.center)-crop/2;
    drawing.setAttribute('viewBox', '0 0 '+crop+' '+span);
    cropWindow.setAttribute('width', String(crop));
    cropWindow.setAttribute('height', String(span));
    sheet.setAttribute('x', String(-x));
    sheet.setAttribute('y', close ? '-71' : '-70');
    const scale = Math.max(span/height, crop/width)/200;
    const density=Math.min(2, Math.max(1.35,devicePixelRatio));
    if (renderer.getPixelRatio()!==density) renderer.setPixelRatio(density);
    if (canvas.width!==Math.floor(width*density) || canvas.height!==Math.floor(height*density))
      renderer.setSize(width,height,false);
    const yaw=THREE.MathUtils.degToRad(angle);
    model.rotation.y=-yaw;
    // Match the mirrored rear instance in the Blender turnaround.
    model.scale.x=preset===3 ? -1 : 1;
    const cx=close ? -1.68*Math.sin(yaw) : v.offset;
    const cy=close ? 5.273 : 2.99;
    camera.position.set(cx,cy+(close ? .13 : .65),22);
    camera.lookAt(cx,cy,0);
    camera.left=-width*scale;
    camera.right=width*scale;
    camera.top=height*scale;
    camera.bottom=-height*scale;
    camera.updateProjectionMatrix();
    render();
  }
  function render() {
    renderer.render(scene,camera);
  }
  function tick(now:number) {
    if (!motion) return;
    if (last) mixer.update(Math.min((now-last)/1000,.08));
    last=now;
    render();
    frame=requestAnimationFrame(tick);
  }
  function play(name:string) {
    cancelAnimationFrame(frame);
    mixer.stopAllAction();
    last=0;
    motion=name;
    const clip=THREE.AnimationClip.findByName(gltf.animations,name);
    if (clip) {
      mixer.clipAction(clip).reset().play();
      frame=requestAnimationFrame(tick);
    }
    motions.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.motion===name)));
    render();
  }
  function choose(index:number) {
    preset=index;
    angle=views[index].angle;
    angles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    updateView();
  }
  function rotate(amount:number) {
    angle+=amount;
    angles.forEach(b=>b.setAttribute('aria-pressed','false'));
    updateView();
  }
  angles.forEach((b,i)=>b.addEventListener('click',()=>choose(i),{signal}));
  zoom.addEventListener('click',()=>{
    close=!close;
    zoom.setAttribute('aria-pressed',String(close));
    updateView();
  },{signal});
  motions.forEach(b=>b.addEventListener('click',()=>play(b.dataset.motion!),{signal}));
  let pointerX=0;
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId);
    pointerX=e.clientX;
  },{signal});
  canvas.addEventListener('pointermove',e=>{
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    rotate((pointerX-e.clientX)*.53);
    pointerX=e.clientX;
  },{signal});
  canvas.addEventListener('keydown',e=>{
    if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
      e.preventDefault();
      rotate(e.key==='ArrowLeft'?10:-10);
    }
    if (e.key==='Home') choose(preset);
  },{signal});
  media.addEventListener('change',()=>{if (media.matches) play('');},{signal});
  root.dataset.ready='true';
  label.textContent='Arrastra el modelo para girarlo o elige un ángulo para comparar.';
  observer.observe(canvas);
  choose(2);
}
