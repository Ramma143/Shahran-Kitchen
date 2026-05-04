import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-ink text-surface">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2000&auto=format&fit=crop"
          alt="Premium Biryani"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row items-center">
        <div className="md:w-3/5">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm">
            <span className="text-xs font-bold tracking-wider text-accent uppercase">
              100% Authentic Flavors
            </span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-6">
            Premium Biryani <br className="hidden md:block" />
            <span className="text-brand">Delivered Fresh.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-surface/80 mb-10 max-w-2xl mx-auto md:mx-0 font-medium">
            Experience the royal taste of authentic cloud kitchen delicacies. Prepared with passion, delivered hot to your doorstep.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 bg-brand text-white font-bold rounded-full hover:bg-brand-hover transition-colors shadow-lg shadow-brand/20 flex items-center justify-center text-lg gap-2"
            >
              Order Now <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 bg-surface text-ink font-bold rounded-full hover:bg-surface/90 transition-colors text-lg"
            >
              View Menu
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-surface/10">
            <p className="text-sm font-semibold text-surface/60 mb-4 uppercase tracking-widest text-center md:text-left">
              Also available on
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <button className="px-6 py-2.5 bg-[#FF5A00]/10 border border-[#FF5A00]/20 text-[#FF5A00] font-bold rounded-full hover:bg-[#FF5A00] hover:text-white transition-colors text-sm">
                Talabat
              </button>
              <button className="px-6 py-2.5 bg-[#FEE000]/10 border border-[#FEE000]/20 text-[#FEE000] font-bold rounded-full hover:bg-[#FEE000] hover:text-black transition-colors text-sm">
                Noon
              </button>
              <button className="px-6 py-2.5 bg-[#47A23F]/10 border border-[#47A23F]/20 text-[#47A23F] font-bold rounded-full hover:bg-[#47A23F] hover:text-white transition-colors text-sm">
                Careem
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
