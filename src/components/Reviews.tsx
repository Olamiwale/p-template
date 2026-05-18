import { business } from '../data/content'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-(--color-gold) mb-2">Customer Reviews</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">What {business.city} Says About Us</h2>
          <div className="flex items-center justify-center gap-4">
            <p className="text-5xl font-black text-(--color-brand)">{business.rating}</p>
            <div>
              <p className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</p>
              <p className="text-sm text-gray-500">Based on {business.reviewCount} Google reviews</p>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {business.reviews.map((review: any) => (
            <div key={review.name} className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between">
              <div>
                <p className="text-yellow-400 text-sm mb-3">{'⭐'.repeat(review.rating)}</p>
                <p className="text-sm text-gray-600 leading-relaxed italic mb-6">"{review.text}"</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-(--color-brand) text-white text-xs font-bold flex items-center justify-center">
                    {review.name.split(' ').map((n: any) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400">Google ✓</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}