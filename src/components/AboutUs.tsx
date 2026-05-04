import { ShieldCheck, Flame, Leaf } from 'lucide-react';

export default function AboutUs() {
  const features = [
    {
      icon: <Flame className="w-6 h-6 text-[#d23f2b]" />,
      title: 'Traditional Dum Pukht',
      description: 'Slow-cooked in sealed handis to lock in aromas and flavors.'
    },
    {
      icon: <Leaf className="w-6 h-6 text-[#d23f2b]" />,
      title: 'Premium Ingredients',
      description: 'Aged basmati rice, grass-fed meat, and organic spices.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#d23f2b]" />,
      title: '100% Hygienic',
      description: 'Prepared in highly sanitized cloud kitchens with strict QC.'
    }
  ];

  return (
    <section className="py-24 bg-surface" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=800&auto=format&fit=crop" 
                alt="Chef preparing" 
                className="w-full h-[300px] object-cover rounded-3xl"
              />
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop" 
                alt="Spices" 
                className="w-full h-[300px] object-cover rounded-3xl mt-12"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-2xl">
              <div className="w-24 h-24 rounded-full border-2 border-brand border-dashed flex items-center justify-center">
                <span className="font-serif font-bold text-2xl text-ink text-center leading-tight">Since<br/>2020</span>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-6">Our Culinary Heritage</h2>
            <p className="text-lg text-ink/70 mb-10">
              At Shahran Kitchen, we don't just cook food; we craft experiences. Born from a generations-old family recipe, our mission is to bring the authentic, royal taste of Biryani to your dining table without compromising on speed or quality.
            </p>
            
            <div className="space-y-8 text-left">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-ink mb-2">{feature.title}</h4>
                    <p className="text-ink/70">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
