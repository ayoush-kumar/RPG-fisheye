import assert from 'node:assert/strict'
import {actor,moveActor,jump,STEP} from '../src/core/simulation.js'
const a=actor(); assert(jump(a)); for(let i=0;i<30;i++)moveActor(a,0,0,[],STEP); assert(a.y>0); assert(jump(a)); assert(!jump(a)); for(let i=0;i<250;i++)moveActor(a,0,0,[],STEP); assert.equal(a.y,0);assert(a.grounded)
const wall={x:2,z:0,w:1,d:2,h:1};const b=actor();for(let i=0;i<200;i++)moveActor(b,STEP*3,0,[wall],STEP);assert(b.x<1.2)
const c=actor(2,0);c.y=2;c.grounded=false;for(let i=0;i<120;i++)moveActor(c,0,0,[wall],STEP);assert.equal(c.y,1)
console.log('Physics tests passed')
