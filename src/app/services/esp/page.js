import Image from "next/image";
import Link from "next/link";
import {Wind, Layers, Factory, ArrowDown, Check, Activity, Boxes, CalendarCheck, ClipboardList, Gauge, Headset, Wrench, Plus} from "lucide-react";
import Gallery, {Photo} from "./gallery";
import s from "./esp.module.css";

export const metadata = {
  title: "Electrostatic Precipitator (ESP)",
  description: "Explore how an ESP removes dust from exhaust, compare dry and wet systems and prepare for a plant assessment."
};

const steps = [
  ["Inlet","Dust enters with the gas","A duct carries exhaust from the boiler or kiln into the wider ESP chamber. Perforated metal sheets spread the gas across the chamber so it passes evenly between the plates.","Gas distribution plates"],
  ["Charge","Dust gains an electric charge","A high-voltage power supply feeds thin metal electrodes. These create charged gas molecules called ions. When ions attach to dust particles, the particles gain an electric charge.","Discharge electrodes"],
  ["Capture","Plates attract the dust","The electric field moves charged particles sideways out of the gas stream. They stick to large metal plates, building up a layer of dust while gas continues through the gaps.","Collecting plates"],
  ["Removal","Dust falls into hoppers","At intervals, mechanical hammers tap the plate supports. This action, called rapping, shakes dust loose. The tapered bins below collect it for transfer to the ash handling system.","Rapping hammers and hoppers"],
  ["Outlet","Treated gas moves on","Gas leaves the chamber with fewer particles and continues to the next treatment stage or stack. The gas keeps flowing while the plates are cleaned in cycles. Outlet measurements show how much dust remains.","Outlet duct"]
];

const benefits = [
  [Layers,"Less dust at the stack","Fine particles that would travel with the exhaust collect on metal surfaces inside the unit."],
  [Wind,"Low resistance to flow","Gas moves through open spaces between plates. This limits the extra pressure the exhaust fan must overcome."],
  [Factory,"Continuous operation","A dry ESP can clean its plates in sections while the rest of the unit continues collecting particles."]
];

const photos = [
  ["access","Access and clearance","External stairs and platforms provide access at different heights. Include room for these in the plant layout."],
  ["unit","Dust collection below","Look for the tapered hoppers under the chamber. Their outlets need space for equipment to carry ash away."],
  ["casing","The outer casing","Steel panels enclose the gas path. The electrical collection process takes place inside the chamber."],
  ["steel","Structural fabrication","Steel sections laid out in a fabrication yard. Site planning also covers material storage and assembly space."]
];

const services = [
  [Wind, "Installation planning and airflow design",
    "For a new ESP or a change in plant capacity.",
    "Review exhaust volume, temperature, dust loading, site layout and duct connections. Where needed, computer simulations show how evenly gas moves through the chamber.",
    "A proposed layout, airflow recommendations and a list of measurements needed before final sizing."],
  [Activity, "Health checks and troubleshooting",
    "For rising dust readings, frequent trips or uneven ash collection.",
    "Compare operating logs with electrical readings, hopper conditions and maintenance history. Identify which components need an on-site inspection.",
    "A prioritised list of likely causes and checks to confirm them."],
  [Gauge, "Performance audits and upgrades",
    "For a plant reviewing energy use or working towards a new emissions target.",
    "Compare outlet dust levels and power consumption across production loads. Assess whether repairs, airflow changes or additional collection capacity could address the gap.",
    "A comparison of improvement options and their likely impact on plant operations."],
  [Boxes, "Spare parts management",
    "For teams preparing for a shutdown or replacing worn parts.",
    "Match collecting plates, emitting electrodes, rapping hammers and insulators to equipment drawings and part numbers.",
    "A parts list with quantities, compatibility checks and suggested stock priorities."],
  [Wrench, "Repairs and overhauls",
    "For damaged internal parts or a planned major shutdown.",
    "Define which assemblies need repair or replacement, including plate supports, electrode frames and dust removal mechanisms. Coordinate the work with the shutdown window.",
    "A repair scope with parts, schedule and checks to complete before handover."],
  [Headset, "Remote technical support",
    "For an initial assessment before arranging a site visit.",
    "Review alarm records, operating trends and equipment photographs with the plant team. Identify missing information and issues that require an on-site specialist.",
    "A summary of findings and recommended next steps."],
  [CalendarCheck, "Annual maintenance contract (AMC)",
    "For plants that need scheduled preventive maintenance.",
    "Agree on periodic inspections, routine maintenance tasks and shutdown support. Specify whether labour, replacement parts and breakdown visits are included.",
    "A maintenance calendar, task checklist and record of completed work."],
  [ClipboardList, "Annual service contract (ASC)",
    "For plants with an in-house team that needs regular specialist advice.",
    "Plan technical visits, review equipment performance and agree on support hours and response times. Define which repairs, if any, are covered.",
    "A service schedule, visit reports and a list of actions for the plant team."]
];

function Diagram({stage}){
  const accent="#ff914e";
  const line=i=>stage===i?accent:"#90abc4";
  return <svg className={s.diagram} viewBox="0 0 400 248" role="img" aria-label={"Dry ESP cross-section highlighting "+steps[stage][3]}>
    <path d="M8 91H62L104 48H296L338 91H392V143H338L296 179H104L62 143H8" fill="#193e60" stroke="#7295b2" strokeWidth="2"/>
    <path d="M104 179L143 220V230H161V220L200 179L239 220V230H257V220L296 179Z" fill="#204766" stroke={line(3)} strokeWidth="2"/>
    <path d="M100 58V174" stroke={line(0)} strokeWidth="5" strokeDasharray="5 4"/>
    {[124,200,276].map(x=><path key={x} d={"M"+x+" 56v109"} stroke={line(2)} strokeWidth="7"/>)}
    {[162,238].map(x=><g key={x} stroke={line(1)} strokeWidth="2">
      <path d={"M"+x+" 48v116"}/>
      {[74,100,126,152].map(y=><path key={y} d={"M"+(x-6)+" "+y+"l6 -5 6 5"} fill="none"/>)}
    </g>)}
    {[0,1,2].map(i=><g key={i} transform={"translate(0 "+(i*16)+")"}>
      <path d="M10 101H71l-6 -5m6 5 -6 5" stroke={line(0)} strokeWidth="2" fill="none"/>
      <path d="M318 101H388l-6 -5m6 5 -6 5" stroke={line(4)} strokeWidth="2" fill="none"/>
    </g>)}
    {Array.from({length:24},(_,i)=><circle key={i} cx={15+(i*23)%79} cy={94+(i*17)%48} r="2" fill="#ffb885"/>)}
    {[162,238].map(x=><g key={x}>
      {Array.from({length:14},(_,i)=><circle key={i} cx={x+(i%2?1:-1)*(stage>=2?31:12+i%5*4)} cy={66+i*7} r="2.6" fill={stage===1||stage===2?accent:"#e7c2a1"}/>)}
      {stage===3&&<path d={"M"+x+" 169v28l-6 -6m6 6 6 -6"} fill="none" stroke={accent} strokeWidth="3"/>}
    </g>)}
    <g fill="white" fontSize="14" textAnchor="middle">
      <text x="43" y="80">Dust in</text><text x="355" y="80">Gas out</text>
      <text x="200" y="25" fill={stage===1||stage===2?accent:"white"}>Collection chamber</text>
      <text x="75" y="220" fill={line(3)}>Hoppers</text>
      <path d="M110 216h22" stroke={line(3)}/>
    </g>
  </svg>
}

export default function EspPage(){
  return <div className={s.page}>
    <section id="esp" className={s.hero}>
      <div className="wrap">
        <div className="label">Air pollution control systems</div>
        <h1>Electrostatic<br/>Precipitator (ESP)</h1>
        <p>An ESP uses electricity to pull fine dust and ash out of industrial exhaust before the gas reaches the chimney.</p>
        <div className={s.actions}><a className="cta" href="#working">See how it works <ArrowDown size={18}/></a>
        <a href="#esp-services">ESP services</a>
        <a href="#planning">Plan an installation</a></div>
      </div>
    </section>
    <section className="wrap">
      <div className="label">Purpose and benefits</div>
      <h2>Why use an ESP?</h2>
      <p className={s.lead}>When a boiler burns solid fuel, some ash is light enough to leave with the exhaust. This is called fly ash. An ESP catches it before it escapes through the stack. Cement kilns and steel plants can use the same principle to collect process dust.</p>
      <div className={s.benefits}>{benefits.map(([Icon,title,text])=><div key={title}><Icon size={30}/><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>
    <section id="working" className={s.tint}><div className="wrap">
      <div className="label">Interactive guide</div>
      <h2>How a dry ESP works</h2>
      <p>Follow the dust from the inlet to the hoppers. Select a stage to highlight it in the diagram.</p>
      <Gallery labels={steps.map(step=>step[0])}>
        {steps.map(([label,title,text,part],i)=><div className={s.slide} key={label}>
          <Diagram stage={i}/>
          <div><div className="label">Step 0{i+1}</div><h3>{title}</h3><p>{text}</p><strong>{part}</strong></div>
        </div>)}
      </Gallery>
    </div></section>
    <section className="wrap">
      <div className="label">Site gallery</div><h2>What to look for on site</h2>
      <p>Open a photograph to see the full view and learn what each part means for installation.</p>
      <div className={s.photos}>{photos.map(([file,title,text])=>
        <Photo key={file} title={title} text={text}>
          <Image unoptimized width={960} height={600} src={"/esp/"+file+".jpg"} alt={title}/>
        </Photo>)}</div>
    </section>
    <section className={s.tint}><div className="wrap">
      <div className="label">Equipment selection</div><h2>Dry or wet ESP?</h2>
      <p>Both use an electric field. The difference is how the collected material leaves the plates.</p>
      <div className={s.types}>
        <div><h3>Dry ESP</h3><p>Hammers shake dust into hoppers. This is a common option for dry fly ash and mineral dust.</p><strong>Plan for</strong><p>Space below the unit to remove, convey and store dry material.</p></div>
        <div><h3>Wet ESP</h3><p>Water rinses the collecting surfaces. Engineers may consider this option for fine mist or sticky particles that are hard to shake off.</p><strong>Plan for</strong><p>A water supply, drainage and treatment of the collected liquid.</p></div>
      </div>
      <p><b>What are the limits?</b> An ESP targets particles and droplets. Gaseous pollutants such as sulphur dioxide may need separate treatment. Collection performance depends on gas flow, temperature and how readily the dust conducts electricity.</p>
    </div></section>
    <section className={"wrap "+s.catalogue} id="esp-services">
      <div className="label">Engineering and maintenance</div>
      <h2>ESP services</h2>
      <p className={s.lead}>Choose the situation closest to yours. Open a service to see the proposed work and what to request in your quotation.</p>
      <div className={s.options}>
        {[0,1].map(column=>
          <div className={s.stack} key={column}>
            {services.map(([Icon,title,need,scope,result],index)=>index%2===column && (
              <details key={title} name="esp-services" style={{order:index}}>
                <summary>
                  <Icon size={25} aria-hidden="true"/>
                  <span>{title}<small>{need}</small></span>
                  <Plus size={20} aria-hidden="true"/>
                </summary>
                <div>
                  <strong>What the work covers</strong><p>{scope}</p>
                  <strong>What to request</strong><p>{result}</p>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
      <p>These are example service scopes. Confirm availability, deliverables and contract terms with Aditi Engineering.</p>
      <div className={s.actions}>
        <Link className="cta" href="/contact?service=esp">Enquire about ESP services →</Link>
        <Link href="/services/boilers">Explore industrial boilers</Link>
      </div>
    </section>
    <section id="planning" className={s.plan}><div className={"wrap "+s.services}>
      <div><div className="label">Project checklist</div><h2>Planning an ESP installation?</h2>
      <p>Gather what you have before requesting a quote. If a measurement is missing, ask which site tests are needed before sizing the equipment.</p>
      <Link className="cta" href="/contact?service=esp">Prepare an ESP enquiry →</Link></div>
      <ul>{["Plant location, process, fuel and production rate","Exhaust flow, temperature and moisture at normal and peak loads","Dust type, inlet concentration and target outlet level","Site layout, available height and duct connections","Power supply, ash disposal route and shutdown dates"].map(item=><li key={item}><Check size={19}/>{item}</li>)}</ul>
    </div></section>
  </div>
}
