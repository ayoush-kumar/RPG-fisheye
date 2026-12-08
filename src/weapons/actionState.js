import {weaponDuration} from './definitions.js';
export const TRANSITION_DURATION=.18;
export const progress=(elapsed,duration)=>Math.max(0,Math.min(1,elapsed/duration));
export const attachmentAt=(from,to,u)=>u<.5?from:to;
export function createAction(id,weapon){return {id,duration:weaponDuration(weapon),elapsed:0,hit:false};}
export function advanceAction(action,dt){action.elapsed=Math.min(action.duration,action.elapsed+Math.max(0,dt));const u=progress(action.elapsed,action.duration),impact=!action.hit&&u>=.48;if(impact)action.hit=true;return {u,impact,finished:u>=1};}
export function canStartVirtualAction(category,aiming){return category!=='ranged'||aiming===true;}
