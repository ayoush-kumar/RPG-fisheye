const entries=[
 ['bow','Bow','ranged',100,65,15,26,10,7,'Luminous crescent and enchanted light orb.'],
 ['sniper','Sniper','ranged',100,25,0,42,18,9,'Fictional arcane energy relic that emits a luminous pulse.'],
 ['trident','Returning Trident','ranged',120,45,30,35,14,6,'Three-pronged magical relic that returns to its bearer.'],
 ['greatsword','Greatsword','melee',180,25,10,44,18,2.1,'Heavy two-handed fantasy blade.'],
 ['katana','Katana','melee',90,95,5,20,7,1.7,'Swift crescent-edged fantasy blade.'],
 ['mace','Mace','melee',150,40,10,38,15,1.9,'Heavy crystalline impact relic.']];
export const CATALOG=Object.freeze(Object.fromEntries(entries.map(([id,label,category,durability,speed,magic,damage,cost,reach,description])=>[id,Object.freeze({id,label,category,durability,speed,magic,damage,cost,reach,description,unknown:0})])));
export const GEMS=Object.freeze(Object.fromEntries([['inferno','Inferno','#f27654','Fire'],['frost','Frost','#8ce7ff','Ice'],['void','Void','#ac80df','Dark'],['tempest','Tempest','#f5d76a','Lightning'],['vitalis','Vitalis','#75dfa1','Healing'],['aether','Aether','#b1aaff','Arcane']].map(([id,label,color,affinity])=>[id,Object.freeze({id,label,color,description:affinity+' affinity; effects reserved',effect:null})])));
export const weaponDuration=w=>1.16-.008*w.speed;
export const DEFAULT_BINDINGS=Object.freeze({forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',sprint:'ShiftLeft',jump:'KeyE',roll:'Space',crouch:'KeyC',attack:'KeyF',reset:'KeyR',inventory:'KeyI',quick:'KeyQ',lab:'Backquote',enemy:'F2',slot1:'Digit1',slot2:'Digit2',slot3:'Digit3',holster:'Digit4',aim:'Mouse2'});
export const PLAYER_DEFAULTS=Object.freeze({health:100,stamina:100,magic:100,darkEssence:0,strength:10,dexterity:10});
export const STAT_LIMITS={health:[50,500],stamina:[20,300],magic:[0,300],darkEssence:[0,100],strength:[1,100],dexterity:[1,100]};
