import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      
      {/* Background */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 opacity-40"
      >
        <img
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2070"
          alt="Academia de conductores"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.01em] leading-none">
          
          <span className="shine-white">
            ACADEMIA
          </span>

          <br />

          <span className="shine-yellow italic">
            DE CONDUCTORES
          </span>

        </h1>

        <p className="mt-6 max-w-xl mx-auto text-sm md:text-base text-white/70 leading-relaxed">
  Academia de conductores con más de 13 años formando alumnos. 
  Clases de manejo, práctica y preparación para tu licencia.
</p>

        {/* Stats */}
        <div className="mt-12 flex items-center justify-center gap-10">
          
          <div className="text-center">
            <p className="shine-white text-3xl md:text-4xl font-black">
              +13
            </p>
            <p className="text-xs tracking-widest text-white/50 uppercase mt-1">
              años formando conductores
            </p>
          </div>

          <div className="w-px h-10 bg-white/20" />

          <div className="text-center">
            <p className="shine-yellow text-3xl md:text-4xl font-black">
              +151.800
            </p>
            <p className="text-xs tracking-widest text-white/50 uppercase mt-1">
              conductores GO
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#planes"
            className="px-10 py-4 border border-white/30 text-white rounded-full text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
          >
            EMPEZAR
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="https://wa.me/541162229854"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 rounded-full text-sm tracking-widest bg-primary text-black font-semibold shadow-[0_0_25px_rgba(255,208,0,0.35)] hover:shadow-[0_0_45px_rgba(255,208,0,0.6)] transition-all"
          >
            WHATSAPP
          </motion.a>

        </div>

      </div>

      {/* CSS */}
      <style>
        {`
          .shine-white,
          .shine-yellow {
            display: inline-block;
            padding: 0 0.14em; /* 🔥 aire suficiente para evitar corte */
            text-rendering: geometricPrecision;
          }

          .shine-white {
            color: white;
            background: linear-gradient(
              120deg,
              #ffffff 0%,
              #ffffff 40%,
              rgba(255,255,255,0.3) 50%,
              #ffffff 60%,
              #ffffff 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shineMove 6s ease-in-out infinite;
          }

          .shine-yellow {
            color: #FFD000;
            background: linear-gradient(
              120deg,
              #FFD000 0%,
              #FFD000 40%,
              rgba(255,255,255,0.6) 50%,
              #FFD000 60%,
              #FFD000 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shineMove 6s ease-in-out infinite;
          }

          @keyframes shineMove {
            0% {
              background-position: -200% center;
            }
            100% {
              background-position: 200% center;
            }
          }
        `}
      </style>

    </section>
  );
}