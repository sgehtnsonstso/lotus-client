import {createElement, type ReactNode} from 'react';
const tags=new Set('p h2 h3 h4 h5 h6 ul ol li strong b em i u s blockquote pre code table thead tbody tfoot tr th td figure figcaption img a br hr div span dl dt dd sup sub'.split(' '));
const blocked=new Set('script style iframe object embed form button input nav aside footer header noscript svg'.split(' '));
export function renderArticle(html:string,base:string,open:(url:string)=>unknown):ReactNode[]{
 const doc=new DOMParser().parseFromString(html,'text/html');
 const url=(raw:string|null)=>{try{const u=new URL(raw||'',base);return raw&&u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}};
 const walk=(n:Node,key:string):ReactNode=>{if(n.nodeType===3)return n.textContent;if(!(n instanceof Element))return null;const tag=n.tagName.toLowerCase();if(blocked.has(tag)||/\b(advertisement|social-share|related-posts|comments|newsletter)\b/i.test(n.className?.toString()||''))return null;const children=Array.from(n.childNodes).map((c,i)=>walk(c,key+'.'+i));if(!tags.has(tag))return createElement('span',{key},...children);if(tag==='img'){const src=url(n.getAttribute('data-src')||n.getAttribute('data-lazy-src')||n.getAttribute('src'));return src?createElement('img',{key,src,alt:n.getAttribute('alt')||'',loading:'lazy',referrerPolicy:'no-referrer'}):null;}if(tag==='a'){const href=url(n.getAttribute('href'));return href?createElement('a',{key,href,onClick:(e:React.MouseEvent)=>{e.preventDefault();open(href)}},...children):createElement('span',{key},...children);}if(['br','hr'].includes(tag))return createElement(tag,{key});return createElement(tag,{key},...children);};
 return Array.from(doc.body.childNodes).map((n,i)=>walk(n,String(i)));
}
