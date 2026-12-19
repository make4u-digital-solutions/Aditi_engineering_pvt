import Link from "next/link";
export const metadata={title:"About"};
export default function About(){
 return <article className="wrap"><div className="label">About us</div><h1>Aditi Engineering Pvt. Limited</h1>
 <p>We focus on two systems that often work side by side in industrial plants. Boilers provide steam for production, while electrostatic precipitators capture fine dust from exhaust gases.</p>
 <h2>Our approach</h2><p>We start with the people who run the plant. What has changed in daily operation? Which parts need attention? How much time is available during the next shutdown? These answers help us define the work and explain the options.</p>
 <h2>Our goal</h2><p>Help plant teams control particulate emissions and maintain a dependable steam supply with practical maintenance plans.</p>
 <Link className="more" href="/services/esp">Explore ESP services →</Link>
 <Link className="more" href="/services/boilers">Explore boiler services →</Link></article>
}
