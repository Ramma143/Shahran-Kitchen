import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../constants';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-24 bg-[#FFF5F0]" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">Explore Menu</h2>
            <p className="text-ink/70 text-lg">Freshly prepared, delivered hot.</p>
          </div>
          
          <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 hide-scrollbar gap-2">
            {MENU_CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-semibold text-sm transition-colors ${
                  activeCategory === category
                    ? 'bg-ink text-surface'
                    : 'bg-white text-ink border border-ink/10 hover:border-ink/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-3xl flex gap-4 border border-ink/5 hover:border-brand/30 transition-colors">
              <div className="w-32 h-32 flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="flex flex-col flex-grow justify-between py-1">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-ink text-lg leading-tight pr-2">{item.name}</h3>
                    <span className="font-bold text-brand whitespace-nowrap">AED {item.price}</span>
                  </div>
                  <p className="text-ink/60 text-xs line-clamp-2 mt-1">{item.description}</p>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <div className="flex gap-1">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center hover:bg-brand hover:text-white transition-colors p-0 border-0">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
