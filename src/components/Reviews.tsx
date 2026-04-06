import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';

const reviews = [
  {
    name: "Camila Fernández",
    text: "Los instructores tienen muchísima paciencia. Fui sin saber nada y terminé aprobando el examen en el primer intento.",
    stars: 5,
    date: "hace 2 semanas",
    avatar: "https://i.pravatar.cc/150?u=camila"
  },
  {
    name: "Lucas Gómez",
    text: "Muy buena experiencia. Te acompañan en todo el proceso hasta rendir. Eso hace mucha diferencia.",
    stars: 5,
    date: "hace 1 mes",
    avatar: "https://i.pravatar.cc/150?u=lucas"
  },
  {
    name: "Sofía Rojas",
    text: "Tenía miedo de manejar y me ayudaron a ganar confianza. Recomiendo mucho la academia.",
    stars: 5,
    date: "hace 3 semanas",
    avatar: "https://i.pravatar.cc/150?u=sofia"
  },
  {
    name: "Martín López",
    text: "Excelente atención desde el primer día. Muy organizados y profesionales.",
    stars: 5,
    date: "hace 1 semana",
    avatar: "https://i.pravatar.cc/150?u=martin"
  },
  {
    name: "Valentina Ruiz",
    text: "La pista de práctica es clave. Llegué al examen con mucha más seguridad.",
    stars: 5,
    date: "hace 5 días",
    avatar: "https://i.pravatar.cc/150?u=valen"
  },
  {
    name: "Nicolás Herrera",
    text: "Muy recomendable. Las clases son claras y te preparan bien para rendir.",
    stars: 5,
    date: "hace 2 semanas",
    avatar: "https://i.pravatar.cc/150?u=nico"
  },
  {
    name: "Florencia Castro",
    text: "Me ayudaron a perder el miedo a manejar. Hoy manejo todos los días gracias a ellos.",
    stars: 5,
    date: "hace 1 mes",
    avatar: "https://i.pravatar.cc/150?u=flor"
  }
];

const loopReviews = [...reviews, ...reviews];

export default function Reviews() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    setIsMobile(media.matches);

    const listener = () => setIsMobile(media.matches);
    media.addEventListener('change', listener);

    return () => media.removeEventListener('change', listener);
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden w-full">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Opiniones en Google</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-500 font-bold">4.2</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <span className="text-gray-500 text-sm">(+450 reseñas)</span>
            </div>
          </div>

          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
            alt="Google"
            className="h-5 opacity-80"
          />
        </div>
      </div>

      {/* CARRUSEL */}
      <div className="relative w-full">

        <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div
          className="flex gap-3 md:gap-6 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: isMobile ? 10 : 18, // ⚡ MÁS RÁPIDO en mobile
            ease: "linear",
            repeat: Infinity
          }}
        >
          {loopReviews.map((review, i) => (
            <div
              key={i}
              className="
                min-w-[180px] max-w-[180px]   // 📱 MÁS CHICAS
                md:min-w-[300px] md:max-w-[300px]
                border border-gray-200 rounded-2xl 
                p-3 md:p-6 
                bg-white hover:shadow-xl transition
              "
            >
              <div className="flex items-center gap-2 mb-2 md:mb-4">
                <img 
                  src={review.avatar} 
                  className="w-7 h-7 md:w-10 md:h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-[11px] md:text-sm">{review.name}</p>
                  <p className="text-[9px] md:text-xs text-gray-400">{review.date}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-2">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={10} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-gray-700 text-[11px] md:text-sm leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}