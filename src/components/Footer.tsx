import { business } from '../data/content'

export default function Footer() {


  return (
    <footer className="bg-[#0d3260] text-white/70 py-14 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">

          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg mb-2">{business.shortName}</p>
            <p className="text-sm leading-relaxed max-w-xs">{business.about}</p>
          </div>

          {/* Services */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">Services</p>
            <ul className="flex flex-col gap-2 list-none">
              {business.services.map((s) => (
                <li key={s.title}>
                  <button className="text-sm text-white/70 hover:text-white bg-transparent border-none cursor-pointer transition-colors">
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">Contact</p>
            <ul className="flex flex-col gap-2 list-none text-sm">
              <li><a href={`tel:${business.phone}`} className="text-white/70 hover:text-white no-underline transition-colors">📞 {business.phone}</a></li>
              <li><a href={`mailto:${business.email}`} className="text-white/70 hover:text-white no-underline transition-colors">✉️ {business.email}</a></li>
              <li>📍 {business.address}</li>
              <li>🕐 Open 24/7</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-sm">© {new Date().getFullYear()} {business.name} · All rights reserved.</p>
          <div className="bg-(--color-gold) text-white text-xs font-bold px-4 py-2 rounded">
            ⭐ {business.rating} Stars on Google
          </div>
        </div>

      </div>
    </footer>
  )
}