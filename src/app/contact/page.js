"use client";
import {Suspense,useState} from "react";
import {useSearchParams} from "next/navigation";
function Enquiry(){
 const service=useSearchParams().get("service");
 const [draft,setDraft]=useState("");
 return <form onChange={()=>setDraft("")} onSubmit={e=>{
 e.preventDefault();
 setDraft(Array.from(new FormData(e.currentTarget),([key,value])=>key+": "+value).join("\n"))
 }}>
 {["Full name","Company name","Email address","Mobile number","Project location"].map((name,i)=><label key={name}>{name}<input name={name} required type={i===2?"email":i===3?"tel":"text"}/></label>)}
 <label>Service required<select name="Service" defaultValue={service==="esp"?"Electrostatic Precipitator":service==="boilers"?"Industrial Boilers":"General enquiry"}><option>Electrostatic Precipitator</option><option>Industrial Boilers</option><option>General enquiry</option></select></label>
 <label className="wide">Requirement details<textarea required rows={5} name="Details" placeholder="Describe the equipment, issue and preferred timeline."/></label>
 <button className="cta">Prepare enquiry →</button>
 {draft&&<div className="wide" role="status"><p>Draft ready. No details have been sent.</p><a className="more" download="Aditi-enquiry.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(draft)}>Download enquiry ↓</a></div>}
 </form>
}
export default function Contact(){
 return <article className="wrap"><div className="label">Aditi Engineering Pvt. Limited</div><h1>Contact us</h1>
 <p>Planning ESP maintenance or a boiler upgrade? Prepare your enquiry below and download a copy for your team.</p>
 <p>Demo only. The office address, phone, WhatsApp and email are awaiting confirmation. Online delivery is disabled.</p>
 <Suspense><Enquiry/></Suspense></article>
}
