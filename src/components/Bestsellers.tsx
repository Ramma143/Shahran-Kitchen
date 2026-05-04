import { Star, Clock } from 'lucide-react';
import { MENU_ITEMS } from '../constants';

export default function Bestsellers() {
  const bestsellers = MENU_ITEMS.filter(item => item.tags.includes('Bestseller'));

  return (
    <section className="py-24 bg-surface" id="bestsellers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">Our Signature Dishes</h2>
          <p className="text-ink/70 max-w-2xl mx-auto text-lg">
            Loved by thousands. Try the dishes that made us famous.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestsellers.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-ink/5 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-brand text-white text-xs font-bold rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-2xl font-bold text-ink">{item.name}</h3>
                  <span className="text-brand font-bold text-xl">AED {item.price}</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center text-accent">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-sm font-bold">{item.rating}</span>
                  </div>
                  <span className="text-ink/40 text-sm">({item.reviews}+ orders)</span>
                </div>
                <p className="text-ink/70 text-sm mb-6 flex-grow">
                  {item.description}
                </p>
                <button className="w-full py-3.5 bg-brand-light text-brand hover:bg-brand hover:text-white font-bold rounded-xl transition-colors">
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
