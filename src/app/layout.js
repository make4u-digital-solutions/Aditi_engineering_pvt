import "./globals.css";
import Header from "./header";
import Footer from "./footer";

const message = "Hello Aditi Engineering, I visited your website and would like to discuss my plant's requirements. Could you share more about your ESP and industrial boiler services?";

export const metadata = {
 title:{default:"Aditi Engineering Pvt. Limited",template:"%s | Aditi Engineering"},
 description:"Explore electrostatic precipitators for dust collection and industrial boilers for steam and power generation.",
 robots:{index:false}
};

export default function Layout({children}){
 return <html lang="en"><body><Header/><main>{children}</main>
 <Footer/>
 <a className="whatsapp" href={`https://wa.me/917479638558?text=${encodeURIComponent(message)}`}
    target="_blank" rel="noopener noreferrer" aria-label="Chat with Aditi Engineering on WhatsApp (opens in a new tab)"
    title="Chat on WhatsApp">
   <svg width="34" height="34" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
     <path fillRule="evenodd" d="M16 2a14 14 0 0 0-12.2 20.9L1.7 30.4l7.7-2A14 14 0 1 0 16 2Zm0 2.5a11.5 11.5 0 1 1-6 21.3l-.45-.27-4.3 1.14 1.17-4.18-.3-.48A11.5 11.5 0 0 1 16 4.5Z"/>
     <path d="M11.6 9.2c-.5 0-.9.1-1.3.6-.5.5-1.7 1.7-1.7 4s1.7 4.5 2 4.9c.3.3 3.3 5 8.2 6.4 2.4.7 4.1-.3 4.8-1.3.5-.7.7-2.1.5-2.4-.1-.2-.5-.4-.9-.6l-2.9-1.4c-.4-.1-.7-.2-1 .3l-1.3 1.5c-.3.3-.5.3-.9.1a11.1 11.1 0 0 1-5-4.4c-.3-.5 0-.7.3-1l1-1.3c.2-.3.1-.6 0-.9l-1.3-3.6c-.2-.6-.5-.9-1-.9Z" transform="translate(1 0) scale(.95)"/>
   </svg>
 </a>
 </body></html>
}
