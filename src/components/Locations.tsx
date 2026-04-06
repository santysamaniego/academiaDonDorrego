import { motion } from "motion/react";
import { MapPin, Navigation, ArrowUpRight } from "lucide-react";

const sedes = [
  {
    name: "González Catán",
    address: "KM 30 Dorrego - Av. Rosas 14500",
    desc: "Nuestra sede central con pista propia de prácticas.",
    mapImg:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "Laferrere",
    address: "Av. Luro 5800",
    desc: "Ubicación estratégica para clases en tránsito real.",
    mapImg:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=2070&q=80",
  },
];

export default function Locations() {
  return (
    <section
      id="sedes"
      className="py-32 bg-[#f6f7fb] px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-primary font-black uppercase tracking-[0.5em] text-sm mb-6 block"
          >
            UBICACIONES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-gray-900"
          >
            NUESTRAS <span className="text-primary italic">SEDES</span>
          </motion.h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {sedes.map((sede, index) => (
            <motion.div
              key={sede.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="relative group h-[520px] rounded-[2.5rem] overflow-hidden shadow-xl bg-white"
            >
              {/* MAP IMAGE */}
              <img
                src={sede.mapImg}
                alt={sede.name}
                className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-1000"
              />

              {/* LIGHT OVERLAY (no negro) */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent" />

              {/* PIN */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <MapPin size={42} className="text-primary drop-shadow-xl" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
                </div>
              </div>

              {/* INFO CARD */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="backdrop-blur-xl bg-white/70 border border-white/40 rounded-3xl p-6 flex items-end justify-between gap-6 shadow-lg">

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-primary p-2 rounded-xl">
                        <MapPin size={18} className="text-black" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-gray-900">
                        {sede.name}
                      </h3>
                    </div>

                    <p className="text-gray-700 text-sm font-semibold">
                      {sede.address}
                    </p>

                    <p className="text-gray-500 text-xs mt-2 leading-relaxed max-w-md">
                      {sede.desc}
                    </p>
                  </div>

                  {/* BUTTON */}
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    href={`https://www.google.com/maps/search/${encodeURIComponent(
                      sede.address
                    )}`}
                    target="_blank"
                    className="bg-primary text-black p-5 rounded-2xl shadow-md flex items-center justify-center"
                  >
                    <Navigation size={24} />
                  </motion.a>
                </div>
              </div>

              {/* BADGE */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md border border-gray-200 px-4 py-2 rounded-full shadow-sm">
                  <span className="text-xs font-bold tracking-widest text-gray-700">
                    ABRIR MAPA
                  </span>
                  <ArrowUpRight size={14} className="text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}