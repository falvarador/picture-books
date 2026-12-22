import {
  BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, Group, Material,
  Mesh, MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector3,
} from 'three';

export type Position = [number, number, number];
export type Ring = [front: number, low: number, back: number, high: number, width: number];
export const paint = (color: string) => new MeshStandardMaterial({ color, roughness: .86 });

// Pigment follows the surface in object space. The fine edge darkening
// also separates the silhouette from the bright clearing.
export function watercolor() {
  const material = new MeshStandardMaterial({vertexColors:true, roughness:.97});
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 paper;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n paper = position;');
    shader.fragmentShader = `
      varying vec3 paper;
      float grain(vec3 p) {
        p = fract(p * .1031);
        p += dot(p,p.yzx + 33.33);
        return fract((p.x+p.y)*p.z);
      }
      float pigment(vec3 p) {
        vec3 i = floor(p);
        vec3 f = smoothstep(vec3(0.),vec3(1.),fract(p));
        vec3 x = vec3(1.,0.,0.), y=x.zxy, z=x.yzx;
        return mix(
          mix(mix(grain(i),grain(i+x),f.x),mix(grain(i+y),grain(i+x+y),f.x),f.y),
          mix(mix(grain(i+z),grain(i+x+z),f.x),mix(grain(i+y+z),grain(i+1.),f.x),f.y),f.z);
      }
    ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
      float wash = .25*(pigment(paper*8.)-.5) + .22*(pigment(paper*31.)-.5)
                 + .13*(pigment(paper*120.)-.5);
      float edge = 1.-smoothstep(.07,.32,abs(dot(normalize(vViewPosition),normal)));
      outgoingLight = mix(outgoingLight * (1.+wash), vec3(.083,.032,.014),edge*.76);
      #include <opaque_fragment>
    `);
  };
  return material;
}

export function oval(parent: Group, material: Material, center: Position, size: Position) {
  const mesh = new Mesh(new SphereGeometry(1, 16, 12), material);
  mesh.position.set(...center);
  mesh.scale.set(...size);
  parent.add(mesh);
  return mesh;
}

export function stroke(parent: Group, material: Material, radius: number, points: Position[]) {
  const path = new CatmullRomCurve3(points.map(p => new Vector3(...p)));
  const line = new Mesh(new TubeGeometry(path, 32, radius, 8), material);
  parent.add(line);
  return line;
}

// The front and back edges follow separate curves so a single surface can
// bend from the throat around the belly and out to the very tip of the tail.
export function loft(parent: Group, rings: Ring[],
  pigment: (row: number, angle: number, point: Vector3) => Color,
  shape?: (row: number, angle: number, point: Vector3) => void,
) {
  const geometry = new BufferGeometry();
  const front = new CatmullRomCurve3(rings.map(([x, y, , , r]) => new Vector3(x, y, r)), false, 'catmullrom');
  const back = new CatmullRomCurve3(rings.map(([, , x, y, r]) => new Vector3(x, y, r)), false, 'catmullrom');
  const sides = 80;
  const rows = (rings.length - 1) * 6;
  const positions: number[] = [], colors: number[] = [], indices: number[] = [];

  function surface(row: number, angle: number) {
    const t = row / (rings.length - 1);
    const a = front.getPoint(t);
    const b = back.getPoint(t);
    const point = a.lerp(b, .5 - .5 * Math.cos(angle));
    point.z *= Math.sin(angle);
    shape?.(row, angle, point);
    return point;
  }

  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j < sides; j++) {
      const angle = j * Math.PI * 2 / sides;
      const p = surface(i / 6, angle);
      positions.push(p.x, p.y, p.z);
      const c = pigment(i / 6, angle, p);
      const wash = .036 * Math.sin(17*p.x + 9*p.z) * Math.cos(14*p.y)
        + .026 * Math.cos(29*p.y - 22*p.x) * Math.sin(24*p.z + 18*p.y);
      colors.push(...c.multiplyScalar(1 + wash).toArray());
      if (i === rows) continue;
      const k = i * sides + j;
      const next = i * sides + (j + 1) % sides;
      indices.push(k, k + sides, next, next, k + sides, next + sides);
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new Mesh(geometry, watercolor());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return { mesh, surface };
}
