import Link from "next/link";
export const metadata={title:"Founders"};
export default function Founders(){
 return <article className="wrap"><div className="label">Aditi Engineering</div><h1>Our founders</h1>
 <p>Our founding team brings together two areas of industrial engineering that matter to plant operators every day, dust collection and steam generation.</p>
 <h2>A message from the founders</h2>
 <blockquote>“When a plant team calls about a recurring problem, our first question is what they see on the floor. A change in ash collection or steam demand can tell us where to begin. We want every customer to understand what needs attention, why it matters and what can wait until the next shutdown.”</blockquote>
 <small>Draft message for review. Founder profiles and photographs are pending approval.</small><br/>
 <Link className="more" href="/contact">Contact the team →</Link></article>
}
