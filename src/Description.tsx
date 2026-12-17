import {useMemo} from 'react';
import { invoke } from "./apiCache";
import DOMPurify from 'dompurify';

export function Description({html,base,onError,onAddonLink}:{html:string;base?:string|null;onError:(message:string)=>void;onAddonLink?:(url:string)=>boolean}) {
 const clean=useMemo(()=>{
  const fragment=DOMPurify.sanitize(html,{RETURN_DOM_FRAGMENT:true,ALLOWED_TAGS:['p','div','span','h1','h2','h3','h4','h5','h6','a','img','br','hr','strong','b','em','i','u','s','del','ul','ol','li','table','thead','tbody','tfoot','tr','th','td','blockquote','pre','code','figure','figcaption','details','summary','sup','sub','center'],ALLOWED_ATTR:['href','src','data-src','data-original','alt','title','width','height','colspan','rowspan','open','align'],ALLOW_DATA_ATTR:false,ALLOW_ARIA_ATTR:false});
  if (!fragment) return '';
  for(const el of fragment.querySelectorAll('a,img')) {
   const attr=el.tagName==='A'?'href':'src';
   try {const raw=el.tagName==='IMG'?(el.getAttribute('data-src')||el.getAttribute('data-original')||el.getAttribute(attr)):el.getAttribute(attr);if(!raw)continue;const url=new URL(raw,base||'https://www.curseforge.com/');if(attr==='src'&&url.protocol==='http:')url.protocol='https:';if(url.protocol!=='https:'&&!(attr==='href'&&url.protocol==='http:'))throw new Error();el.setAttribute(attr,url.href);}
   catch {el.removeAttribute(attr);}
   if(el.tagName==='IMG'){el.removeAttribute('data-src');el.removeAttribute('data-original');el.setAttribute('loading','eager');el.setAttribute('referrerpolicy','strict-origin-when-cross-origin');}
  }
  const wrapper=document.createElement('div');wrapper.append(fragment);return wrapper.innerHTML;
 },[html,base]);
 return <div className="cf-description" onClick={e=>{const target=e.target;if(!(target instanceof Element))return;const link=target.closest('a');if(!link)return;e.preventDefault();const url=link.getAttribute('href');if(url&& !onAddonLink?.(url))void invoke('open_description_link',{url}).catch(err=>onError(String(err)));}} dangerouslySetInnerHTML={{__html:clean}}/>;
}
