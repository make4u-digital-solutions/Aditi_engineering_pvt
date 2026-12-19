import "./globals.css";
import Header from "./header";
import Footer from "./footer";

export const metadata = {
 title:{default:"Aditi Engineering Pvt. Limited",template:"%s | Aditi Engineering"},
 description:"Explore electrostatic precipitators for dust collection and industrial boilers for steam and power generation.",
 robots:{index:false}
};

export default function Layout({children}){
 return <html lang="en"><body><Header/><main>{children}</main>
 <Footer/>
 </body></html>
}
