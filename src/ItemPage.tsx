import { invoke } from "./apiCache";
export function wowheadItemUrl(id:unknown,name:string,language:string,edition?:string){
 const locale=['de','fr','es','it','pt','ru'].includes(language)?language+'/':'';
 const base='https://www.wowhead.com/'+(({forever:'forever/',classic:'classic/',anniversary:'tbc/',mop:'mop-classic/'} as Record<string,string>)[edition||'retail']||'')+locale;
 return base+(/^\d+$/.test(String(id??''))?'item='+id:'search?q='+encodeURIComponent(name));
}
export function openWowheadItem(id:unknown,name:string,language:string,edition?:string){
 return invoke('open_description_link',{url:wowheadItemUrl(id,name,language,edition)}).catch(console.error);
}

export function openWowheadCurrency(id:unknown,name:string,language:string,edition?:string){
 const valid=/^[1-9]\d*$/.test(String(id??""));
 const url=wowheadItemUrl(valid?id:undefined,name,language,edition).replace(/\/item=/,"/currency=");
 return invoke("open_description_link",{url}).catch(console.error);
}
