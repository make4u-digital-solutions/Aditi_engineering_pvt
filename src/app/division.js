import Topics from "./services/topics";
import Image from "next/image";
import Link from "next/link";

export default function Division({boiler=false,topics}){
 const id=boiler?"boilers":"esp";
 return <><section id={id} className={boiler?"reverse":""}><div className="wrap split">
 <div><div className="label">{boiler?"Heating & Cooling Solutions":"Air Pollution Control Systems"}</div>
 <h1>{boiler?"Industrial Boilers":"Electrostatic Precipitator (ESP)"}</h1>
 <p>{boiler?"Industrial boilers turn water into steam for process heating and power generation. They can use fuel or recover heat from plant exhaust.":"An electrostatic precipitator uses an electric field to remove dust and fine ash from exhaust gases before they leave the plant."}</p>
 <Link className="more" href={"/contact?service="+id}>Enquire about {boiler?"boiler services":"ESP services"} <span>→</span></Link></div>
 <Image unoptimized src={boiler?"/plant.png":"/esp.jpg"} width={boiler?395:800} height={boiler?260:500} alt={boiler?"Industrial power plant with twin stacks":"Electrostatic precipitator with ash hoppers and external stairs"}/>
 </div></section><Topics items={topics} boiler={boiler}/></>
}
