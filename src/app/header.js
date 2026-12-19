"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useRef, useState} from "react";
import {ChevronDown, Wind, Flame} from "lucide-react";
import styles from "./header.module.css";

const divisions = [
  ["esp", Wind, "Electrostatic Precipitator", "Remove dust and ash from industrial exhaust."],
  ["boilers", Flame, "Industrial Boilers", "Generate steam for heating and power."]
];

export default function Header(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const [drop,setDrop]=useState(false);
 function close(){setOpen(false);setDrop(false)}
 const header=useRef(null);
 const toggle=useRef(null);
 const menu=useRef(null);
 useEffect(()=>{
   function outside(event){
     if(!header.current?.contains(event.target)) close();
   }
   document.addEventListener("pointerdown",outside);
   document.addEventListener("focusin",outside);
   return ()=>{
     document.removeEventListener("pointerdown",outside);
     document.removeEventListener("focusin",outside);
   };
 },[]);
 function escape(event){
   if(event.key!=="Escape") return;
   if(drop){
     setDrop(false);
     toggle.current.focus();
   }else if(open){
     close();
     menu.current.focus();
   }
 }
 return <header ref={header} onKeyDown={escape}>
 <div className="wrap bar">
 <Link className="brand" href="/" onClick={close}>
 <svg width="53" height="48" viewBox="0 0 56 48" aria-hidden="true"><path fill="currentColor" d="M0 46 22 2h12l22 44H43L28 15 13 46Z"/><path fill="#ed6927" d="M18 46l9-18 9 18Z"/></svg>
 <span>ADITI<small>Engineering Pvt. Limited</small></span></Link>

 <button ref={menu} className="menu" aria-label="Toggle navigation" aria-expanded={open}
   onClick={()=>{setDrop(false);setOpen(!open)}}>{open?"×":"☰"}</button>
 <nav className={styles.navigation+(open?" open":"")} aria-label="Main">
   {["Home","About","Services","Founders","Contact"].map(name=>{
     const url=name==="Home"?"/":"/"+name.toLowerCase();
     if(name==="Services") return <div key={name} className={styles.services}
       onPointerEnter={e=>{
         if(e.pointerType==="mouse" && window.matchMedia("(min-width:851px)").matches) setDrop(true);
       }}
       onPointerLeave={e=>{
         if(e.pointerType==="mouse" && window.matchMedia("(min-width:851px)").matches) setDrop(false);
       }}
       onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setDrop(false)}}>
       <button className={styles.toggle} ref={toggle} aria-label="Services" aria-expanded={drop}
         aria-controls="service-options" data-active={path.startsWith("/services/")}
         onClick={e=>setDrop(e.detail>0 && window.matchMedia("(min-width:851px) and (hover:hover)").matches ? true : !drop)}>
         <b>Services</b><ChevronDown size={16} aria-hidden="true"/>
       </button>
       <div id="service-options" hidden={!drop} className={styles.flyout}>
         <div className={styles.panel}>
           {divisions.map(([id,Icon,title,summary])=>
             <Link key={id} href={"/services/"+id} onClick={close}>
               <Icon size={40} strokeWidth={1.8} aria-hidden="true"/>
               <div>{title}<small>{summary}</small></div>
             </Link>
           )}
         </div>
       </div>
     </div>;
     return <div key={name}><Link href={url} onClick={close} aria-current={url===path?"page":undefined}>
       {name}{name==="Contact"&&<span> ↗</span>}
     </Link></div>;
   })}
 </nav></div></header>
}
