"use client";

import {motion, useReducedMotion} from "motion/react";
import styles from "./home.module.css";
import {useState} from "react";

export function Reveal({children, className, delay=0, card=false}) {
  const reduced = useReducedMotion();
  return <motion.div className={className}
    initial={false} whileHover={card&&!reduced?{y:-4,transition:{duration:0.19}}:undefined}
    whileInView={reduced ? undefined : {y:[card?26:16,0], opacity:[0.55,1]}}
    viewport={{once:true}}
    transition={{duration:0.5, delay, ease:"easeOut"}}>
    {children}
  </motion.div>;
}

export function Enquiry(){
  const [draft,setDraft]=useState("");
  function prepare(event){
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraft(Array.from(data, ([name,value])=>name+": "+value).join("\n"));
  }
  return <form onSubmit={prepare} onChange={()=>setDraft("")}>
    {["Full name","Company name","Email address","Mobile number"].map((name,i)=>
      <label key={name}>{name}<input required name={name} autoComplete={["name","organization","email","tel"][i]} type={["text","text","email","tel"][i]}/></label>
    )}
    <label>Service required<select name="Service"><option>General enquiry</option><option>Electrostatic Precipitator (ESP)</option><option>Industrial Boilers</option></select></label>
    <label>Project location<input name="Location" required/></label>
    <label className="wide">Requirement details<textarea name="Details" rows={3} required placeholder="Tell us about your equipment and timeline."/></label>
    <motion.button className="cta" whileTap={{opacity:0.75}}>Prepare enquiry →</motion.button>
    <div role="status">{draft&&<a className="more" download="Aditi-enquiry.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(draft)}>Download draft ↓</a>}</div>
  </form>;
}

const uses = {
  Power:"Steam drives a turbine connected to a generator. In coal-fired plants, an ESP can capture fly ash before exhaust reaches the stack.",
  Steel:"Sinter plants can use electrostatic precipitators to collect dust from hot process gases. Waste heat boilers can recover energy from other furnace exhaust streams.",
  Cement:"Kilns and mills release fine mineral dust. An ESP separates particles from the gas stream, while a recovery boiler can turn excess kiln heat into steam.",
  Sugar:"After crushing cane, mills can burn the remaining fibre, called bagasse, to produce steam for evaporating juice and generating electricity.",
  Paper:"Steam heats the rotating cylinders that dry paper. In pulp mills, electrostatic precipitators can also collect particles from recovery boiler exhaust.",
  Chemicals:"Steam supplies controlled heat to reactors and distillation columns. Changing production batches can shift the amount of steam the plant needs.",
  Textiles:"Boilers provide steam for washing, dyeing and finishing. Mills often need to match steam supply to several production lines running at different times.",
  Refineries:"Refineries use steam to heat process streams and drive equipment. Waste heat boilers recover energy from hot gases for use elsewhere in the plant."
};

export function Applications({icons}){
  const [current,select]=useState("Power");
  const reduced=useReducedMotion();
  return <section className={"wrap "+styles.apps}>
    <h2>Industrial applications</h2>
    <p>Choose an industry to see how steam generation and dust collection fit into production.</p>
    <div role="group" aria-label="Industries">{Object.keys(uses).map(name=>
      <motion.button type="button" key={name} aria-pressed={current===name}
        onClick={()=>select(name)} whileTap={reduced?undefined:{scale:0.96}}>
        {icons[name]}{name}
      </motion.button>)}</div>
    <article aria-live="polite" className={styles.example}>
      <motion.p key={current} initial={reduced?false:{opacity:0.4,y:6}} animate={{opacity:1,y:0}}>
        <strong>{current}</strong> {uses[current]}
      </motion.p>
    </article>
  </section>
}
