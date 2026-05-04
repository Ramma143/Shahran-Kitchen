import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-10 border-t border-surface/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          
          <div className="lg:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold text-brand inline-block mb-6">
              Shahran<span className="text-surface">Kitchen</span>
            </a>
            <p className="text-surface/60 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Premium cloud kitchen delivering authentic Biryani and traditional delicacies straight to your door.
            </p>
          </div>

          <div>
            <h4 className="text-surface font-bold mb-6 tracking-wide uppercase text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#menu" className="text-surface/60 hover:text-brand transition-colors text-sm">Our Menu</a></li>
              <li><a href="#bestsellers" className="text-surface/60 hover:text-brand transition-colors text-sm">Bestsellers</a></li>
              <li><a href="#offers" className="text-surface/60 hover:text-brand transition-colors text-sm">Latest Offers</a></li>
              <li><a href="#about" className="text-surface/60 hover:text-brand transition-colors text-sm">Our Story</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-surface font-bold mb-6 tracking-wide uppercase text-sm">Order Platforms</h4>
            <ul className="space-y-4 flex flex-col items-center md:items-start">
              <li>
                <a href="#" className="text-surface/60 hover:text-[#FF5A00] transition-colors text-sm flex items-center gap-2">
                  Talabat <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-surface/60 hover:text-[#FEE000] transition-colors text-sm flex items-center gap-2">
                  Noon Food <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-surface/60 hover:text-[#47A23F] transition-colors text-sm flex items-center gap-2">
                  Careem <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-brand font-bold transition-colors text-sm flex items-center gap-2">
                  Direct Order (Save 10%)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-surface font-bold mb-6 tracking-wide uppercase text-sm">Contact Us</h4>
            <ul className="space-y-4 text-surface/60 text-sm">
              <li>Email: order@shahrankitchen.ae</li>
              <li>Phone: +971 50 123 4567</li>
              <li>Head Office: Al Karama, Dubai, UAE</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-surface/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-surface/40 text-xs">
          <p>© {new Date().getFullYear()} Shahran Kitchen. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-surface transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-surface transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
