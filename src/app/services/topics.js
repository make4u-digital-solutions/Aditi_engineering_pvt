import Link from "next/link";

export default function Topics({items, boiler}){
  return <section className="wrap topics">
    <h2>How it works and service options</h2>
    <p>Based on {boiler?"TBWES":"Thermax"} reference material. Please confirm your project scope with Aditi Engineering.</p>
    {items.map(([heading,text],i)=>
      <details key={heading} open={i===0}>
        <summary>{heading}</summary>
        <p>{text}</p>
      </details>
    )}
    <Link className="cta" href={boiler?"/services/esp":"/services/boilers"}>
      {boiler?"Explore ESP services":"Explore boiler services"} →
    </Link>
  </section>;
}
