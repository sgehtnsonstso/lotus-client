import {SearchClear} from './SearchClear';
import {PageGrid} from './PageGrid';
import {useState,type ReactNode} from 'react';
import {invoke} from './apiCache';
import {translate} from './i18n';
import {useDateFormat,formatDate} from './dateFormat';
import {RealmPicker} from './Market';
import {Search,ExternalLink,CalendarDays,Clock,Shield,Swords} from 'lucide-react';
export function GuildReports({region,realm,language,standalone=false,regionControl,afterSearch}:{region:string;realm:string;language:string;standalone?:boolean;regionControl?:ReactNode;afterSearch?:ReactNode}){
 const t=(k:string)=>translate(language,k);const mode=useDateFormat();const [name,N]=useState(''),[server,S]=useState(realm),[rows,R]=useState<any[]>([]),[status,Q]=useState(''),[loaded,A]=useState(''),[filter,F]=useState('');
 const visible=rows.filter(r=>String(r.title||'').toLocaleLowerCase().includes(filter.toLocaleLowerCase())).sort((a,b)=>b.startTime-a.startTime);
 const duration=(r:any)=>Number.isFinite(r.endTime-r.startTime)?`${Math.floor((r.endTime-r.startTime)/3600000)}h ${Math.floor((r.endTime-r.startTime)/60000)%60}m`:'—';
 const Wrapper=standalone?'section':'details';
 return <Wrapper className="guild-overview">{!standalone&&<summary>{t('Öffentliche Gilden-Logs')}</summary>}
 <form className="studio-toolbar guild-search" onSubmit={async e=>{e.preventDefault();if(!server.trim()||!name.trim()||status==='…')return;Q('…');R([]);A('');F('');try{const r=await invoke<any>('armory_request',{path:`/v1/studio/${region}/logs-guild/${encodeURIComponent(server.trim())}/${encodeURIComponent(name.trim())}`});if(r.status!==200||!Array.isArray(r.data?.reports))throw Error();R(r.data.reports);A(`${name.trim()} · ${server.trim()} · ${region.toUpperCase()}`);Q(r.data.reports.length?'':t('Keine öffentlichen Berichte'));}catch{Q(t('Gildenabfrage fehlgeschlagen'));}}}>
 {regionControl}<RealmPicker language={language} region={region} realm={server} change={S}/><div className="search-pill guild-name-search"><Search size={16}/><input autoComplete="off" required value={name} onChange={e=>N(e.target.value)} placeholder={t('Gilde')} aria-label={t('Gilde')} onKeyDown={e=>{if(e.key==='Escape'&&name){e.preventDefault();e.stopPropagation();N('');}}}/><SearchClear value={name} clear={()=>N('')}/></div><button type="submit" disabled={status==='…'||!server.trim()||!name.trim()}><Search size={15}/>{t('Suchen')}</button></form>{afterSearch}
 {status&&<p role="status">{status}</p>}{loaded&&<><section className="wcl-panel guild-summary"><h3><Shield size={22}/>{loaded}</h3><div className="wcl-metrics"><div><small>{t('Öffentliche Gilden-Logs')}</small><strong>{rows.length}</strong></div><div><small>{t('Datum')}</small><strong>{rows.length?formatDate(Math.max(...rows.map(r=>r.startTime)),language,mode):'—'}</strong></div></div></section>
 <div className="studio-toolbar guild-filter"><div className="search-pill"><Search size={16}/><input autoComplete="off" value={filter} onChange={e=>F(e.target.value)} placeholder={t('Suchen')} aria-label={t('Suchen')} onKeyDown={e=>{if(e.key==='Escape'&&filter){e.preventDefault();e.stopPropagation();F('');}}}/><SearchClear value={filter} clear={()=>F('')}/></div><span>{visible.length} / {rows.length}</span></div>
 <PageGrid items={visible} enabled pageSize={21} language={language} resetKey={JSON.stringify([loaded,filter])} className="log-grid guild-log-grid" render={r=><button type="button" className="log-card" key={r.code} title="Warcraft Logs" onClick={()=>void invoke('open_description_link',{url:`https://www.warcraftlogs.com/reports/${encodeURIComponent(r.code)}`})}><div className="log-card-heading"><span className="raid-encounter-icon"><Swords size={20}/></span><span className="raid-card-text"><b>{r.title}</b><small><span><CalendarDays size={13}/>{formatDate(r.startTime,language,mode)}</span><span><Clock size={13}/>{duration(r)}</span></small></span><ExternalLink size={14}/></div></button>}/></>}</Wrapper>
}
