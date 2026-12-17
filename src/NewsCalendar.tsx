import {EventDatePicker} from "./EventDatePicker";
export function NewsCalendar({value,onChange,language="de"}:{value:string;onChange:(v:string)=>void;language?:string}){return <EventDatePicker value={value} onChange={onChange} language={language} dateOnly/>;}
