import {
  DirectionalLight, Group, HemisphereLight, Material, MathUtils, Mesh,
  PerspectiveCamera, Points, Scene, Texture, Vector3, WebGLRenderer, PCFShadowMap,
} from 'three';
import { loadActor } from './actor';
import { createButterfly, createClearing } from './clearing';
import { prefersReducedMotion } from '../parallax-engine/parallax-math';
import type { Emotion } from '../character-model/emotions';

export async function mountStage(root: HTMLElement, canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const character = await loadActor(root.dataset.model!);
  const renderer = new WebGLRenderer({canvas,context,antialias:true,alpha:true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(32,1,.1,64);
  const clearing = createClearing(root.dataset.forest!, character.feet, schedule);
  const butterfly = createButterfly();
  const cast = new Group();
  cast.add(character.model,clearing.shadow);
  scene.add(cast,clearing.forest,butterfly.insect);
  const sunlight = new DirectionalLight(0xfff1da,2.55);
  sunlight.position.set(-4,7,4);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024,1024);
  sunlight.shadow.normalBias = .022;
  sunlight.shadow.radius = 4;
  sunlight.shadow.intensity = .64;
  const rim = new DirectionalLight(0xffe7ab,3.16);
  rim.position.set(3,5,-5);
  scene.add(new HemisphereLight(0xfff9ec,0xead4c2,1.93),sunlight,rim);

  const abort = new AbortController();
  const {signal} = abort;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const home = -.65;
  let distance = 13;
  let angle = home, targetAngle = home;
  let pointerX = 0, pointerY = 0, aimX = 0, aimY = 0;
  let zoom = 0;
  let time = 0, flightStart = -10;
  let direction = 0;
  let pivot: {start:number; delta:number; duration:number; elapsed:number} | undefined;
  let inspect = false;
  let deferredReaction: 'Greet' | 'Curious' | undefined;
  let verticalOffset = 0, horizontalOffset = 0;
  let sceneIndex = -1;
  const panel = root.querySelector<HTMLElement>('.moments')!;
  const moments = [...panel.querySelectorAll<HTMLElement>('[data-emotion]')];
  const emotionButton = root.querySelector<HTMLButtonElement>('[data-action="emotions"]')!;
  let recenter = false;
  let close = false;
  let playing = !prefersReducedMotion();
  let frame = 0, last = 0;
  let drag: {x: number; angle: number; moved: boolean} | null = null;
  const zoomButton = root.querySelector<HTMLButtonElement>('[data-action="zoom"]')!;
  const walkButton = root.querySelector<HTMLButtonElement>('[data-action="walk"]')!;
  const focus = new Vector3();

  function positionCamera(factor:number) {
    const track = cast.position.x * (camera.aspect<1 ? .93 : .46);
    focus.set(track,2.08,0).lerp(character.headPosition(),zoom);
    camera.position.set(track+.39*pointerX,3.35+.34*pointerY,distance);
    camera.position.lerp(focus.clone().add(new Vector3(0,.3,Math.max(5.35,3.85/camera.aspect))),zoom);
    camera.lookAt(focus);
    const side=sceneIndex>=0 && panel.offsetLeft>canvas.clientWidth*.5;
    const lift=sceneIndex<0 || side ? 0 : (panel.offsetHeight-48)*.5;
    verticalOffset=MathUtils.lerp(verticalOffset,lift,factor);
    horizontalOffset=MathUtils.lerp(horizontalOffset,side ? canvas.clientWidth*.23 : 0,factor);
    camera.setViewOffset(canvas.clientWidth,canvas.clientHeight,horizontalOffset,verticalOffset,canvas.clientWidth,canvas.clientHeight);
    camera.updateMatrixWorld();
  }
  function resize() {
    const {clientWidth:w,clientHeight:h} = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(2400000/(w*h))));
    renderer.setSize(w,h,false);
    camera.clearViewOffset();
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    distance = Math.max(h<500 ? 14.5 : 13, 8.65/camera.aspect);
    const span = 2*distance*Math.tan(MathUtils.degToRad(camera.fov*.5))*camera.aspect;
    camera.position.set(0,3.35,distance);
    camera.lookAt(0,2.08,0);
    camera.updateMatrixWorld();
    clearing.resize(camera,span);
    schedule();
  }
  function schedule() {
    if (!frame && !document.hidden && !context.isContextLost() && !signal.aborted) {
      frame = requestAnimationFrame(draw);
    }
  }
  function draw(now: number) {
    frame = 0;
    const dt = Math.min(.067,(now-last)/1000);
    last = now;
    if (playing) time += dt;
    const factor = playing ? 1 - Math.exp(-dt*7) : 1;
    zoom = MathUtils.lerp(zoom,Number(close),factor);
    pointerX = MathUtils.lerp(pointerX,aimX,factor);
    pointerY = MathUtils.lerp(pointerY,aimY,factor);
    if (pivot) character.turn.restore();
    if (inspect || (!playing && !pivot)) {
      pivot=undefined;
      angle = MathUtils.lerp(angle,targetAngle,factor);
    }
    const pending = Math.abs(targetAngle-angle)>.0001;
    if (!pivot && !inspect && pending && !character.walking && playing) {
      const delta=targetAngle-angle;
      pivot={start:angle,delta,duration:.36+.86*Math.abs(delta),elapsed:0};
    }
    if (deferredReaction && !pivot && !pending) {
      if (deferredReaction==='Curious') flightStart=time;
      character.react(deferredReaction,true);
      deferredReaction=undefined;
    }
    const advance = character.update(playing ? dt : 0,Boolean(direction) && !pivot && !pending);
    if (pivot) {
      if (playing) pivot.elapsed+=dt;
      const progress=Math.min(1,pivot.elapsed/pivot.duration);
      if (progress<1) angle=pivot.start+character.turn.apply(pivot.delta,progress);
      else {
        angle=pivot.start+pivot.delta;
        pivot=undefined;
      }
    }
    cast.rotation.y = angle;
    if (recenter) {
      cast.position.x = MathUtils.lerp(cast.position.x,0,factor);
      if (Math.abs(cast.position.x)<.001) {
        cast.position.x=0;
        recenter=false;
      }
    } else cast.position.x += Math.sin(cast.rotation.y)*advance;
    if (direction && cast.position.x*direction>=1.35) stopWalk();
    const flight = MathUtils.clamp((time-flightStart)/5,0,1);
    const look = MathUtils.smoothstep(flight,0,.36) * (1-MathUtils.smoothstep(flight,.67,1));
    const arc = Math.sin(Math.PI*look);
    const head = character.headPosition();
    butterfly.insect.position.set(
      head.x + (camera.aspect < .8 ? 1.76 : -1.56) + .16*Math.sin(time*1.75),
      head.y + .16 + .18*Math.cos(time*1.38),
      head.z + .54 + .14*Math.sin(time*1.46),
    );
    butterfly.insect.position.lerp(character.perch(),look);
    butterfly.insect.position.y += .47*arc;
    butterfly.insect.position.z += .87*arc;
    butterfly.flap(time,look);
    butterfly.insect.visible = sceneIndex<0;
    clearing.animate(time,factor);
    positionCamera(factor);
    renderer.render(scene,camera);
    if (root.dataset.ready !== 'true') root.dataset.ready = 'true';
    if (playing) schedule();
  }
  function changeMotion() {
    playing = !prefersReducedMotion();
    root.toggleAttribute('data-still', !playing);
    last = performance.now();
    schedule();
  }
  function face(yaw: number) {
    inspect=false;
    if (!playing && pivot) {
      character.turn.restore();
      pivot=undefined;
    }
    targetAngle = yaw + Math.round((angle-yaw)/(2*Math.PI))*Math.PI*2;
  }
  function stopWalk() {
    if (!direction) return;
    face(-home*direction);
    direction=0;
    walkButton.setAttribute('aria-pressed','false');
    walkButton.querySelector('span')!.textContent='Caminar';
  }
  function moment(index:number) {
    deferredReaction=undefined;
    const open=index>=0;
    sceneIndex=index;
    clearing.setLight(moments[index]?.dataset.light);
    panel.hidden=!open;
    root.toggleAttribute('data-moment',open);
    emotionButton.setAttribute('aria-expanded',String(open));
    close=open;
    flightStart=-10;
    stopWalk();
    face(home);
    moments.forEach((item,i)=>item.hidden=i!==index);
    if (open) {
      const item=moments[index];
      item.querySelector('.copy')!.scrollTop=0;
      character.showEmotion(item.dataset.emotion as Emotion,!playing);
      panel.querySelector<HTMLSelectElement>('select')!.selectedIndex=index;
    } else {
      character.react(undefined,true);
      emotionButton.focus();
    }
    const hash=open ? '#'+moments[index].dataset.scene : '';
    zoomButton.setAttribute('aria-pressed',String(close));
    zoomButton.querySelector('span')!.textContent = close ? 'Alejar' : 'Acercar';
    if (location.hash!==hash) history.replaceState(history.state,'',location.pathname+location.search+hash);
    schedule();
  }
  panel.querySelector('select')!.addEventListener('change',event=>{
    moment((event.target as HTMLSelectElement).selectedIndex);
  },{signal});
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape' && sceneIndex>=0) moment(-1);
  },{signal});
  function handleAction(action: string) {
    deferredReaction=undefined;
    if (action==='emotions') {
      moment(0);
      panel.querySelector('select')!.focus();
      return;
    }
    if (action==='exit') return moment(-1);
    if (action==='next') return moment((sceneIndex+1)%moments.length);
    if (action==='previous') return moment((sceneIndex+moments.length-1)%moments.length);
    if (action==='replay') return moment(sceneIndex);
    if (action==='turn' && !pivot) {
      stopWalk();
      close=false;
      face(angle+(angle>0 ? -Math.PI : Math.PI));
    }
    if (action==='walk' && playing) {
      if (direction) stopWalk();
      else {
        recenter=false;
        direction=cast.position.x<-.1 ? 1 : -1;
        flightStart=-10;
        character.react();
        close=false;
        face(direction*Math.PI/2);
        walkButton.setAttribute('aria-pressed','true');
        walkButton.querySelector('span')!.textContent='Detener';
      }
    } else stopWalk();
    if ((action === 'greet' || action === 'butterfly') && playing) {
      flightStart=-10;
      deferredReaction=action==='greet' ? 'Greet' : 'Curious';
      face(home);
    }
    if (action === 'zoom') close = !close;
    if (action === 'reset' || (action === 'zoom' && close)) {
      face(home);
      if (action === 'reset') {
        close = false;
        flightStart = -10;
        character.react();
        recenter=true;
      }
      aimX = aimY = 0;
    }
    zoomButton.setAttribute('aria-pressed',String(close));
    zoomButton.querySelector('span')!.textContent = close ? 'Alejar' : 'Acercar';
    schedule();
  }
  root.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLElement>('[data-action]');
    if (button) handleAction(button.dataset.action!);
  },{signal});
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    drag = {x:event.clientX,angle,moved:false};
  },{signal});
  canvas.addEventListener('pointermove', event => {
    if (!event.isPrimary) return;
    if (drag) {
      const difference = event.clientX-drag.x;
      if (Math.abs(difference)>4) {
        deferredReaction=undefined;
        stopWalk();
        inspect=true;
        drag.moved = true;
      }
      if (drag.moved) targetAngle = drag.angle + difference * 5 / Math.min(canvas.clientWidth,850);
      schedule();
    } else if (playing && event.pointerType === 'mouse') {
      aimX = 2*event.clientX/canvas.clientWidth-1;
      aimY = 2*event.clientY/canvas.clientHeight-1;
    }
  },{signal});
  canvas.addEventListener('pointerup', event => {
    if (!event.isPrimary) return;
    if (playing && drag && !drag.moved && sceneIndex<0) {
      const p = butterfly.insect.position.clone().project(camera);
      const dx = (1+p.x)*canvas.clientWidth/2 - event.clientX;
      const dy = (1-p.y)*canvas.clientHeight/2 - event.clientY;
      if (Math.hypot(dx,dy) < Math.max(40,canvas.clientHeight*.065)) handleAction('butterfly');
      else handleAction('greet');
    }
    drag = null;
  },{signal});
  canvas.addEventListener('lostpointercapture', () => drag=null,{signal});
  canvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      stopWalk();
      face(targetAngle+(event.key === 'ArrowRight' ? .36 : -.36));
      schedule();
    }
    if (event.key === 'Home') sceneIndex<0 ? handleAction('reset') : moment(sceneIndex);
  },{signal});
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    root.dataset.ready = 'false';
    root.querySelector<HTMLElement>('.fallback')!.hidden = false;
  }, {signal});
  canvas.addEventListener('webglcontextrestored', () => {
    root.querySelector<HTMLElement>('.fallback')!.hidden = true;
    resize();
  }, {signal});
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  motion.addEventListener('change',changeMotion,{signal});
  document.addEventListener('story:motion',changeMotion,{signal});
  document.addEventListener('visibilitychange',schedule,{signal});
  resize();
  changeMotion();
  function syncLocation() {
    const requested = moments.findIndex(item=>'#'+item.dataset.scene===location.hash);
    if (requested!==sceneIndex) moment(requested);
  }
  window.addEventListener('hashchange',syncLocation,{signal});
  syncLocation();
  return () => {
    abort.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    cast.remove(character.model);
    character.dispose();
    const materials = new Set<Material>();
    scene.traverse(child => {
      if (child instanceof Mesh || child instanceof Points) {
        child.geometry.dispose();
        materials.add(child.material);
      }
    });
    materials.forEach(m => {
      if ('map' in m && m.map instanceof Texture) m.map.dispose();
      m.dispose();
    });
    sunlight.shadow.dispose();
    renderer.dispose();
  };
}
