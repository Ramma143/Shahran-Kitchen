import { MapPin, Clock, Phone } from 'lucide-react';
import { LOCATIONS } from '../constants';

export default function Locations() {
  return (
    <section className="py-24 bg-[#FFF5F0]" id="locations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">Our Cloud Kitchens</h2>
          <p className="text-ink/70 max-w-2xl mx-auto text-lg">
            Strategically located to deliver piping hot food across the city.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LOCATIONS.map(location => (
            <div key={location.id} className="bg-white p-8 rounded-3xl shadow-sm border border-ink/5 hover:border-brand/30 transition-all hover:-translate-y-1 text-center md:text-left">
              <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0 text-brand">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-ink mb-4">{location.name}</h3>
              <div className="space-y-4 text-ink/70">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 text-accent" />
                  <span>{location.address}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Clock className="w-5 h-5 flex-shrink-0 text-accent" />
                  <span>{location.timings}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                  <a href={`tel:${location.phone.replace(/\\s/g, '')}`} className="hover:text-brand font-medium transition-colors">
                    {location.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-3xl p-4 shadow-sm border border-ink/5">
            {/* Using a placeholder for google maps iframe for aesthetic display */}
           <div className="w-full h-[400px] bg-ink/5 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" 
                alt="Map view" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
              />
              <div className="relative z-10 bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg border border-white font-bold text-xl text-ink">
                Coverage Map View
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
