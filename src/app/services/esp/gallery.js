"use client";

import {Children, useState, useRef} from "react";
import {ArrowLeft, ArrowRight, Maximize2, X} from "lucide-react";
import s from "./esp.module.css";

export default function Gallery({labels,children}) {
  const [active,select] = useState(0);
  const slides = Children.toArray(children);
  const count = slides.length;
  return <div className={s.gallery} role="group" aria-label="Dry ESP working principle">
    <div className={s.steps}>
      {labels.map((label,i)=>
        <button key={label} aria-pressed={i===active} onClick={()=>select(i)}>
          <b>0{i+1}</b>{label}
        </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">{slides[active]}</div>
    <div className={s.controls}>
      <button onClick={()=>select((active+count-1)%count)}><ArrowLeft size={18}/> Previous</button>
      <strong>{active+1} / {count}</strong>
      <button onClick={()=>select((active+1)%count)}>{active===count-1?"Replay":"Next"} <ArrowRight size={18}/></button>
    </div>
  </div>
}

export function Photo({title,text,children}){
  const modal=useRef(null);
  return <div>
    <button className={s.thumb} onClick={()=>modal.current.showModal()}>
      {children}<span>{title}<Maximize2 size={18}/></span>
    </button>
    <dialog ref={modal} aria-label={title} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <div>
        <button aria-label="Close photograph" onClick={()=>modal.current.close()}><X/></button>
        {children}<h3>{title}</h3><p>{text}</p>
      </div>
    </dialog>
  </div>
}
