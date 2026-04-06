import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Inicio', href: '#home' },
  { name: 'Planes', href: '#planes' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Sedes', href: '#sedes' },
  { name: 'Aprende', href: '#aprende' },
  { name: 'Testimonios', href: '#testimonios' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <img
            src="/logodondorrego.png"
            alt="Don Dorrego Logo"
            className="h-20 md:h-22 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150x50?text=Don+Dorrego';
            }}
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href="https://wa.me/541162229854?text=Hola!%20Quiero%20información%20sobre%20los%20planes%20de%20manejo"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-black px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-primary-dark transition-all transform hover:scale-105"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-black p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <button
          className="absolute top-6 right-6 p-2"
          onClick={() => setIsOpen(false)}
        >
          <X size={32} />
        </button>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold uppercase tracking-widest hover:text-primary"
          >
            {item.name}
          </a>
        ))}
        <a
          href="https://wa.me/541162229854?text=Hola!%20Quiero%20información%20sobre%20los%20planes%20de%20manejo"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 text-xl shadow-lg"
        >
          <MessageCircle size={24} />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
