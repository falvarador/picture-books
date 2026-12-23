import type { RiverEffect } from './effect-icons';
import type { Frame, Shape } from './scene-effects';

export type RiverShape = 'gilt' | 'music' | 'question' | 'reed' | 'current' | 'feather';
type Role = 'sapling' | 'elder_tree' | 'songbird' | 'nestlings';
type Stage = {
  actors: Map<string, HTMLElement>;
  anchor(role: Role, u?: number, v?: number): [number, number];
  animate(node: Element, frames: Keyframe[], duration: number, delay: number, easing?: string): void;
  paint(shape: Shape, frames: Frame[], duration: number, delay?: number, easing?: string): void;
  twinkle(x: number, y: number, size: number, delay: number, duration?: number): void;
  ripple(x: number, y: number, delay: number): void;
};

// Times follow the accents of the river cues. The cast spans 1000 × 645 units.
export function playRiverEffect(effect: RiverEffect, stage: Stage) {
  const { actors, anchor, animate, paint, twinkle, ripple } = stage;
  const [root, ground] = anchor('sapling', .5, .98);
  const [crown, top] = anchor('sapling', .5, .08);

  // Rotate at the roots or nest base, preserving the live camera transform.
  function sway(role: Role, angles: number[], duration: number, delay = 0) {
    const actor = actors.get(role);
    if (!actor) return;
    animate(actor, [0, ...angles, 0].map(angle => ({
      transform: `rotate(${angle}deg)`, composite: 'add',
    })), duration, delay);
  }

  function sing(x: number, y: number, direction: number, delay: number, size: number) {
    paint('music', [
      [x, y, .12, 0, 0], [x + direction*53, y-53, size*1.4, -18],
      [x + direction*143, y-96, size*1.4, 16], [x + direction*212, y-153, size*.75, -12, 0],
    ], 1640, delay, 'ease-out');
    twinkle(x + direction*75, y-60, .46, delay+200);
  }

  function fly(path: [number, number, number, number][], duration: number) {
    const bird=actors.get('songbird');
    if (!bird) return;
    animate(bird, path.map(([offset,x,y,angle]) => ({
      offset, transform: `translate3d(${x/10}cqw,${y/6.45}cqh,0) rotate(${angle}deg)`, composite:'add',
    })), duration, 0, 'linear');
  }

  switch (effect) {
    case 'river-current': {
      sway('sapling', [-2.5, 1, -1.5], 2450);
      // The stream passes to the left of the rock supporting the sapling.
      for (let i=0; i<6; i++) {
        const x = root-120-(i%3)*52;
        const y = ground-164+i%2*52;
        paint('current', [[x+96,y,.2,0,0], [x,y+52,.65,-8], [x-48,y+112,.88], [x-158,y+170,.8,-6,0]], 1420, i*226);
      }
      for (const [x,y,delay] of [[root-202,ground-89,220],[root-115,ground-36,1120]]) {
        ripple(x,y,delay);
        ripple(x,y+5,delay+275);
        for (let i=0; i<9; i++) {
          const dx=(i-4)*26, h=65+i*47%130;
          paint('drop', [[x,y,0,0,0],[x+dx*.35,y-h,.65+i%3*.18,dx*.48],
            [x+dx*.7,y-h*.72,.7,145],[x+dx,y,.2,180,0]], 855+i%3*88, delay+i*25);
        }
      }
      paint('leaf', [[root-80,ground-190,.11,0,0],[root-205,ground-140,.28,22],
        [root-148,ground-62,.27,-18],[root-340,ground,.18,30,0]], 2780, 0, 'linear');
      break;
    }
    case 'canopy-light': {
      const [x,y] = anchor('elder_tree', .5, .13);
      sway('elder_tree', [3.7,-2.6,1.7,-.6], 3260);
      sway('sapling', [5,-3,2], 2450, 430);
      for (let i=0; i<5; i++) {
        const a=crown-82+i*122;
        paint('ray', [[a+150,10,.56,30,0],[a+60,80,1.26,23,.88],[a-32,130,.92,18,0]], 2280, i*175);
        for (let j=0; j<4; j++) {
          twinkle(a+j*32-30, top+(y-top)*i/4+Math.sin(j*4+i)*76, .55+j*.22, 180+i*360+j*112, 1160);
        }
        paint('gilt', [[x-60+i*35,y,.1,0,0],[x-136,y+132,.74,65],
          [x-228,y+174,.68,188],[x-320,y+374,.4,342,0]], 2140, i*235);
      }
      break;
    }
    case 'river-whisper': {
      sway('sapling', [-4.4,-3.1,-4], 2930);
      // The tree's whisper travels across the water, then the lights answer.
      const [x,y]=anchor('sapling',.56,.52);
      for (let i=0; i<3; i++) {
        const dx=146+i*51;
        paint('wind', [[x,y,0,0,0],[x-dx*.55,y+35,.38,-22,.84],[x-dx,y+93,.55,-12,0]], 1120, i*235);
        ripple(x-dx,ground-48-i*27,740+i*235);
      }
      for (let i=0; i<15; i++) {
        const angle=i*2.4;
        const a=crown+194*Math.cos(angle), b=top+83+150*Math.sin(angle);
        paint('firefly', [[root-275+i*16,ground-42,0,0,0], [root-214+Math.sin(i)*108,y+Math.cos(i)*69,.76,-24],
          [a,b,.63,22],[a+33,b-42,1.02,-14],[a+8,b-116,.24,15,0]], 2310, 150+i*84);
      }
      break;
    }
    case 'moon-feather': {
      const [x,y]=anchor('elder_tree', .25,.21);
      sway('elder_tree', [-2.5,1.5], 2200);
      sway('sapling', [4,-1.5], 1920, 860);
      paint('feather', [[x,y,0,12,0],[x-130,y+39,.91,-32],[root+103,top-53,1.12,42],
        [root+222,top+68,.88,85],[root+124,ground-88,.82,-27],[root+181,ground-32,.6,48,0]], 2820, 90, 'linear');
      for (let i=0;i<8;i++) twinkle(x-94-i*21,y+41+i*30,.56,300+i*213);
      ripple(root+165,ground-39,2450);
      break;
    }
    case 'scouting-flight': {
      const [x,y]=anchor('songbird');
      const [a,b]=anchor('elder_tree',.65,.19);
      const dx=a-x, dy=b-y;
      fly([[0,0,0,0],[.13,dx*.42,-94,-8],[.29,dx,dy,6],[.4,dx+15,dy+25,9],
        [.53,dx*.65,dy-45,1],[.72,52,78,-11],[.83,76,73,-6],[.95,33,-6,4],[1,0,0,0]], 3130);
      sway('elder_tree', [-2,1], 1750, 515);
      sway('sapling', [4,-2], 1260, 1930);
      for (let i=0;i<3;i++) {
        paint('wind', [[x+82,y+i*46,.1,7,0],[x-110,y-38+i*46,.87,6,.92],
          [a-198,b+46+i*36,.4,-16,0]], 1400, i*162);
        paint('leaf', [[a,b,0,0,0],[a+90,b+i*45,.27,77],[x+80,y+i*57,.35,170],
          [x+165,y+148,.2,322,0]], 1960, 900+i*150);
      }
      break;
    }
    case 'first-landing': {
      actors.get('songbird')?.querySelectorAll('.wing').forEach(wing => {
        const side = wing.classList.contains('left') ? -1 : 1;
        const beats = [24,-4,19,-6,16,-6,20,-5,14,-3,18,7,24];
        animate(wing, beats.map(angle => ({
          transform: `rotate(${side*angle}deg) scaleY(${1-angle/150})`,
        })), 2020, 0, 'linear');
      });
      const [x,y]=anchor('songbird',.5,.8);
      const [elder,high]=anchor('elder_tree',.5,0);
      const dx=elder-x+75, dy=high-y-33;
      fly([
        [0,0,0,0], [.18,dx*.56,dy-88,-12], [.33,dx,dy,4], [.44,dx*.78,dy-44,8],
        [.53,dx*.22,-80,12], [.59,0,8,-4], [.65,0,-6,2], [.73,0,2,-1], [1,0,0,0],
      ], 3070);
      sway('elder_tree', [-2.2,1], 1350, 450);
      sway('sapling', [3.8,-2,1], 1330, 1610);
      for (let i=0; i<12; i++) {
        const t=i/11;
        twinkle(x+dx*t, y+dy*t-96*Math.sin(t*Math.PI), .48+i%3*.19, 85+i*83);
      }
      for (let i=0; i<7; i++) {
        const a=(i-3)*42;
        paint('leaf', [[x,y,0,0,0],[x+a*.6,y-52,.22,a],[x+a,y+104,.16,a+180,0]], 1150, 1740+i*40);
      }
      break;
    }
    case 'shy-leaves': {
      const [x,y]=anchor('sapling',.4,.43);
      sway('sapling', [-1,2,-1.2,1.8,-1.6,1.2,-.6], 2370);
      sway('songbird', [-7,2,-4], 1730, 930);
      for (let i=0; i<10; i++) {
        const a=crown-137+i*26, h=top+(i*43)%122;
        paint('leaf', [[a,h,.03,0,0],[a-86,h-36,.28,-50],[a-154,h+70,.21,83],
          [a-113,h+138,.22,174],[a-222,h+243,.12,295,0]], 1750, 140+i*134);
      }
      paint('question', [[x,y,0,0,0],[x-174,y-82,1.32,-15],[x-174,y-128,1.16,7],
        [x-180,y-146,1.25,-6],[x-187,y-224,.8,8,0]], 2510, 250);
      for (let i=0;i<3;i++) twinkle(x-217+i*50,y-30-42*i,.58,380+i*620);
      break;
    }
    case 'weave-nest': {
      const [x,y]=anchor('songbird',.5,.82);
      for (let i=0;i<5;i++) {
        const side=i%2?1:-1, a=x+side*225, b=y-114+i*48;
        paint('reed', [[a,b,.28,side*55,0],[a+side*47,b-106,1.21,side*26],
          [x+side*36,y-62,.78,-side*19],[x+side*18,y+i*5,.82,side*9],
          [x+side*18,y+i*5,.82,side*9,0]], 1330, i*224, 'ease-in-out');
        twinkle(x+side*41,y+i*4,.58,710+i*224);
      }
      sway('songbird', [-5,3,-4,3,-4], 1750, 350);
      sway('sapling', [2,-1], 1960, 890);
      paint('heart', [[x,y,0,0,0],[x+96,y-133,.78,12],[x+62,y-205,.99,-9],[x+41,y-282,.6,4,0]], 1710, 1350);
      break;
    }
    case 'river-shade': {
      const [x,y]=anchor('songbird',.36,.32);
      sway('sapling', [-2,2,-1], 2760);
      sway('songbird', [-6,2,-5], 2310, 350);
      for (let i=0;i<4;i++) {
        const a=root-242+i*41, b=ground-88-i*29, delay=160+i*480;
        ripple(a,b,delay);
        paint('drop', [[a,b,.1,0,0],[a-105,b-135,1.14,-18],[x-195,y-26,1.3,18],
          [x-42,y,.35,65,0]], 1410, delay);
        twinkle(x-60,y-8,.89,delay+1030);
      }
      break;
    }
    case 'new-buds': {
      sway('sapling', [-2,1.8,-1.2], 3100);
      sway('songbird', [-4,1], 1400, 1380);
      for (let i=0;i<11;i++) {
        const angle=2.7+i*.37, a=crown+Math.cos(angle)*185, b=top+92+Math.sin(angle)*143;
        const tilt=angle*180/Math.PI+16;
        paint('leaf', [[crown,top+118,0,tilt,0],[a,b,.4,tilt],[a,b,.29,tilt+21],
          [a+37,b-81,.14,tilt+57,0]], 2010, i*113);
        twinkle(a,b,.67,450+i*113);
      }
      paint('heart', [[root,ground-190,0,0,0],[root-132,ground-263,.94,-8],
        [root-190,top+120,1.15,13],[root-235,top,.66,-6,0]], 2380, 490);
      break;
    }
    case 'dawn-chorus': {
      const [x,y]=anchor('songbird',.32,.26);
      sing(x,y,-1,150,1.14);
      sing(x,y,-1,490,.86);
      sway('songbird', [-9,5,-6,4], 1480);
      sway('sapling', [-1.8,1.8,-.9], 2980);
      for (const [i,delay] of [1050,1360,1680].entries()) {
        const [a,b]=anchor('nestlings',.24+i*.25,i===1?.41:.28);
        sing(a,b,i===2?1:-1,delay,1.02);
        sway('nestlings', [i===1?4:-4], 285, delay);
      }
      break;
    }
    case 'shared-light': {
      const [x,y]=anchor('elder_tree',.5,.14);
      const mid=(x+crown)/2, high=Math.min(y,top)-73;
      for (const [a,b,side] of [[x,y,1],[crown,top,-1]]) {
        for (let i=0;i<9;i++) {
          const t=i/9;
          const left=a+(mid-a)*t, up=b+(high-b)*t-88*Math.sin(t*Math.PI);
          twinkle(left,up,.64+i*.055,140+i*132,1710);
          if (i%2===0) paint('gilt', [[a,b,0,0,0],[left,up,.77,side*80],
            [mid,high,.48,side*178,0]], 1260, 150+i*81);
        }
      }
      sway('elder_tree', [-3.5,-2], 3140);
      sway('sapling', [4,3], 3140);
      paint('heart', [[mid,high,0,0,0],[mid,high,1.45],[mid,high,1.1],[mid,high-60,.4,10,0]], 1890, 1370);
      break;
    }
    case 'golden-embrace': {
      sway('sapling', [2.6,-2.1,.8], 3300);
      sway('songbird', [-12,4,-7], 2670, 310);
      const [x,y]=anchor('sapling',.67,0);
      // Distribute leaves by distance so they don't bunch up at the point of the heart.
      const halfHeart = [
        [28,-65,-35],[82,-108,-22],[149,-129,0],[217,-128,18],[280,-99,44],
        [325,-47,69],[349,17,93],[349,86,112],[328,152,132],[295,214,142],
        [257,272,151],[213,325,153],[166,377,152],[119,427,153],
        [72,477,153],[26,528,153],
      ];
      for (const side of [-1,1]) {
        halfHeart.forEach(([dx,dy,tilt],i) => {
          const a=x+side*dx, b=y+dy, angle=side*tilt+18;
          const delay=90+i*83;
          const duration=3320-delay;
          paint('gilt', [[a+side*82,b-109,0,-80,0],[a,b,1.04,angle,1,450/duration],
            [a,b,.91,angle+8,1,.68],[a-side*36,b+103,.48,side*194,0]], duration, delay, 'linear');
          if (i%2===0) twinkle(a,b,.65,delay+358,1210);
        });
      }
      paint('heart', [[x,y-50,0,0,0],[x,y-68,1.2],[x,y-70,.95],[x,y-142,0,0,0]], 1670, 1550);
      break;
    }
  }
}
