import { Color, Group, MathUtils, Vector3 } from 'three';
import { loft, oval, paint, stroke } from './sculpt';
import { addEye } from './eye';

const { sin, cos, exp, abs, pow } = Math;
const { smoothstep } = MathUtils;

function makeFace() {
  const head = new Group();
  const chocolate = paint('#522d20');
  const nostril = paint('#6a3b22');
  const face = loft(head, [
    [.025,.79,.026,.79,.001],
    [-.21,.752,.27,.752,.264],
    [-.436,.635,.454,.635,.465],
    [-.56,.47,.56,.47,.571],
    [-.614,.246,.619,.246,.63],
    [-.677,.112,.622,.112,.65],
    [-.874,.02,.598,.02,.66],
    [-.986,-.089,.553,-.089,.655],
    [-1.008,-.196,.49,-.196,.608],
    [-.96,-.288,.414,-.288,.546],
    [-.812,-.388,.296,-.388,.45],
    [-.60,-.455,.14,-.455,.327],
    [-.21,-.49,-.209,-.49,.001],
  ], (row, angle, p) => {
    const a = cos(angle);
    const color = new Color('#c28b52').lerp(new Color('#814d2a'), smoothstep(p.y - .22*a,.28,.59));
    const muzzle = smoothstep(row + .8*a, 5.85, 6.9) * smoothstep(a, -.29,.18);
    color.lerp(new Color('#ffda93'), muzzle);
    const brow = exp(-pow((abs(p.z)-.38)/.17,2) - pow((p.y-.48)/.22,2));
    color.lerp(new Color('#efbe7d'),brow*.55);
    const blush = exp(-pow((p.y - .02)/.12,2) - pow((p.x + .31)/.23,2));
    return color.lerp(new Color('#f39264'), .78 * blush);
  }, (row, angle, p) => {
    // Broad, soft muzzle and a smile that lifts both cheeks.
    const a = cos(angle);
    p.z *= 1 + .21 * smoothstep(a,.25,1) * smoothstep(row,4,7);
    p.y += .145 * exp(-pow((a-.32)/.35,2)) * exp(-pow((row-8.7)/2.25,2));
  });

  const mouth = Array.from({length: 41}, (_, i) => {
    const angle = (i/20 - 1) * 1.296;
    const p = face.surface(8.97 - .63 * pow(angle / 1.296, 2), angle);
    p.x -= .005 * cos(angle);
    p.z += .006 * sin(angle);
    return p.toArray();
  });
  stroke(head, chocolate, .015, mouth);
  const eyes = [];
  for (const side of [-1,1]) {
    const corner = mouth[side === 1 ? mouth.length - 1 : 0];
    oval(head, chocolate, corner, [.021,.022,.018]);
    const nose = face.surface(6.68, side*.38);
    const hole = oval(head, nostril, nose.toArray(), [.022,.044,.032]);
    hole.rotation.z = -.7;
    hole.rotation.y = side * .4;

    eyes.push(addEye(head,side,face.surface));
    for (const [row,angle,r] of [[6.46,1.03,.019],[6.81,.91,.014],[6.85,1.13,.022]]) {
      oval(head, paint('#ad693d'), face.surface(row,angle*side).toArray(),[r,r,r]);
    }
  }
  return { head, eyes };
}

export function createLongneck() {
  const model = new Group();
  const { mesh: trunk } = loft(model, [
    [-1.27,3.94,-.67,3.94,.29],
    [-1.274,3.66,-.663,3.66,.317],
    [-1.277,3.33,-.68,3.33,.302],
    [-1.316,2.94,-.715,2.94,.31],
    [-1.34,2.54,-.69,2.56,.359],
    [-1.306,2.12,-.557,2.294,.425],
    [-1.207,1.70,-.29,2.29,.532],
    [-1.025,1.328,.018,2.34,.642],
    [-.743,1.049,.36,2.315,.711],
    [-.274,.853,.716,2.21,.73],
    [.18,.809,1.013,2.019,.681],
    [.612,.874,1.275,1.751,.568],
    [.976,.995,1.552,1.443,.428],
    [1.36,1.034,1.833,1.276,.31],
    [1.737,.982,2.091,1.20,.201],
    [2.125,.987,2.32,1.235,.137],
    [2.481,1.131,2.52,1.311,.079],
    [2.721,1.431,2.722,1.434,.001],
  ], (row,angle,p) => {
    const a = cos(angle);
    const belly = smoothstep(a + .018*sin(row*3), .67,.76);
    const saddleEdge = -.61 + .066*cos(5*row) + .041*cos(9*row);
    const saddle = 1 - smoothstep(a, saddleEdge-.045, saddleEdge+.045);
    const color = new Color('#c28d55').lerp(new Color('#875334'), saddle);
    color.lerp(new Color('#ffe0a1'), belly);
    const flecks = sin(11*p.x + .4*sin(14*p.y)) + cos(23*p.y+.6*cos(9*p.x));
    if (row > 6 && row < 15 && a > saddleEdge && a < -.11) {
      color.lerp(new Color('#9f6238'), smoothstep(flecks,1.35,1.8) * .66);
    }
    return color.multiplyScalar(1 - .2 * smoothstep(p.y,3.1,3.68));
  });

  const feet: Vector3[] = [];
  const nail = paint('#edcc8e');
  for (const side of [-1,1]) {
    for (const hind of [false,true]) {
      const leg = new Group();
      leg.position.set((hind ? .696 : -.707) + side * (hind ? .07 : .045), 0, side * .446);
      model.add(leg);
      const size = hind ? 1.14 : 1;
      const {mesh} = loft(leg, [
        [0,1.84,.001,1.84,.001],
        [-.273,1.61,.26,1.61,.272],
        [-.359,1.41,.36,1.41,.351],
        [-.307,1.105,.36,1.105,.302],
        [-.215,.835,.341,.835,.26],
        [-.232,.599,.273,.599,.245],
        [-.277,.405,.25,.405,.267],
        [-.37,.24,.26,.24,.308],
        [-.412,.12,.263,.12,.318],
        [-.365,.041,.226,.041,.28],
        [0,.028,.001,.028,.001],
      ],(row,angle,p) => new Color('#bc8550')
        .lerp(new Color('#d39d68'),smoothstep(row,6,9))
        .multiplyScalar(.97 - .19*smoothstep(p.y,1.22,1.64) - .15*smoothstep(-side*sin(angle),.15,1)), (_,__,p) => {
        p.z -= side*.11*smoothstep(p.y,1.1,1.88);
        if (hind) p.x -= .11*smoothstep(p.y,1.27,1.88);
      });
      mesh.scale.set(size,hind ? 1.09 : 1,size);
      for (const i of [-1,0,1]) {
        const toe = oval(leg,nail,[(-.381+abs(i)*.09)*size,.113,.201*i*size],[.071*size,.09,.101*size]);
        toe.rotation.y = .68*i;
      }
      feet.push(leg.position.clone());
    }
  }
  const { head, eyes } = makeFace();
  model.add(head);
  const positions = trunk.geometry.getAttribute('position');
  const rest = positions.array.slice();

  function pose(time: number, greeting: number, look: number, gaze: number) {
    const breath = sin(time*2.1);
    const tilt = .055*sin(time*1.27) + .14*greeting;
    const sway = .06*sin(time*.97) + .12*look;
    head.rotation.set(.037*sin(time*1.31) + .14*greeting, .54 + .08*sin(time*.83) + gaze*.18 + look*.21 + greeting*.23, tilt);
    head.position.set(-.99 - .08*greeting,3.942 + breath*.024 - greeting*.18 + look*.075,sway);
    const phase = time % 4.5;
    const blink = Math.max(.024,1 - exp(-pow((phase-3.11)/.077,2)) - exp(-pow((phase-3.51)/.074,2)));
    eyes.forEach(eye => eye(blink,gaze,look));
    for (let i=0; i<positions.count; i++) {
      const x=rest[3*i], y=rest[3*i+1], z=rest[3*i+2];
      const neck = smoothstep(y,2.24,3.73);
      const tail = smoothstep(x,1.1,2.78);
      const ribs = smoothstep(y,1.15,2.3)*(1-neck);
      positions.setXYZ(i, x - .08*neck*greeting,
        y + breath*.019*ribs + neck*(head.position.y-3.942) + tail*.108*sin(time*1.82-x),
        z*(1+.022*ribs*breath) + neck*sway + tail*.44*sin(1.68*time-x*1.24));
    }
    positions.needsUpdate = true;
  }
  return {
    model, pose, feet,
    headPosition: () => head.getWorldPosition(new Vector3()),
    perch: () => head.localToWorld(new Vector3(-.874,.088,0)),
  };
}
