import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Group,
  MathUtils, Mesh, MeshBasicMaterial, ShadowMaterial, PerspectiveCamera, type Object3D,
  PlaneGeometry, Points, PointsMaterial, SRGBColorSpace, TextureLoader, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { oval, paint, watercolor, type Position } from './sculpt';

function glow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const fade = ctx.createRadialGradient(64,64,0,64,64,64);
  fade.addColorStop(0, '#ffffff');
  fade.addColorStop(.18, '#ffffffdd');
  fade.addColorStop(.51, '#ffffff66');
  fade.addColorStop(1, '#ffffff00');
  ctx.fillStyle = fade;
  ctx.fillRect(0,0,128,128);
  return new CanvasTexture(canvas);
}

// Project the original painting once from the home camera onto a stage floor
// that slopes into a distant backdrop. Moving the camera reveals real depth.
function scenery(image: string, onLoad: () => void) {
  const texture = new TextureLoader().load(image, onLoad);
  texture.colorSpace = SRGBColorSpace;
  const floor = new PlaneGeometry(1,1,120,144);
  const {position, uv} = floor.attributes;
  for (let i=0; i<position.count; i++) {
    const t = position.getY(i) + .5;
    position.setXYZ(i, position.getX(i)*56, .001 + 15*Math.pow(Math.max(0,(t-.57)/.43),2), 8-t*23);
  }
  const backdrop = new Mesh(floor, new MeshBasicMaterial({map: texture,side:DoubleSide}));
  function frame(camera: PerspectiveCamera) {
    const cropX = Math.min(1, Math.pow(camera.aspect / (16/9), .74)) * .94;
    const cropY = Math.min(1, (16/9) / camera.aspect) * .94;
    const p = new Vector3();
    for (let i=0; i<position.count; i++) {
      p.fromBufferAttribute(position,i).project(camera);
      uv.setXY(i, .5 + p.x*.5*cropX, .5 + p.y*.5*cropY);
    }
    uv.needsUpdate = true;
  }
  return {backdrop, frame};
}

function underfoot(map: CanvasTexture, feet: Object3D[]) {
  const shadow = new Group();
  const plane = new PlaneGeometry(1,1);
  function patch(x: number, z: number, w: number, depth: number, opacity: number) {
    const material = new MeshBasicMaterial({map,color:'#281c13',transparent:true,opacity,depthWrite:false});
    const shade = new Mesh(plane,material);
    shade.rotation.x = -Math.PI/2;
    shade.position.set(x,.014,z);
    shade.scale.set(w,depth,1);
    shadow.add(shade);
    return shade;
  }
  patch(-.5,.05,5.3,2.4,.53);
  patch(0,0,3.7,1.95,.58);
  const contacts = feet.map(()=>patch(0,0,1.2,1.22,.91));
  const p = new Vector3();
  function update() {
    feet.forEach((foot,i)=>{
      shadow.worldToLocal(foot.getWorldPosition(p));
      contacts[i].position.set(p.x,.014,p.z+.045);
      contacts[i].material.opacity=.94-.71*MathUtils.smoothstep(p.y,.268,.375);
    });
  }
  return {shadow,update};
}

function randomStream(seed: number) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

function makeBank(side: number) {
  const random = randomStream(side > 0 ? 67 : 357);
  const bank = new Group();
  const pieces: BufferGeometry[] = [];
  const flowers = new Group();
  const petal = paint('#ffcc45'), heart = paint('#c27016');
  const colors = ['#335530','#51722d','#759039','#385e2c','#8f9c37'];
  for (let i=0; i<24; i++) {
    const x = side*random()*6;
    const z = random()*4 - 1;
    const size = .42 + random()*.87 + Math.abs(x)*.07;
    for (let j=0; j<11; j++) {
      const length = size*(.52+random()*.73);
      const angle = random()*Math.PI*2;
      const lift = random()*.75+.19;
      const width = length*(.05+.128*random());
      const g = new PlaneGeometry(1,1,2,8);
      const pos = g.attributes.position;
      const tint = new Color(colors[Math.floor(random()*colors.length)]);
      const shades: number[] = [];
      for (let v=0; v<pos.count; v++) {
        const t = pos.getY(v)+.5, u = pos.getX(v)*2;
        const w = width*Math.pow(Math.sin(t*Math.PI),.83);
        pos.setXYZ(v, u*w, t*length*(lift+.64*(1-t))+Math.abs(u)*w*.29,
          t*length*(1.12-lift*.63));
        shades.push(...tint.clone().multiplyScalar((.35+t*1.15)*(u===0?1.28:1)).toArray());
      }
      g.setAttribute('color',new Float32BufferAttribute(shades,3));
      g.computeVertexNormals();
      g.rotateY(angle);
      g.translate(x,0,z);
      pieces.push(g);
    }
    if (i%3 === 0) {
      const flower = new Group();
      flower.position.set(x, size*.72, z);
      flower.rotation.set(-.63,random()-.5,random()*3);
      for (let j=0; j<7; j++) {
        const a = j*Math.PI*2/7;
        const leaf = oval(flower,petal,[.087*Math.cos(a),.087*Math.sin(a),.02],[.078,.042,.022]);
        leaf.rotation.z = a;
      }
      oval(flower,heart,[0,0,.04],[.061,.061,.041]);
      flower.scale.setScalar(.5+random()*.54);
      flowers.add(flower);
    }
  }
  // Batch the static foliage and flower parts to keep the draw count low.
  const leaves = mergeGeometries(pieces);
  const leafMaterial = watercolor();
  leafMaterial.side = DoubleSide;
  bank.add(new Mesh(leaves,leafMaterial));
  flowers.updateMatrixWorld();
  for (const material of [petal,heart]) {
    const parts: BufferGeometry[] = [];
    flowers.traverse(obj => {
      if (obj instanceof Mesh && obj.material === material) {
        parts.push(obj.geometry.applyMatrix4(obj.matrixWorld));
      }
    });
    bank.add(new Mesh(mergeGeometries(parts), material));
  }
  return bank;
}

export function createClearing(image: string, feet: Object3D[], onLoad: () => void) {
  const {backdrop,frame} = scenery(image, onLoad);
  const halo = glow();
  const forest = new Group();
  const banks = [-1,1].map(makeBank);
  const ground = new Mesh(new PlaneGeometry(12,12),new ShadowMaterial({opacity:.32,color:'#352318'}));
  ground.position.y = .008;
  ground.rotation.x = -Math.PI/2;
  ground.receiveShadow = true;
  forest.add(backdrop, ground, ...banks);
  const random = randomStream(771);
  const dust = new BufferGeometry();
  const coords = Array.from({length:110}, () => [
    (random()-.5)*16,random()*6.6+.3,random()*8-5,
  ]).flat();
  dust.setAttribute('position',new Float32BufferAttribute(coords,3));
  const motes = new Points(dust,new PointsMaterial({
    size:.17, map:halo, transparent:true, depthWrite:false,color:'#fff083',
  }));
  forest.add(motes);
  const contacts = underfoot(halo,feet);
  const light = new Color();
  return {
    forest, shadow: contacts.shadow,
    setLight(timeOfDay?:string) {
      light.set(timeOfDay==='night' ? '#7287bf' : timeOfDay==='dusk' ? '#ffbc83' :
        timeOfDay==='dawn' ? '#ffe5cb' : '#ffffff');
    },
    resize(camera: PerspectiveCamera, width: number) {
      frame(camera);
      banks.forEach((bank,i) => {
        bank.position.set((i===0?-1:1)*Math.max(1.96,width*.275),0,2.8);
        bank.scale.setScalar(MathUtils.clamp(width*.088,.64,1.22));
      });
    },
    animate(time: number,fade:number) {
      contacts.update();
      backdrop.material.color.lerp(light,fade);
      motes.position.y = .17*Math.sin(time*.62);
      motes.rotation.y = .075*Math.sin(time*.43);
      motes.material.opacity = .79+.16*Math.sin(time*1.8);
    },
  };
}

export function createButterfly() {
  const insect = new Group();
  const ink = paint('#502e21'), amber = paint('#ff9b16'), lemon = paint('#fff39b');
  const wings: Group[] = [];
  oval(insect,ink,[0,0,0],[.02,.026,.12]);
  for (const side of [-1,1]) {
    const wing = new Group();
    const lobe = (position: Position, width: number, depth: number, tilt: number) => {
      oval(wing, ink, position, [width,.012,depth]).rotation.y = tilt;
      oval(wing, amber, position, [width*.89,.016,depth*.83]).rotation.y = tilt;
    };
    lobe([.147,0,-.059],.181,.104,.59);
    lobe([.109,0,.064],.104,.079,-.64);
    for (const [x,z] of [[.24,-.16],[.259,-.119],[.24,-.067],[.162,.103]]) {
      oval(wing,lemon,[x,0,z],[.017,.019,.017]);
    }
    wing.scale.x = side;
    insect.add(wing);
    wings.push(wing);
  }
  return {
    insect,
    flap(time: number, perched: number) {
      const angle = MathUtils.lerp(.42+.85*Math.sin(24*time), .78+.27*Math.sin(5*time), perched);
      wings[0].rotation.z = -angle;
      wings[1].rotation.z = angle;
      insect.rotation.set(.76-.6*perched,.5*Math.sin(time*3),.27*Math.cos(time*3.1));
    },
  };
}
