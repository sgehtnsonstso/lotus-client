import {X,Search} from 'lucide-react';
import {uiText} from './i18n';
export function SearchClear({value,clear}:{value:string;clear:()=>void}) {
 if(!value)return null;
 const label=uiText("Suche löschen");
 return <button type="button" tabIndex={-1} className="app-search-clear" aria-label={label} title={label} onClick={e=>{e.stopPropagation();e.currentTarget.parentElement?.querySelector('input')?.focus();clear();}}><X size={15}/></button>;
}

export function SearchGlyph(){return <Search size={16} aria-hidden="true"/>;}
