import { Link } from "wouter";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function Footer() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("vidatha_privacy_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptConsent = () => {
    localStorage.setItem("vidatha_privacy_consent", "true");
    setShowBanner(false);
  };

  return (
    <>
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-auto border-t-[6px] border-blue-600">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://i.ibb.co/V0cyJxNm/Chat-GPT-Image-Jun-15-2026-02-34-54-AM-3.png" 
                alt="Vidatha Logo" 
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-700 shadow-sm transition-all hover:scale-105"
              />
              <span className="font-bold text-xl">Vidatha</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting rural communities, entrepreneurs, and SMEs with science, technology, and innovation to empower local industries and foster sustainable development across Sri Lanka.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400">About Vidatha</Link></li>
              <li><Link href="/services" className="hover:text-blue-400">Services</Link></li>
              <li><Link href="/centres" className="hover:text-blue-400">Find a Centre</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/repository" className="hover:text-blue-400">Technology Repository</Link></li>
              <li><Link href="/success-stories" className="hover:text-blue-400">Success Stories</Link></li>
              <li><Link href="/incubation" className="hover:text-blue-400">Incubation Centres</Link></li>
              <li><Link href="/events" className="hover:text-blue-400">Events & Exhibitions</Link></li>
              <li><Link href="/media" className="hover:text-blue-400">Media Centre</Link></li>
              <li><Link href="/resources" className="hover:text-blue-400">Resource Centre</Link></li>
              <li><Link href="/admin" className="hover:text-blue-400">Admin Login</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>3rd Floor, Sethsiripaya Stage I,</li>
              <li>Battaramulla,</li>
              <li>Sri Lanka</li>
              <li className="pt-2">Email: info@vidatha.gov.lk</li>
              <li>Phone: +94 11 234 5678</li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 Vidatha Programme, Government of Sri Lanka. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/accessibility" className="hover:text-gray-300">Accessibility Statement</Link>
            <Link href="/sitemap" className="hover:text-gray-300">Sitemap</Link>
          </div>
        </div>
      </footer>

      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-blue-900 border-t border-blue-800 text-white p-4 sm:p-6 z-[100] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 max-w-4xl text-sm leading-relaxed">
            <strong className="block mb-1 text-base text-blue-300">Privacy Notice & Consent</strong>
            We use cookies and similar technologies to enhance your browsing experience, serve personalized content, and analyze our traffic. By continuing to use this website, you consent to our data collection methods in accordance with our Privacy Policy and the requirements of the Vidatha Programme. Data submitted through our forms (Inquiries, Feedback, Services) will securely route to relevant officers strictly for processing.
          </div>
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button 
              onClick={acceptConsent}
              className="bg-white text-blue-900 font-bold px-6 py-2.5 rounded-md hover:bg-gray-100 transition shadow w-full sm:w-auto text-sm"
            >
              Accept & Continue
            </button>
            <button onClick={() => setShowBanner(false)} className="text-gray-400 hover:text-white p-2">
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
