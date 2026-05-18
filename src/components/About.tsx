import { business } from '../data/content'

export default function About() {
  return (
    <section id="about" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left — stat box */}
        <div className="bg-(--color-brand) rounded-xl p-10 text-white">
          <p className="text-5xl font-black text-(--color-gold)">{business.reviewCount}+</p>
          <p className="text-sm font-semibold mt-1 mb-6">Satisfied Customers in {business.city}</p>
          <p className="text-white/80 text-sm leading-relaxed italic">
            "{business.featuredReview}"
          </p>
          <div className="mt-4 text-yellow-400 text-lg">⭐⭐⭐⭐⭐
            <span className="text-white/60 text-xs ml-2">{business.rating} avg rating</span>
          </div>
        </div>

        {/* Right — about content */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-(--color-gold) mb-2">About Us</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            {business.city}'s Plumbing Pros Since {business.year}
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">{business.about}</p>

          {/* Perks */}
          <div className="grid grid-cols-2 gap-6">
            {business.perks.map((perk: any) => (
              <div key={perk.title} className="flex gap-3">
                <span className="text-xl">{perk.icon}</span>
                <div>
                  <p className="font-bold text-sm text-gray-900">{perk.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}