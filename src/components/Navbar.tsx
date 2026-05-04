import { Menu, X, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'About', href: '#about' },
    { name: 'Locations', href: '#locations' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-serif text-2xl font-bold text-brand">
              Shahran<span className="text-ink">Kitchen</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-ink/70 hover:text-brand transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#menu"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-brand text-white font-semibold rounded-full hover:bg-brand-hover transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Order Now
            </a>
          </div>

          <div className="flex items-center md:hidden gap-4">
            <a href="#menu" className="p-2 text-brand">
              <ShoppingBag className="w-6 h-6" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ink hover:text-brand"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-surface border-b border-ink/5 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-4 text-base font-medium text-ink hover:text-brand border-b border-ink/5"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
