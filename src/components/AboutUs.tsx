"use client";

import { motion } from "motion/react";
import { Users, Award, History, Instagram } from "lucide-react";

export default function AboutUs() {
  return (
    <section
      id="nosotros"
      className="relative py-40 bg-white overflow-hidden"
    >
      {/* BACKGROUND SOFT */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-primary/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-black/5 blur-[160px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="lg:col-span-7 relative"
        >
          <motion.img
            src="nosotros.png"
            className="w-full h-[680px] object-cover rounded-[3.5rem]"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 7 }}
          />

          <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        </motion.div>

        {/* TEXT (NO BOXES, PURE TYPOGRAPHY) */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5"
        >
          <span className="text-primary font-black tracking-[0.5em] text-xs">
            NUESTRA ESENCIA
          </span>

          <h2 className="text-6xl font-black leading-[0.95] mt-6">
            Más de una década <br />
            <span className="text-primary italic">formando líderes</span>
          </h2>

          <p className="mt-10 text-xl text-gray-600 leading-relaxed font-medium">
            Don Dorrego no es solo una escuela de manejo. Es un proceso de
            transformación real donde cada alumno deja el miedo atrás y
            construye confianza al volante.
          </p>

          {/* TYPOGRAPHIC TIPS (COMPACT + EDITORIAL) */}
<div className="mt-12 space-y-3">

  <div className="flex items-center gap-3 leading-none">
    <Users className="text-primary w-4 h-4" />
    <span className="text-base font-medium">
      +151k
    </span>
    <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">
      conductores formados
    </span>
  </div>

  <div className="flex items-center gap-3 leading-none">
    <Award className="text-primary w-4 h-4" />
    <span className="text-base font-medium">
      Nº1
    </span>
    <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">
      en opiniones
    </span>
  </div>

  <div className="flex items-center gap-3 leading-none">
    <History className="text-primary w-4 h-4" />
    <span className="text-base font-medium">
      13 años
    </span>
    <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">
      trayectoria
    </span>
  </div>

  <div className="flex items-center gap-3 leading-none">
    <Instagram className="text-primary w-4 h-4" />
    <span className="text-base font-medium">
      +22k
    </span>
    <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">
      comunidad
    </span>
  </div>

</div>
        </motion.div>

      </div>
    </section>
  );
}