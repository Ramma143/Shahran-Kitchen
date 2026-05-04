import { Timer, ArrowRight } from 'lucide-react';

export default function Offers() {
  return (
    <section className="py-24 bg-ink text-surface" id="offers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center bg-brand rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=1000&auto=format&fit=crop')] bg-cover mix-blend-overlay"></div>
          
          <div className="md:w-1/2 relative z-10 text-center md:text-left mb-8 md:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full font-bold text-sm tracking-wider uppercase mb-6 text-white border border-white/30">
              <Timer className="w-4 h-4" /> Limited Time Offer
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-4 text-white">
              Midnight<br/>Cravings?
            </h2>
            <p className="text-xl text-white/90 mb-8 font-medium">
              Get <span className="font-bold text-2xl text-[#ffe399]">20% OFF</span> on all Biryani orders placed between 12 AM and 3 AM.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button className="px-8 py-4 bg-white text-brand font-bold rounded-full hover:bg-surface transition-colors shadow-lg flex items-center justify-center text-lg gap-2">
                Order Now <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-white/70">Min. order AED 50</p>
            </div>
          </div>
          
          <div className="md:w-1/2 relative z-10 flex justify-center md:justify-end">
             <div className="w-64 h-64 md:w-80 md:h-80 bg-[#ffe399] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20"></div>
             <img 
               src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop" 
               alt="Midnight offer biryani" 
               className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-8 border-white/10 shadow-2xl relative z-10"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
