import { MathUtils, Object3D, Quaternion, Vector3 } from 'three';

const up = new Vector3(0,1,0);
const rotation = (angle:number) => new Quaternion().setFromAxisAngle(up,angle);
const ease = (t:number) => MathUtils.smoothstep(t,0,1);
const path = (t:number) => t-Math.sin(2*Math.PI*t)*.085;

// Sample the skeleton before the forest applies its uniform scene scale.
export function createTurnRig(model:Object3D) {
  const root = model.getObjectByName('Root')!;
  const joints=[root];
  const legs = ['RightFore','RightHind','LeftFore','LeftHind'].map((name,index)=>{
    const upper = model.getObjectByName(name+'Upper')!;
    const lower = model.getObjectByName(name+'Lower')!;
    const foot = model.getObjectByName(name+'Foot')!;
    joints.push(upper,lower,foot);
    const hip = upper.getWorldPosition(new Vector3());
    const knee = lower.getWorldPosition(new Vector3());
    const ankle = foot.getWorldPosition(new Vector3());
    const thigh = knee.clone().sub(hip);
    const shin = ankle.clone().sub(knee);
    const a=thigh.length(), b=shin.length();
    thigh.normalize();
    shin.normalize();
    const upperRest = upper.getWorldQuaternion(new Quaternion());
    const lowerRest = lower.getWorldQuaternion(new Quaternion());
    const footRest = foot.getWorldQuaternion(new Quaternion());
    const pole = new Vector3(0,0,index%2 ? 1 : -1);

    function plant(yaw:number,lift:number) {
      const target=ankle.clone().applyAxisAngle(up,yaw);
      target.y+=lift;
      const axis=target.sub(hip).sub(root.position);
      const distance=axis.length();
      axis.normalize();
      // The knee lies on the intersection of two spheres. Project the
      // preferred bend direction onto the plane of that intersection.
      const along=(a*a-b*b+distance*distance)/(2*distance);
      const radius=Math.sqrt(Math.max(0,a*a-along*along));
      const bend=pole.clone().projectOnPlane(axis).normalize().multiplyScalar(radius);
      const first=axis.clone().multiplyScalar(along).add(bend);
      const second=axis.clone().multiplyScalar(distance).sub(first);
      const worldUpper=new Quaternion().setFromUnitVectors(thigh,first.normalize()).multiply(upperRest);
      const worldLower=new Quaternion().setFromUnitVectors(shin,second.normalize()).multiply(lowerRest);
      upper.quaternion.copy(worldUpper);
      lower.quaternion.copy(worldUpper).invert().multiply(worldLower);
      foot.quaternion.copy(worldLower).invert().multiply(rotation(yaw)).multiply(footRest);
    }
    return plant;
  });

  const follow = ['Neck','Throat','Head','Tail0','Tail1','Tail2','Tail3'].map((name,i)=>{
    const bone=model.getObjectByName(name)!;
    const axis=up.clone().applyQuaternion(bone.parent!.getWorldQuaternion(new Quaternion()).invert());
    return {bone,axis,gain:[.09,.12,.19,-.14,-.11,-.08,-.06][i]};
  });
  const rest = [...joints,...follow.map(f=>f.bone)].map(bone=>({bone,q:bone.quaternion.clone(),p:bone.position.clone()}));

  function apply(delta:number, progress:number) {
    for (const {bone,q,p} of rest) {
      p.copy(bone.position);
      q.copy(bone.quaternion);
    }
    const cycles=Math.ceil(Math.abs(delta)/.56);
    const t=(cycles+.08)*progress;
    const envelope=ease(progress*5)*ease((1-progress)*5);
    const body=delta*path(progress);
    const emphasis=Math.min(1,Math.abs(delta)/.65);
    root.position.y-=envelope*emphasis*(.096+.016*Math.cos(t*4*Math.PI));
    // The leading forefoot opens the turn, with the diagonal pair following.
    const delays=delta>0 ? [0,.72,.48,.24] : [.48,.24,0,.72];
    legs.forEach((plant,i)=>{
      const phase=MathUtils.clamp(t-delays[i],0,cycles);
      const step=Math.floor(phase);
      const swing=Math.min(1,(phase-step)/.36);
      const landing=(k:number)=> k===0 ? 0 : k>=cycles ? 1 : path((k+delays[i]-.32)/(cycles+.08));
      const yaw=delta*MathUtils.lerp(landing(step),landing(step+1),ease(swing));
      plant(yaw-body,.145*Math.sin(Math.PI*swing)**2*emphasis);
    });
    for (const {bone,axis,gain} of follow) {
      const lead=gain>0 ? .09 : -.075;
      const weight=Math.sin(Math.PI*MathUtils.clamp(progress+lead,0,1))*envelope;
      bone.quaternion.premultiply(new Quaternion().setFromAxisAngle(axis,gain*weight*emphasis*Math.sign(delta)));
    }
    return body;
  }
  return {
    apply,
    restore() {
      for (const {bone,q,p} of rest) {
        bone.position.copy(p);
        bone.quaternion.copy(q);
      }
    },
  };
}
