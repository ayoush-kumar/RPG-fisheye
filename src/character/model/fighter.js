import { Color3, MeshBuilder, StandardMaterial, TransformNode, Vector3 } from '@babylonjs/core'

// Authored cross-section surfaces, not a stack of stock primitive meshes.
export function createFighter(scene, shadows, name, variant=0) {
  const root = new TransformNode(name, scene)
  const pivot=(n,p,x=0,y=0,z=0)=>{const t=new TransformNode(name+n,scene);t.parent=p;t.position.set(x,y,z);return t}
  const material=(n,c)=>{const m=new StandardMaterial(name+n,scene);m.diffuseColor=Color3.FromHexString(c);m.specularColor=new Color3(.12,.12,.12);return m}
  const coat=material('coat',variant?'#415b85':'#375d51'), armor=material('armor','#26313d'), trim=material('trim',variant?'#dca46d':'#b9a66c'), skin=material('skin','#b88364'), dark=material('dark','#202531')
  function shape(n,p,mat,rings,segments=16){
    const paths=rings.map(([y,rx,rz,cx=0,cz=0])=>Array.from({length:segments},(_,i)=>{const a=i*2*Math.PI/segments;return new Vector3(cx+rx*Math.cos(a),y,cz+rz*Math.sin(a))}))
    const m=MeshBuilder.CreateRibbon(name+n,{pathArray:paths,closePath:true,sideOrientation:2},scene);m.parent=p;m.material=mat;shadows?.addShadowCaster(m);return m
  }
  const body=pivot('body',root,0,.94,0)
  shape('jacket',body,coat,[[-.16,.01,.01],[-.12,.23,.15],[.05,.22,.15],[.23,.19,.14],[.45,.28,.17],[.58,.30,.16],[.67,.17,.12],[.68,.01,.01]])
  shape('chest armor',body,armor,[[.19,.01,.01,0,.145],[.26,.17,.055,0,.15],[.46,.23,.065,0,.15],[.57,.20,.05,0,.13],[.61,.01,.01,0,.13]])
  shape('belt',body,trim,[[.02,.23,.16],[.10,.23,.16]])
  const head=pivot('head',body,0,.77,0)
  shape('face',head,skin,[[-.08,.01,.01],[-.05,.095,.09,0,.025],[.01,.135,.12,0,.025],[.12,.15,.14],[.23,.13,.12],[.29,.06,.06],[.30,.001,.001]])
  shape('hood',head,dark,[[.09,.155,.13,0,-.035],[.20,.163,.145,0,-.015],[.29,.12,.12],[.34,.001,.001]])
  for(const side of [-1,1]) shape('eye'+side,head,dark,[[.105,.001,.001,side*.055,.137],[.115,.026,.009,side*.055,.139],[.13,.025,.008,side*.055,.138],[.14,.001,.001,side*.055,.137]],10)
  const arms=[], legs=[]
  for(const side of [-1,1]){
    const shoulder=pivot('shoulder'+side,body,side*.29,.52,0), elbow=pivot('elbow'+side,shoulder,side*.025,-.30,0)
    shape('sleeve'+side,shoulder,coat,[[-.32,.065,.065],[-.22,.085,.085],[-.08,.112,.10],[.04,.12,.10],[.08,.01,.01]])
    shape('gauntlet'+side,elbow,armor,[[-.34,.001,.001],[-.31,.075,.085],[-.23,.08,.085],[-.10,.095,.09],[.025,.077,.075]])
    arms.push({shoulder,elbow})
    const hip=pivot('hip'+side,root,side*.12,.88,0), knee=pivot('knee'+side,hip,0,-.43,0)
    shape('trousers'+side,hip,coat,[[-.45,.072,.08],[-.32,.09,.10],[-.10,.117,.12],[.04,.115,.12],[.08,.01,.01]])
    shape('boot'+side,knee,armor,[[-.45,.001,.001,0,.075],[-.43,.092,.16,0,.065],[-.34,.09,.15,0,.06],[-.25,.077,.085],[-.09,.10,.10],[.03,.08,.08]])
    legs.push({hip,knee})
  }
  return {root,body,head,arms,legs,materials:[coat,armor,trim,skin,dark]}
}
