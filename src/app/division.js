import Image from "next/image";
import Link from "next/link";

export default function Division({boiler=false,full=false}){
 const id=boiler?"boilers":"esp";
 return <section id={id} className={boiler?"reverse":""}><div className="wrap split">
 <div><div className="label">{boiler?"Heating & Cooling Solutions":"Air Pollution Control Systems"}</div>
 <h2>{boiler?"Industrial Boilers":"Electrostatic Precipitator (ESP)"}</h2>
 <p>{boiler?"Industrial boilers turn water into steam for process heating and power generation. They can use fuel or recover heat from plant exhaust.":"An electrostatic precipitator uses an electric field to remove dust and fine ash from exhaust gases before they leave the plant."}</p>
 <Link className="more" href={full?"/contact?service="+id:"/services#"+id}>{full?"Enquire about ":"Explore "}{boiler?"boiler services":"ESP services"} <span>→</span></Link></div>
 <Image unoptimized src={boiler?"/plant.png":"/esp.jpg"} width={boiler?395:800} height={boiler?260:500} alt={boiler?"Industrial power plant with twin stacks":"Electrostatic precipitator with ash hoppers and external stairs"}/>
 </div></section>
}
