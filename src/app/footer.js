import Link from "next/link";
import s from "./home.module.css";

export default function Footer(){
  return <footer className={s.home}>
    <div className={s.dark}>
    <div className={"wrap "+s.links}>
      <div><strong>Aditi Engineering Pvt. Limited</strong><p>Air pollution control and industrial steam systems.</p></div>
      <div><strong>Quick links</strong><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/founders">Founders</Link></div>
      <div><strong>Services</strong><Link href="/services/esp">Electrostatic Precipitator</Link><Link href="/services/boilers">Industrial Boilers</Link></div>
      <div><strong>Contact</strong><Link href="/contact">Contact us ↗</Link><Link href="/#enquiry">Prepare an enquiry →</Link></div>
    
      </div>
      <ThermaxContacts/>
    </div>
    <div className="wrap copyright">© 2026 Aditi Engineering Pvt. Limited <Link href="/contact">Project enquiries →</Link></div>
  </footer>;
}

function ThermaxContacts(){
  return <section className={"wrap "+s.directory} aria-label="Thermax Limited contacts">
    <h2>Thermax Limited</h2>
    <p>Manufacturer contact details for Thermax equipment. For Aditi Engineering projects, select Prepare an enquiry.</p>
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
