
import { business } from '../data/content'

export default function Hero() {
  

  return (
    <section id="hero" className="mt-[70px] bg-[#1a4f8a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">

      
        <div className="inline-block text-xs font-semibold bg-white/10 border border-white/20 px-4 py-4 rounded-full mb-6">
          ⭐ {business.rating} Stars ·  {business.reviewCount} Reviews on Google
        </div>

     
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5 max-w-2xl">
          {business.city}'s Trusted Plumbing Experts Day or Night
        </h1>

     
        <p className="text-white/75 text-lg leading-relaxed max-w-xl mb-10">
          {business.description}
        </p>

      
        <div className="flex flex-wrap gap-4 mb-14">
          <button  className="bg-(--color-gold) hover:bg-[#d4911a] text-white font-bold px-8 py-4 rounded border-none cursor-pointer transition-colors">
            Get a Free Quote
          </button>
          <button  className="bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-4 rounded border-2 border-white/40 cursor-pointer transition-colors">
            Our Services
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-10 border-t border-white/15 pt-8">
          {business.stats.map((stat: any) => (
            <div key={stat.label}>
              <p className="text-3xl font-black text-[#f5c35a]">{stat.number}</p>
              <p className="text-white/60 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}