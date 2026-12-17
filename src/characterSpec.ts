import { talentLabel } from './i18n';
export function specName(profile:any, data?:any):string {
 const name=(v:any):string=>typeof v==='string'?v:typeof v?.name==='string'?v.name:'';
 return name(data?.active_specialization)||name(profile?.active_spec)||name(profile?.active_specialization)||name(data?.specialization_groups?.find((g:any)=>g.is_active)?.specialization);
}
export function displaySpec(value:string|undefined, language:string){return value?talentLabel(language,value):'';}
