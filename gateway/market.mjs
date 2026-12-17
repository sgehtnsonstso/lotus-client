export async function market(region, kind, a, b, env, blizzard) {
 const reply=(data,status=200)=>Response.json(data,{status});
 const id=x=>/^[1-9]\d{0,8}$/.test(x||'');
 const get=async(path,ns,params={})=>{const url=new URL(`https://${region}.api.blizzard.com/${path}`);url.search=new URLSearchParams({namespace:`${ns}-${region}`,locale:region==='eu'?'en_GB':'en_US',...params});const r=await blizzard(url.href,env);if(!r.ok)throw Error('upstream');return r.json();};
 if(kind==='market-realms'){
  if(!['retail','forever','tbc-classic','mop-classic','sod-classic'].includes(a))return reply({},400);
  const r=await fetch('https://bootybaybroker.com/api/realms?'+new URLSearchParams({gameVersion:a,region}),{redirect:'error'});if(!r.ok)throw Error('broker');return reply(await r.json());
 }
 if(kind==='market-search'){
  const q=decodeURIComponent(a||'').trim();if(q.length<2||q.length>80)return reply({},400);
  const locale=['de_DE','en_US','fr_FR','es_ES','it_IT','pt_BR','ru_RU'].includes(b)?b:'en_US';
  const d=await get('data/wow/search/item','static',{[`name.${locale}`]:q,_pageSize:'25',locale});
  return reply((d.results||[]).map(x=>({id:x.data.id,name:x.data.name?.[locale]||x.data.name?.en_US||String(x.data.id)})));
 }
 if(kind==='market-item'&&id(a)){
  const [d,m]=await Promise.all([get('data/wow/item/'+a,'static'),get('data/wow/media/item/'+a,'static').catch(()=>null)]);
  return reply({name:d.name,icon:m?.assets?.find(x=>x.key==='icon')?.value});
 }
 if(kind==='market-price'&&id(b)){
  let path='data/wow/auctions/commodities';
  if(a!=='commodities'){
   if(!/^[a-z0-9-]{1,80}$/.test(a||''))return reply({},400);
   const d=await get('data/wow/realm/'+a,'dynamic');const connected=d.connected_realm?.href?.match(/connected-realm\/(\d+)(?:[?/]|$)/)?.[1];if(!id(connected))return reply({},400);path=`data/wow/connected-realm/${connected}/auctions`;
  }
  const d=await get(path,'dynamic');const rows=(d.auctions||[]).filter(x=>x.item?.id===Number(b)&&x.quantity>0&&(x.unit_price>0||x.buyout>0)).map(x=>({quantity:x.quantity,gold:(x.unit_price?x.unit_price*x.quantity:x.buyout)/10000})).sort((x,y)=>x.gold/x.quantity-y.gold/y.quantity);
  return reply({rows:rows.slice(0,100),quantity:rows.reduce((n,x)=>n+x.quantity,0),count:rows.length,min:rows.length?rows[0].gold/rows[0].quantity:null,observedAt:Date.now()});
 }
 return reply({},404);
}
