import Division from "../../division";

export const metadata = {title:"Electrostatic Precipitator (ESP)"};

const topics = [
 ["How an ESP collects dust","Gas distribution plates spread the incoming gas. High-voltage discharge electrodes charge the particles. The particles stick to collecting plates while treated gas flows out. In dry units, hammers knock dust into hoppers. Wet units wash the collecting surfaces."],
 ["Electrodes, controls and ash removal","Thermax describes dry and wet systems for more than 100 kinds of particles, designed for continuous operation with little maintenance. A digital signal processor (DSP) automatically adjusts power. Rigid double-spiked electrodes create the discharge, while shaped collecting plates provide stiffness. The Thermax Impulse Gravity Impact (TIGI) mechanism strikes from above and tumbling hammers rap from below to release ash."],
 ["Inspection and performance audits","Equipment health checks identify faults. Performance audits look for opportunities to improve collection and power use. Engineers can model gas flow using computational fluid dynamics (CFD) to find uneven distribution."],
 ["Repairs, spare parts and annual support","The Thermax reference covers spares for air pollution control equipment across brands, repairs, complete overhauls and remote technical assistance. Support options include annual maintenance contracts (AMC) and annual service contracts (ASC)."]
];

export default function EspPage(){
  return <Division topics={topics}/>;
}
