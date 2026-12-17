const textures: Record<number,string> = {1:'warrior',2:'paladin',3:'hunter',4:'rogue',5:'priest',6:'deathknight',7:'shaman',8:'mage',9:'warlock',10:'monk',11:'druid',12:'demonhunter',13:'evoker'};
export function TalentClassIcon({id}:{id:number}) {
 const texture=textures[id];
 return texture ? <img key={id} className="talent-class-icon" alt="" aria-hidden="true" src={`https://wow.zamimg.com/images/wow/icons/medium/classicon_${texture}.jpg`} onError={e=>{e.currentTarget.hidden=true}}/> : null;
}
