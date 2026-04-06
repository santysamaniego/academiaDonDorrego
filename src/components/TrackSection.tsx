import { motion } from 'motion/react';
import { Play, ShieldCheck, Map, Target } from 'lucide-react';

export default function TrackSection() {
  return (
    <section id="pista" className="py-24 bg-black text-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Pista de Práctica</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-8 leading-tight">
              Entrená en la <span className="text-primary italic">Pista de La Matanza</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Contamos con acceso exclusivo a la pista de La Tablada, diseñada para replicar exactamente el entorno del examen real. 
              Practicá maniobras, estacionamiento y señales en un ambiente seguro y controlado.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <ShieldCheck className="text-primary" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Entorno Seguro</h4>
                  <p className="text-sm text-gray-500">Sin tráfico real para tu tranquilidad.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <Target className="text-primary" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Simulacro de Examen</h4>
                  <p className="text-sm text-gray-500">Mismas dimensiones y obstáculos que el oficial.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <Map className="text-primary" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Ubicación Estratégica</h4>
                  <p className="text-sm text-gray-500">Pista de La Tablada, de fácil acceso.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Video Instagram */}
{/* Video Instagram */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="relative group flex justify-center"
>
  {/* Glow effect */}
  <div className="absolute -inset-4 bg-primary/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

  {/* Container principal */}
  <div className="relative rounded-[2.5rem] overflow-hidden aspect-[9/16] w-full max-w-[420px] max-h-[700px] shadow-2xl border border-white/10 bg-black">

    {/* PORTADA */}
    <img
      src="/pista.png"
      alt="Pista de manejo portada"
      className="absolute inset-0 w-full h-full object-cover z-10 group-hover:opacity-0 transition-opacity duration-500"
    />

    {/* INSTAGRAM EMBED */}
    <iframe
      src="https://www.instagram.com/p/DHPaGK7PpgK/embed"
      className="absolute inset-0 w-full h-full z-0"
      allow="encrypted-media"
      frameBorder={0}
      scrolling="no"
    />

    {/* OVERLAY BOTÓN PLAY */}
    <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-20 group-hover:opacity-0 transition-opacity duration-500">
      <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-2xl">
        <Play className="text-black fill-black ml-1" size={32} />
      </div>
    </div>

    {/* TEXTO INFERIOR */}
    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 z-30">
      <p className="text-sm font-bold text-center">
        Ver video de la pista en La Tablada
      </p>
    </div>

  </div>
</motion.div>
        </div>
      </div>
    </section>
  );
}
