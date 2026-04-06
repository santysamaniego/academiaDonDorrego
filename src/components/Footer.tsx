import { Instagram, MessageCircle, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div>
            <img
              src="/logodondorrego.png"
              alt="Don Dorrego Logo"
              className="h-12 mb-8 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150x50?text=Don+Dorrego';
              }}
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Academia Nº1 en opiniones de Google y Facebook en La Matanza. 
              Más de 13 años de trayectoria formando conductores responsables y seguros.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/autoescueladondorrego"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-xl hover:bg-primary hover:text-black transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/541162229854"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-xl hover:bg-primary hover:text-black transition-all"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Navegación
            </h4>
            <ul className="space-y-4">
              {['Inicio', 'Planes', 'Nosotros', 'Sedes', 'Aprende', 'Testimonios'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Contacto
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg text-primary">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">WhatsApp</p>
                  <a href="tel:+541162229854" className="text-gray-300 hover:text-primary transition-colors">+54 11 6222-9854</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Email</p>
                  <a href="mailto:info@dondorrego.com" className="text-gray-300 hover:text-primary transition-colors">info@dondorrego.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Sedes
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">González Catán</p>
                  <p className="text-gray-300 text-sm">KM 30 Dorrego - Av. Rosas 14500</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white/10 p-2 rounded-lg text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Laferrere</p>
                  <p className="text-gray-300 text-sm">Av. Luro 5800</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Don Dorrego Driving School. Todos los derechos reservados.
          </p>
          <div className="flex gap-8 text-xs text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
