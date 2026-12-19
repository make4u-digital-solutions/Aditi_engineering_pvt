import "./globals.css";
import Header from "./header";
import Link from "next/link";

export const metadata = {
 title:{default:"Aditi Engineering Pvt. Limited",template:"%s | Aditi Engineering"},
 description:"Explore electrostatic precipitators for dust collection and industrial boilers for steam and power generation.",
 robots:{index:false}
};

export default function Layout({children}){
 return <html lang="en"><body><Header/><main>{children}</main>
 <footer><div className="wrap">© 2026 Aditi Engineering Pvt. Limited <Link href="/contact">Project enquiries →</Link></div></footer>
 </body></html>
}
