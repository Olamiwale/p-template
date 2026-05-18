import { business } from '../data/content'

export default function Services() {
 

  return (
    <section id="services" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

    
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text--(--color-gold) mb-2">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">Complete Plumbing Services</h2>
          <p className="text-gray-500 max-w-md mx-auto">From routine maintenance to emergency repairs</p>
        </div>

   
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {business.services.map((service) => (
            <div key={service.title} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="text-3xl mb-3">{service.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

    
        <div className="bg-(--color-brand) rounded-lg px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg">Plumbing Emergency? Call Us Now.</p>
            <p className="text-white/70 text-sm mt-1">Available 24/7 across {business.city}</p>
          </div>
          <a href={`tel:${business.phone}`} className="bg-(--color-gold) hover:bg-(--color-gold-dark) text-white font-bold px-6 py-3 rounded transition-colors whitespace-nowrap no-underline">
            📞 {business.phone}
          </a>
        </div>

      </div>
    </section>
  )
}