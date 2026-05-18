import { useState } from "react"
import { business } from "../data/content"

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

 

  

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300">
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">

        {/* Logo */}
        <div className="cursor-pointer">
          <p className="font-bold text-[17px] text-[#1a4f8a]">{business.shortName}</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">{business.city}, Texas</p>
        </div>



        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {business.navLinks.map((link: any) => (
            <li key={link.href}>
              <button  className="text-sm font-medium text-gray-700 hover:text-[#1a4f8a] bg-transparent border-none cursor-pointer transition-colors">
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href={`tel:${business.phone}`} 
             className="text-sm font-semibold text-[#1a4f8a]">
            {business.phone}
          </a>
          <button className="bg-[#1a4f8a] hover:bg-[#0d3260] text-white text-sm font-semibold px-5 py-2 rounded cursor-pointer transition-colors">
            Get Free Quote
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100 ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 py-5 flex flex-col gap-4">
          {business.navLinks.map((link: any) => (
            <button key={link.href} className="text-left text-[15px] font-medium text-gray-700 hover:text-[#1a4f8a] bg-transparent border-none cursor-pointer py-1">
              {link.label}
            </button>
          ))}
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
            <a href={`tel:${business.phone}`} 
               className="text-sm font-semibold text-[#1a4f8a] no-underline">
              📞 {business.phone}
            </a>
            
            <button className="bg-[#1a4f8a] text-white text-sm font-semibold px-5 py-3 rounded border-none cursor-pointer">
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}