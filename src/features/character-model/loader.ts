import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function addInk(mesh: THREE.SkinnedMesh, thickness: number) {
  const ink = new THREE.MeshBasicMaterial({color:0x57351f,side:THREE.BackSide});
  ink.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\ntransformed += normal * '+thickness.toFixed(4)+';'
    );
  };
  ink.customProgramCacheKey = ()=>'ink'+thickness;
  const shell = new THREE.SkinnedMesh(mesh.geometry, ink);
  shell.bind(mesh.skeleton,mesh.bindMatrix);
  shell.frustumCulled=false;
  mesh.add(shell);
}

function shadeSkin(material: THREE.MeshStandardMaterial) {
  // Warm ink at grazing angles, with the wash anchored to the rest mesh.
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = 'varying vec3 paper;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\npaper = position;'
    );
    shader.fragmentShader = `
      varying vec3 paper;
      float grain(vec3 p) {
        p = fract(p*.1031);
        p += dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float wash(vec3 p) {
        vec3 i=floor(p), f=smoothstep(vec3(0.),vec3(1.),fract(p));
        vec3 a=vec3(1,0,0),b=a.yxz,c=a.zyx;
        return mix(mix(mix(grain(i),grain(i+a),f.x),mix(grain(i+b),grain(i+b+a),f.x),f.y),
                   mix(mix(grain(i+c),grain(i+c+a),f.x),mix(grain(i+c+b),grain(i+c+b+a),f.x),f.y), f.z);
      }
    ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
      float pigment = .82+.17*wash(paper*10.)+.12*wash(paper*39.)+.07*wash(paper*119.);
      float light = smoothstep(.015,.32,abs(dot(normal, normalize(vViewPosition))));
      outgoingLight=mix(vec3(.059,.021,.008),outgoingLight*pigment,.05+.95*light);
      #include <opaque_fragment>
    `);
  };
}

export async function loadCharacter(url: string) {
  const gltf = await new GLTFLoader().loadAsync(url);
  gltf.scene.traverse(obj => {
    if (!(obj instanceof THREE.SkinnedMesh)) return;
    if (obj.name.startsWith('Skin')) {
      obj.material = obj.material.clone();
      shadeSkin(obj.material);
      addInk(obj,.015);
    } else if (obj.name.includes('Nail')) {
      addInk(obj,.009);
    }
  });
  return gltf;
}
