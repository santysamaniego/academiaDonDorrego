import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Matias Rodriguez',
    text: 'Increíble experiencia. Perdí el miedo en la primera clase gracias a la paciencia de los instructores.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    plan: 'Full Pack'
  },
  {
    name: 'Sofia Martinez',
    text: 'La pista de prácticas es clave. Me sentí súper segura antes de salir a la calle. ¡Ya tengo mi registro!',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    plan: 'Principiante'
  },
  {
    name: 'Lucas Gomez',
    text: 'El mejor servicio de La Matanza. Te acompañan en todo el proceso, incluso con los trámites.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    plan: 'Intermedio'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-32 bg-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-primary font-black uppercase tracking-[0.5em] text-sm mb-6 block"
          >
            VOCES REALES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-none"
          >
            NUESTROS <span className="text-primary italic">ALUMNOS.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-gray-50 p-12 rounded-[3rem] transition-all duration-700 hover:bg-black hover:text-white"
            >
              <div className="absolute -top-6 -right-6 bg-primary p-6 rounded-full shadow-xl rotate-12 group-hover:rotate-0 transition-transform">
                <Quote size={32} className="text-black" />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-xl font-bold italic leading-relaxed mb-12">
                "{t.text}"
              </p>

              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
                  <img 
                    src={t.img} 
                    alt={t.name} 
                    className="w-16 h-16 rounded-full object-cover border-4 border-white relative z-10"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-black text-lg tracking-tight">{t.name}</h4>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">{t.plan}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
