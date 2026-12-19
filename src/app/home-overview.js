import Image from "next/image";
import Link from "next/link";
import {
  Boxes, Activity, Wind, Gauge, Headset, CalendarCheck, ClipboardList, Wrench,
  Factory, Settings, ScanLine, Monitor, RefreshCw, Zap, Anvil, Building2,
  Wheat, ScrollText, FlaskConical, Shirt, Fuel, Check, ArrowRight, ShieldCheck,
  SlidersHorizontal, LifeBuoy, Cog
} from "lucide-react";
import {Applications, Enquiry, Reveal} from "./home-interactions";
import s from "./home.module.css";

const esp = [
  [Boxes,"Spare parts","Identify critical spares and plan replacements before a shutdown."],
  [Activity,"Equipment health checks","Trace changes in dust collection to electrical or mechanical faults."],
  [Wind,"Design & airflow","Use flow simulations to identify uneven gas distribution."],
  [Gauge,"Performance audits","Review dust capture and power use under different plant loads."],
  [Headset,"Remote support","Review operating data and fault reports with a technical specialist."],
  [CalendarCheck,"Annual maintenance","Schedule routine inspections and preventive work through an AMC."],
  [ClipboardList,"Annual service","Agree on service visits, reporting and response times for the year."],
  [Wrench,"Repairs & overhauls","Plan repairs to worn electrodes, hammers and internal assemblies."]
];
const boilers = [
  [Factory,"Plant improvements","Target heat loss and steam production bottlenecks."],
  [Settings,"Plant services","Coordinate inspections and maintenance around production."],
  [Boxes,"Boiler spares","Match tubes, valves and other components to the installed unit."],
  [ScanLine,"Testing & reliability","Assess wear and remaining equipment life to prioritise repairs."],
  [Monitor,"Digital services","Track operating trends to spot changes in boiler performance."],
  [RefreshCw,"Modernisation","Adapt existing equipment to changing fuels or steam demand."]
];
const industries = [[Zap,"Power"],[Anvil,"Steel"],[Building2,"Cement"],[Wheat,"Sugar"],[ScrollText,"Paper"],[FlaskConical,"Chemicals"],[Shirt,"Textiles"],[Fuel,"Refineries"]];
const strengths = [
  [Cog,"Engineering expertise","A focus on the link between steam production and dust control."],
  [ShieldCheck,"Quality & safety","Plan inspections around site procedures and equipment condition."],
  [SlidersHorizontal,"Plant-specific plans","Account for fuel, available space and operating loads."],
  [LifeBuoy,"Ongoing support","Connect inspection findings with parts planning and future maintenance."]
];

function Grid({items}){
  return <div className={s.grid} style={{"--cols":items.length===6?3:4}}>
    {items.map(([Icon,title,description],i)=><Reveal key={title} card={items!==strengths} delay={(i%(items.length===6?3:4))*0.08}>
      <Icon size={29} strokeWidth={1.65} aria-hidden="true"/>
      <h3>{title}</h3><p>{description}</p>
    </Reveal>)}
  </div>;
}

function Overview({boiler=false}){
  const id=boiler?"boilers":"esp";
  const title=boiler?"Boiler":"ESP";
  const features=boiler?["Process steam","Multi-fuel systems","Waste heat recovery"]:["Dry & wet systems","Fine ash collection","Emission control"];
  return <section id={id}>
    <Reveal className={"wrap "+s.row+" "+(boiler?s.flip:"")}>
      <div>
        <div className="label">{boiler?"Heating & Cooling Solutions":"Air Pollution Control Systems"}</div>
        <h2>{boiler?"Industrial Boilers":"Electrostatic Precipitator (ESP)"}</h2>
        <p>{boiler?"Industrial boilers turn water into steam for heating, drying and power generation. A sugar mill, for example, can burn leftover cane fibre to produce steam for its own process.":"An electrostatic precipitator removes fine dust and ash from industrial exhaust. As gas passes through the unit, electrodes give the particles an electric charge. The particles then stick to collecting plates."}</p>
        <p>{boiler?"Depending on the plant, boilers can use biomass or other fuels, or recover heat from hot exhaust gases.":"Dry systems use hammers to shake dust into hoppers. Wet systems wash the particles away, allowing treated gas to leave the unit."}</p>
        <ul>{features.map(f=><li key={f}><Check size={16}/>{f}</li>)}</ul>
        <Link className="more" href={"/services#"+id}>Explore {title} solutions <ArrowRight size={19}/></Link>
      </div>
      <div className={s.photo}><Image fill unoptimized src={boiler?"/plant.png":"/esp.jpg"} alt={boiler?"Power plant with twin stacks":"ESP casing, collecting hoppers and access stairs"}/></div>
    </Reveal>
    <div className={s.tint}><div className={"wrap "+s.block}>
      <div className={s.line}><h2>{title} services</h2><Link href={"/services#"+id}>View details →</Link></div>
      <p>{boiler?"A boiler review starts with the steam your process needs. Comparing demand, fuel use and equipment condition helps distinguish a maintenance issue from a capacity problem.":"A change in dust collection can come from uneven airflow, electrical faults or worn components. A review of operating records helps focus the next inspection."}</p>
      <Grid items={boiler?boilers:esp}/>
    </div></div>
  </section>;
}

export default function HomeOverview(){
  return <div className={s.home}>
    <Overview/><Overview boiler/>
    <Reveal className={"wrap "+s.row+" "+s.flip}>
      <div><div className="label">About Aditi Engineering</div>
        <h2>Engineering for industrial plants</h2>
        <p>Aditi Engineering Pvt. Limited focuses on two everyday needs of industrial plants. Boilers supply steam for production, while electrostatic precipitators collect dust from exhaust gases.</p>
        <p>Our approach starts with the people running the plant. Their observations help us identify priorities and plan work around production schedules.</p>
        <Link className="more" href="/about">More about us <ArrowRight size={19}/></Link>
      </div>
      <div className={s.photo}><Image fill unoptimized src="/boiler.png" alt="Plant personnel beside industrial equipment"/><small>Reference photograph · Thermax</small></div>
    </Reveal>
    <Applications icons={Object.fromEntries(industries.map(([Icon,name])=>[name,<Icon key={name} size={30} strokeWidth={1.5} aria-hidden="true"/>]))}/>
    <div className={s.dark}><div className={"wrap "+s.block}>
      <h2>Why choose Aditi Engineering?</h2><Grid items={strengths}/>
    </div></div>
    <Reveal className={"wrap "+s.leaders}>
      <div><div className="label">Our leadership</div><h2>Our founders</h2>
      <Link className="more" href="/founders">Meet the founders <ArrowRight size={19}/></Link></div>
      <p>Our founders believe the best place to start is on the plant floor. A change in ash collection or steam demand can help the team decide what needs immediate attention and what can wait for a planned shutdown.</p>
    </Reveal>
    <section className={s.tint} id="enquiry"><div className={"wrap "+s.contact}>
      <div><div className="label">Contact us</div><h2>Discuss your industrial requirements</h2>
      <p>Planning an ESP repair or a boiler upgrade? Include your plant location, equipment type and preferred shutdown dates.</p>
      <p className={s.note}>Demo enquiry form. You can download a draft. No details are sent or stored.</p></div>
      <Enquiry/>
    </div></section>
    <div className={s.dark}><div className={"wrap "+s.links}>
      <div><strong>Aditi Engineering Pvt. Limited</strong><p>Air pollution control and industrial steam systems.</p></div>
      <div><strong>Quick links</strong><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/founders">Founders</Link></div>
      <div><Link href="/services"><strong>Services</strong></Link><Link href="/services#esp">Electrostatic Precipitator</Link><Link href="/services#boilers">Industrial Boilers</Link></div>
      <div><strong>Contact</strong><Link href="/contact">Contact us ↗</Link><a href="#enquiry">Prepare an enquiry ↑</a></div>
    </div><ThermaxContacts/></div>
  </div>;
}

function ThermaxContacts(){
  return <section className={"wrap "+s.directory} aria-label="Thermax Limited contacts">
    <h2>Thermax Limited</h2>
    <p>Manufacturer contact details for Thermax equipment. For Aditi Engineering projects, use the enquiry form above.</p>
    <div className={s.offices}>
      <address><strong>Registered office</strong>D-13, MIDC Industrial Area,<br/>R. D. Aga Road, Chinchwad,<br/>Pune 411019, Maharashtra, India</address>
      <address><strong>Corporate office</strong>Thermax Limited, Thermax House,<br/>14 Mumbai-Pune Road, Wakdewadi,<br/>Pune 411003, Maharashtra, India</address>
      <div><strong>Corporate Identity Number</strong>L29299PN1980PLC022787
        <a href="tel:18002090115">Toll free · 1800-209-0115</a>
      </div>
    </div>
    <div className={s.social}>
      <strong>Follow Thermax</strong>
      {Object.entries({
        Instagram:"https://www.instagram.com/thermax_global",
        LinkedIn:"https://in.linkedin.com/company/thermaxlimited",
        Facebook:"https://www.facebook.com/Thermaxglobal/",
        YouTube:"https://www.youtube.com/@thermaxmedia"
      }).map(([name,url])=><a href={url} target="_blank" rel="noopener noreferrer" key={name}>{name} ↗</a>)}
    </div>
  </section>
}
