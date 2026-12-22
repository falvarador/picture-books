import {
  BufferGeometry, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, ShaderMaterial, Vector3,
} from 'three';
import { stroke } from './sculpt';

// A curved cap fitted to the forehead keeps the pupil, eyelid and highlights
// together even when the face turns into profile.
export function addEye(head: Group, side: number, surface: (row: number, angle: number) => Vector3) {
  function sample(x: number, y: number, offset: number) {
    const angle = side * (.685 + x*.313);
    const row = 3.7 - y*(y > 0 ? 1.14 : 1.39);
    const p = surface(row,angle);
    p.x -= offset*Math.cos(angle);
    p.z += offset*Math.sin(angle);
    return p;
  }
  const points: number[] = [], coords: number[] = [], triangles: number[] = [];
  const resolution = 28;
  for (let v=0; v<=resolution; v++) {
    for (let u=0; u<=resolution; u++) {
      const x = 2*u/resolution-1, y = 2*v/resolution-1;
      const lift = .012 + .065 * Math.max(0,1-x*x-y*y);
      points.push(...sample(x,y,lift).toArray());
      coords.push(x,y);
      if (u===resolution || v===resolution) continue;
      const i = v*(resolution+1)+u, next = i+resolution+1;
      if (side > 0) triangles.push(i,i+1,next, next,i+1,next+1);
      else triangles.push(i,next,i+1,next,next+1,i+1);
    }
  }
  const cap = new BufferGeometry();
  cap.setAttribute('position',new Float32BufferAttribute(points,3));
  cap.setAttribute('uv',new Float32BufferAttribute(coords,2));
  cap.setIndex(triangles);
  const uniforms = {openEye:{value:1}, gaze:{value:0}, lift:{value:0}, facing:{value:side}};
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 coord;
      uniform float openEye, gaze, lift, facing;
      float circle(vec2 p, float radius) {
        float d = length(p);
        float aa = max(.005,fwidth(d)*.65);
        return 1.-smoothstep(radius-aa, radius+aa, d);
      }
      void main() {
        vec2 p = coord;
        float base = -.33 + .22 * p.x*p.x;
        float lid = mix(base,1.,openEye);
        vec2 opening = vec2(p.x, (p.y - mix(base,0.,openEye))/max(.052,openEye));
        if (length(opening)>1. || p.y>lid) discard;
        vec3 ink = vec3(.062,.021,.011);
        vec3 color = mix(ink,vec3(1.,.934,.77),circle(opening + vec2(0.,.05),.89)*smoothstep(.07,.23,openEye));
        vec2 iris = p + vec2(.218 - gaze*facing, .119 - lift);
        vec3 amber = mix(vec3(.49,.19,.034),vec3(.065,.02,.009), smoothstep(-.79,.52,iris.y));
        color = mix(color,ink,circle(iris,.765)*circle(opening,.96));
        color = mix(color,amber,circle(iris,.69)*circle(opening,.92));
        color = mix(color,vec3(.021,.008,.004),circle(iris-vec2(0.,.052),.54));
        vec2 shine = iris*vec2(facing,1.);
        float lights = circle(shine-vec2(-.22,.38),.186) + circle(shine-vec2(.296,-.22),.063);
        color = mix(ink,mix(color,vec3(1.,.99,.91),lights),smoothstep(.1,.42,openEye));
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  });
  head.add(new Mesh(cap,material));
  const brow = Array.from({length:13},(_,i)=>{
    const x=i/7-.85;
    return sample(x,1.056 + .412*(1-x*x) - .07*x,.004).toArray();
  });
  stroke(head,new MeshBasicMaterial({color:'#65381d'}),.017,brow);
  return (open: number, gaze: number, lift: number) => {
    uniforms.openEye.value = open;
    uniforms.gaze.value = gaze*.13;
    uniforms.lift.value = -lift*.20;
  };
}
