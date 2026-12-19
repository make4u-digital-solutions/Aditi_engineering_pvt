import Division from "../../division";

export const metadata = {title:"Industrial Boilers"};

const topics = [
 ["Steam generation and heat recovery","A feedwater system supplies water to the boiler. Heat passes through tubes to generate steam. In drum boilers, a drum separates steam from water. A superheater can raise the steam temperature further. Steam heats industrial processes or drives a turbine connected to a generator. An economiser uses exhaust heat to warm incoming water."],
 ["Boiler types and fuel options","Thermax Babcock and Wilcox Energy Solutions (TBWES) describes large boilers and fired heaters using solid, liquid or gaseous fuels. Solid fuel systems include atmospheric fluidised bed (AFBC), internally recirculating circulating fluidised bed (IR-CFBC) and grate boilers for biomass and agricultural waste. Other designs recover heat from engines, turbines or industrial processes."],
 ["Custom designs and modular systems","Design choices depend on steam demand, fuel, emissions requirements and available space. Factory-tested units mounted on a common frame reduce on-site assembly. Hybrid systems accommodate fuel changes. Applications include steel, refineries, petrochemicals, power, cement, sugar, distilleries, fertilisers, paper, chemicals, non-ferrous metals and textiles."],
 ["Plant improvement and maintenance","The TBWES service portfolio covers equipment upgrades, feasibility studies, energy audits, construction management, turnkey projects, operations, maintenance, spare parts and digital services across equipment brands. Inspections, integrity testing and remaining-life studies help teams prioritise repairs based on equipment condition and reliability."],
 ["Manufacturer background","Thermax subsidiary TBWES reports 2,700+ installations in 65+ countries, four manufacturing facilities and experience with 140+ fuels. Its renovation work dates back to the early 1990s. It describes partner coverage in the Middle East, Southeast Asia, Africa and parts of Latin America and Europe. These figures belong to TBWES."]
];

export default function BoilersPage(){
  return <Division boiler topics={topics}/>;
}
