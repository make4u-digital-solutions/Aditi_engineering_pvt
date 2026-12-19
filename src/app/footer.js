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
      <DemoContacts/>
    </div>
    <div className="wrap copyright">© 2026 Aditi Engineering Pvt. Limited <Link href="/contact">Project enquiries →</Link></div>
  </footer>;
}

function DemoContacts(){
  return <section className={"wrap "+s.directory} aria-label="Sample contact details">
    <h2>Contact details</h2>
    <p>These sample addresses, company number and phone number are for layout review only. Aditi Engineering’s official details are pending.</p>
    <div className={s.offices}>
      <address><strong>Registered office</strong>D-13, MIDC Industrial Area,<br/>R. D. Aga Road, Chinchwad,<br/>Pune 411019, Maharashtra, India</address>
      <address><strong>Corporate office</strong>14 Mumbai-Pune Road, Wakdewadi,<br/>Pune 411003, Maharashtra, India</address>
      <div><strong>Corporate Identity Number</strong>L29299PN1980PLC022787
        <strong>Toll free · 1800-209-0115</strong>
      </div>
    </div>
    <div className={s.social}>
      <strong>Social media preview</strong>
      {["Instagram","LinkedIn","Facebook","YouTube"].map(name=><span key={name}>{name}</span>)}
    </div>
  </section>
}
