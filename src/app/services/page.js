import Division from "../division";
import Link from "next/link";
export const metadata={title:"Services"};

const esp=[
 ["How an ESP collects dust","Gas distribution plates spread the incoming gas. High-voltage discharge electrodes charge the particles. The particles stick to collecting plates while treated gas flows out. In dry units, hammers knock dust into hoppers. Wet units wash the collecting surfaces."],
 ["Electrodes, controls and ash removal","Thermax describes dry and wet systems for more than 100 kinds of particles, designed for continuous operation with little maintenance. A digital signal processor (DSP) automatically adjusts power. Rigid double-spiked electrodes create the discharge, while shaped collecting plates provide stiffness. The Thermax Impulse Gravity Impact (TIGI) mechanism strikes from above and tumbling hammers rap from below to release ash."],
 ["Inspection and performance audits","Equipment health checks identify faults. Performance audits look for opportunities to improve collection and power use. Engineers can model gas flow using computational fluid dynamics (CFD) to find uneven distribution."],
 ["Repairs, spare parts and annual support","The Thermax reference covers spares for air pollution control equipment across brands, repairs, complete overhauls and remote technical assistance. Support options include annual maintenance contracts (AMC) and annual service contracts (ASC)."]
];
const boiler=[
 ["Steam generation and heat recovery","A feedwater system supplies water to the boiler. Heat passes through tubes to generate steam. In drum boilers, a drum separates steam from water. A superheater can raise the steam temperature further. Steam heats industrial processes or drives a turbine connected to a generator. An economiser uses exhaust heat to warm incoming water."],
 ["Boiler types and fuel options","Thermax Babcock and Wilcox Energy Solutions (TBWES) describes large boilers and fired heaters using solid, liquid or gaseous fuels. Solid fuel systems include atmospheric fluidised bed (AFBC), internally recirculating circulating fluidised bed (IR-CFBC) and grate boilers for biomass and agricultural waste. Other designs recover heat from engines, turbines or industrial processes."],
 ["Custom designs and modular systems","Design choices depend on steam demand, fuel, emissions requirements and available space. Factory-tested units mounted on a common frame reduce on-site assembly. Hybrid systems accommodate fuel changes. Applications include steel, refineries, petrochemicals, power, cement, sugar, distilleries, fertilisers, paper, chemicals, non-ferrous metals and textiles."],
 ["Plant improvement and maintenance","The TBWES service portfolio covers equipment upgrades, feasibility studies, energy audits, construction management, turnkey projects, operations, maintenance, spare parts and digital services across equipment brands. Inspections, integrity testing and remaining-life studies help teams prioritise repairs based on equipment condition and reliability."],
 ["Manufacturer background","Thermax subsidiary TBWES reports 2,700+ installations in 65+ countries, four manufacturing facilities and experience with 140+ fuels. Its renovation work dates back to the early 1990s. It describes partner coverage in the Middle East, Southeast Asia, Africa and parts of Latin America and Europe. These figures belong to TBWES."]
];
function Topics({items}){
 return <div className="wrap topics">{items.map(([heading,text],i)=><details key={heading} open={i===0}><summary>{heading}</summary><p>{text}</p></details>)}</div>
}
export default function Services(){
 return <><div className="wrap intro"><h1>Services</h1>
 <Link href="#esp">Electrostatic Precipitator ↓</Link>　<Link href="#boilers">Industrial Boilers ↓</Link>
 <p>Equipment examples and service options below come from Thermax and TBWES reference material. Please confirm the scope of your project with Aditi Engineering.</p></div>
 <Division full/><Topics items={esp}/><Division boiler full/><Topics items={boiler}/></>
}
