import Link from "next/link";
import Division from "./division";

export default function Home(){
 return <><div className="hero"><div className="wrap">
 <div className="label">Aditi Engineering Pvt. Limited</div>
 <h1>Industrial Engineering<br/>&amp; Environmental<br/>Solutions</h1>
 <p>We specialise in electrostatic precipitators and industrial boilers for cleaner air and reliable steam generation.</p>
 <Link className="cta" href="/services">Explore Services <span>→</span></Link>
 </div></div><Division/><Division boiler/></>
}
