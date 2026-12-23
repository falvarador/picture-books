import { isRiverEffect, type Effect } from './effect-icons';
import { playRiverEffect, type RiverShape } from './river-effects';

const svgNS = 'http://www.w3.org/2000/svg';
export type Shape = 'star' | 'heart' | 'butterfly' | 'ray' | 'drop' | 'ripple' | 'stone' | 'leaf' | 'twig' | 'wind' | 'firefly' | RiverShape;
export type Frame = [x: number, y: number, scale?: number, angle?: number, opacity?: number, offset?: number];
type Point = [x: number, y: number];

const transform = ([x, y, scale = 1, angle = 0]: Frame) =>
  `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${scale})`;

// All distances are in cast coordinates, including the current pointer and scroll offsets.
export function playSceneEffect(cast: HTMLElement, effect: Exclude<Effect, 'golden-leaves'>) {
  const bounds = cast.getBoundingClientRect();
  const art = document.createElementNS(svgNS, 'svg');
  art.setAttribute('viewBox', '0 0 1000 645');
  art.setAttribute('preserveAspectRatio', 'none');
  art.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none';
  const animations: Animation[] = [];
  const actors = new Map<string, HTMLElement>();
  cast.querySelectorAll<HTMLElement>('.actor, .attachment').forEach(actor => {
    const role = actor.querySelector<HTMLElement>('.pose')?.dataset.role;
    if (role) actors.set(role, actor);
  });

  function anchor(role: string, u = .5, v = .5): Point {
    const box = actors.get(role)?.getBoundingClientRect() ?? bounds;
    return [
      (box.left + u * box.width - bounds.left) * 1000 / bounds.width,
      (box.top + v * box.height - bounds.top) * 645 / bounds.height,
    ];
  }

  function animate(node: Element, frames: Keyframe[], duration: number, delay: number, easing = 'ease-in-out') {
    animations.push(node.animate(frames, { duration, delay, easing, fill: 'both' }));
  }

  function paint(shape: Shape, frames: Frame[], duration: number, delay = 0, easing?: string) {
    const group = document.createElementNS(svgNS, 'g');
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', '#fx-' + shape);
    group.append(use);
    art.append(group);
    animate(group, frames.map(frame => ({
      transform: transform(frame), opacity: frame[4] ?? 1, offset: frame[5] ?? null,
    })), duration, delay, easing);
    return use;
  }

  // Add a gesture on top of the existing parallax and idle pose.
  function gesture(role: string, offsets: Point[], duration: number, delay = 0) {
    const actor = actors.get(role);
    if (!actor) return;
    const path: Point[] = [[0, 0], ...offsets, [0, 0]];
    animate(actor, path.map(([x, y]) => ({
      transform: `translate(${x * bounds.width / 1000}px, ${y * bounds.height / 645}px)`,
      composite: 'add',
    })), duration, delay);
  }

  function twinkle(x: number, y: number, size: number, delay: number, duration = 950) {
    paint('star', [[x, y, 0, -45, 0], [x, y, size], [x, y - 15, 0, 65, 0]], duration, delay);
  }

  function ripple(x: number, y: number, delay: number) {
    paint('ripple', [[x,y,.2,0,0], [x,y,.8], [x,y,1.75,0,0]], 950, delay, 'ease-out');
  }

  function scatter(shape: Shape, x: number, y: number, count: number, delay: number) {
    for (let i = 0; i < count; i++) {
      const dx = (i / (count - 1) - .5) * 515;
      const height = 90 + (i * 67) % 170;
      const size = (shape === 'drop' ? .45 : shape === 'twig' ? .36 : .2) * (1 + (i % 4) * .3);
      const path: Frame[] = [];
      for (let step = 0; step <= 8; step++) {
        const t = step / 8;
        path.push([x + dx * t, y - 4 * height * t * (1 - t), size, dx * .17 + t * (shape === 'drop' ? 175 : 410), step === 0 || step === 8 ? 0 : 1]);
      }
      paint(shape, path, 900 + (i % 5) * 110, delay + (i % 3) * 75, 'linear');
    }
  }

  function starPath(points: Point[], start: number, step: number, size: number) {
    points.forEach(([x,y], i) => {
      const delay = start + i * step;
      if (i > 0) {
        const [a,b] = points[i - 1];
        const link = document.createElementNS(svgNS, 'path');
        link.setAttribute('d', `M0 0L${x-a} ${y-b}`);
        link.setAttribute('stroke', '#ffe7a1');
        link.setAttribute('stroke-width', '4');
        art.append(link);
        const origin = `translate(${a}px,${b}px)`;
        animate(link, [
          { transform: origin + ' scale(0)', opacity: 0 },
          { transform: origin, opacity: .95, offset: step / 2600 },
          { transform: origin, opacity: .85, offset: .75 },
          { transform: origin, opacity: 0 },
        ], 2600, delay - step, 'linear');
      }
      paint('star', [[x,y,0,-60,0], [x,y,size], [x,y,size*.74], [x,y,size], [x,y,0,70,0]], 2600, delay);
    });
  }

  if (['sunbeams', 'bridge', 'leaf-trail', 'wind', 'canopy-light'].includes(effect)) cast.prepend(art);
  else cast.append(art);

  if (isRiverEffect(effect)) {
    playRiverEffect(effect, { actors, anchor, animate, paint, twinkle, ripple });
  } else switch (effect) {
    case 'meadow': {
      ['stegosaurus', 'longneck', 'duckbill', 'triceratops'].forEach((role,i) => {
        const [x,y] = anchor(role, .5, .96);
        gesture(role, [[0,6], [0,-72], [0,0]], 940, i * 225);
        const wing = paint('butterfly', [
          [x,y,.2,0,0], [x-60,y-170,1.1,-20], [x+55,y-285,1,25],
          [x-35,y-360,.95,-12], [x+70,y-550,.55,32,0],
        ], 3400, i * 225 + 300, 'ease-out');
        animations.push(wing.animate([{ transform: 'scaleX(.25)' }, { transform: 'scaleX(1)' }],
          { duration: 155, iterations: 26, direction: 'alternate' }));
      });
      break;
    }
    case 'kindness': {
      const [x,y] = anchor('elder', .08, .31);
      gesture('elder', [[-9,12], [0,-4]], 1200);
      ['longneck','duckbill'].forEach((role,i) => {
        const [a,b] = anchor(role, .65, -.14);
        paint('heart', [[x,y,0,0,0], [x-90,y-105,.78,-18], [a,b,1.15,8], [a,b-22,.96], [a,b-94,.7,0,0]], 3000, i*570);
        gesture(role, [[0,-18], [0,5]], 1000, 1150+i*570);
        for (let j=0;j<6;j++) twinkle(a+74*Math.cos(j), b+63*Math.sin(j), .48, 1200+i*570+j*60);
      });
      break;
    }
    case 'sunbeams':
      for (let i=0;i<6;i++) {
        const x = 210+i*122;
        paint('ray', [[x+80,55,.82,28,0], [x,65,1.13,33,.78], [x-85,90,1,39,0]], 3300, i*145);
      }
      for (let i=0;i<35;i++) twinkle(55+i*167%890, -80+i*97%615, .42+i%4*.2, 220+i*75, 1300);
      gesture('flyer', [[45,-42], [86,-16]], 3000);
      break;
    case 'splash': {
      const [x,y] = anchor('duckbill', .5, .77);
      gesture('duckbill', [[0,12], [6,-34], [0,10], [-10,-28]], 1950);
      for (const delay of [290, 1210]) {
        ripple(x,y+23,delay);
        scatter('drop',x,y,17,delay);
        ripple(x,y+25,delay+420);
      }
      break;
    }
    case 'bridge': {
      gesture('triceratops', [[-23,0], [46,-5], [41,-5]], 2100);
      gesture('flyer', [[56,-56], [75,-9]], 2600);
      for (let i=0;i<5;i++) {
        const x=805-i*44, y=547-i*72, scale=1.06-i*.085, delay=475+i*285;
        ripple(x,y+20,delay+430);
        paint('stone', [[x-80,y-195,scale*.6,-28,0], [x,y,scale], [x,y-7,scale], [x,y,scale], [x,y,scale], [x,y,scale,0,0]], 2690,delay,'linear');
        twinkle(x+44,y-21,.72,delay+560);
      }
      break;
    }
    case 'branches': {
      const [x,y] = anchor('triceratops', .67, .6);
      gesture('triceratops', [[-56,0], [44,-6], [35,0], [42,-2]], 1900);
      scatter('twig',x+32,y,9,705);
      scatter('leaf',x+32,y-45,12,755);
      gesture('stegosaurus', [[-15,-38]], 770, 700);
      for (let i=0;i<5;i++) twinkle(x-45+i*37,y-76+i%2*41,.8,710+i*55);
      break;
    }
    case 'leaf-trail':
      gesture('stegosaurus', [[35,-12], [49,1]], 2450);
      for (let i=0;i<7;i++) {
        const x=865-i*60+(i%2)*73, y=595-i*70, scale=1.06-i*.067, angle=i%2?29:-15;
        paint('leaf', [[x-90,y-260,.2,-90,0], [x+25,y-115,scale,33], [x,y,scale,angle],
          [x,y,scale,angle], [x,y,scale,angle], [x,y,scale,angle,0]], 2820, i*265);
        twinkle(x+32,y-15,.57,i*265+990);
      }
      break;
    case 'wind':
      art.style.maskImage = 'linear-gradient(90deg, transparent, black 9% 90%, transparent)';
      gesture('flyer', [[25,-27], [-98,16], [-75,18], [13,-45]], 3260);
      for (let i=0;i<7;i++) {
        const y=20+i*60;
        paint('wind', [[1090,y,.4,0,0], [880,y-30,.9,-5,.9], [370,y+10,1.2,4,.75], [-85,y,.6,0,0]], 1660, i*230,'linear');
      }
      for (let i=0;i<16;i++) {
        const y=i*179%515;
        paint('leaf', [[1050,y,.16,0,0], [710,y-65,.25,130], [330,y+48,.3,290], [-30,y-.5,.15,460,0]], 1430+i%4*120, i*103,'linear');
      }
      break;
    case 'climb': {
      const chain = ['stegosaurus','duckbill','triceratops','longneck'];
      const points = chain.map(role => {
        const [x,y] = anchor(role,.5,0);
        return [x,y-94] as Point;
      });
      const [x,y] = points[3];
      points.push([x+92, y-60]);
      starPath(points, 120, 330, .94);
      chain.forEach((role,i) => gesture(role, [[13,-22],[24,-36],[22,-34]], 2020, 235*i));
      gesture('flyer', [[95,-50],[142,-62]], 2600);
      break;
    }
    case 'fireflies':
      for (let i=0;i<23;i++) {
        const x=80+i*257%820, y=30+i*163%400, size=.62+(i%4)*.17;
        paint('firefly', [[x,620,0,0,0], [x+69,y+83,size,28], [x-50,y,size*.65,-28],
          [x+30,y-81,size,15], [x-59,y-233,.25,-30,0]], 3560+i%4*230, i*72);
      }
      gesture('elder', [[8,17],[3,-5]], 2400);
      break;
    case 'constellation': {
      const points: Point[] = [
        [640,-60], [579,-110], [507,-104], [467,-51], [483,8], [547,58], [640,126],
        [733,58], [797,8], [813,-51], [773,-104], [701,-110], [640,-60],
      ];
      starPath(points, 0, 144, .78);
      paint('heart', [[640,0,0,0,0],[640,0,1.4],[640,0,1.1],[640,0,1.35],[640,-25,0,0,0]], 2050, 1470, 'ease-out');
      for (let i=0;i<22;i++) twinkle(60+i*197%875, -50+i*83%440, .5+i%3*.21, 1050+i*92);
      gesture('duckbill', [[0,-60]], 800, 1620);
      break;
    }
  }

  const dispose = () => {
    animations.forEach(animation => animation.cancel());
    animations.length = 0;
    art.remove();
  };
  Promise.all(animations.map(animation => animation.finished)).then(dispose, () => {});
  return {
    dispose,
    pause(paused: boolean) {
      for (const animation of animations) {
        if (paused && animation.playState === 'running') animation.pause();
        if (!paused && animation.playState === 'paused') animation.play();
      }
    },
  };
}
