"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";

export default function Header(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const [drop,setDrop]=useState(false);
 function close(){setOpen(false);setDrop(false)}
 return <header onKeyDown={e=>{if(e.key==="Escape")close()}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}}>
 <div className="wrap bar">
 <Link className="brand" href="/" onClick={close}>
 <svg width="53" height="48" viewBox="0 0 56 48" aria-hidden="true"><path fill="currentColor" d="M0 46 22 2h12l22 44H43L28 15 13 46Z"/><path fill="#ed6927" d="M18 46l9-18 9 18Z"/></svg>
 <span>ADITI<small>Engineering Pvt. Limited</small></span></Link>
 <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
 <nav className={open?"open":""}>{["Home","About","Services","Founders","Contact"].map((name,i)=>{
 const url=i?"/"+name.toLowerCase():"/";
 return <div key={name} onMouseLeave={()=>{if(i===2)setDrop(false)}}>
 <Link href={url} onClick={close} aria-current={url===path?"page":undefined}>{name}{i===4&&<span> ↗</span>}</Link>
 {i===2&&<><button aria-label="Service divisions" aria-expanded={drop} onClick={()=>setDrop(!drop)}>⌄</button>
 {drop&&<aside><Link href="/services#esp" onClick={close}>Electrostatic Precipitator</Link><Link href="/services#boilers" onClick={close}>Industrial Boilers</Link></aside>}</>}
 </div>})}</nav></div></header>
}
