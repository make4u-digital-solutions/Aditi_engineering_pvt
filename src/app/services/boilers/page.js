import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Industrial Boilers" };

export default function BoilersPage() {
  return (
    <>
      <section id="boilers" className="reverse">
        <div className="wrap split">
          <div>
            <div className="label">Heating & Cooling Solutions</div>
            <h1>{metadata.title}</h1>
            <p>
              Industrial boilers turn water into steam for process heating and power generation. They can use fuel or recover heat from plant exhaust.
            </p>
            <Link className="more" href="/contact?service=boilers">
              Enquire about boiler services <span>→</span>
            </Link>
          </div>
          <Image
            unoptimized
            src="/plant.png"
            width={395}
            height={260}
            alt="Industrial power plant with twin stacks"
          />
        </div>
      </section>

      <section className="wrap topics">
        <h2>How it works and service options</h2>
        <p>
          These equipment and service examples are for demonstration.
          Please confirm your project scope with Aditi Engineering.
        </p>

        <details name="boiler-topics" open>
          <summary>Steam generation and heat recovery</summary>
          <p>A feedwater system supplies water to the boiler. Heat passes through tubes to generate steam. In drum boilers, a drum separates steam from water. A superheater can raise the steam temperature further. Steam heats industrial processes or drives a turbine connected to a generator. An economiser uses exhaust heat to warm incoming water.</p>
        </details>

        <details name="boiler-topics">
          <summary>Boiler types and fuel options</summary>
          <p>Large boilers and fired heaters can use solid, liquid or gaseous fuels. Solid fuel systems include atmospheric fluidised bed (AFBC), internally recirculating circulating fluidised bed (IR-CFBC) and grate boilers for biomass and agricultural waste. Other designs recover heat from engines, turbines or industrial processes.</p>
        </details>

        <details name="boiler-topics">
          <summary>Custom designs and modular systems</summary>
          <p>Design choices depend on steam demand, fuel, emissions requirements and available space. Factory-tested units mounted on a common frame reduce on-site assembly. Hybrid systems accommodate fuel changes. Applications include steel, refineries, petrochemicals, power, cement, sugar, distilleries, fertilisers, paper, chemicals, non-ferrous metals and textiles.</p>
        </details>

        <details name="boiler-topics">
          <summary>Plant improvement and maintenance</summary>
          <p>Plant services can include equipment upgrades, feasibility studies, energy audits, construction management, turnkey projects, operations, maintenance, spare parts and digital services across equipment brands. Inspections, integrity testing and remaining-life studies help teams prioritise repairs based on equipment condition and reliability.</p>
        </details>

        <details name="boiler-topics">
          <summary>Manufacturer example (demo)</summary>
          <p>An example equipment supplier reports 2,700+ installations in 65+ countries, four manufacturing facilities and experience with 140+ fuels. These figures illustrate a supplier profile and do not describe Aditi Engineering.</p>
        </details>

        <Link className="cta" href="/services/esp">
          Explore ESP services →
        </Link>
      </section>
    </>
  );
}
