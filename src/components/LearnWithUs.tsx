import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, User, Car, GraduationCap, ClipboardList } from 'lucide-react';

export default function LearnWithUs() {
  const [formData, setFormData] = useState({
    name: '',
    plan: 'Principiante',
    experience: 'Ninguna',
    service: 'Curso Completo'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola! Mi nombre es ${formData.name}. Estoy interesado en el Plan ${formData.plan}. Mi experiencia es ${formData.experience} y busco ${formData.service}.`;
    window.open(`https://wa.me/541162229854?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="aprende" className="py-32 bg-black text-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
          >
            <span className="text-primary font-black uppercase tracking-[0.5em] text-sm mb-6 block">INSCRIPCIONES ABIERTAS</span>
            <h2 className="text-6xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter">
              TU LICENCIA <br />
              <span className="text-primary italic">EMPIEZA ACÁ.</span>
            </h2>
            <p className="text-gray-400 text-xl mb-12 font-bold leading-relaxed max-w-md">
              Completá tus datos y un asesor GO te contactará en minutos para coordinar tu primera clase.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: <User className="text-primary" />, text: "Atención personalizada" },
                { icon: <Car className="text-primary" />, text: "Vehículos modernos con doble comando" },
                { icon: <GraduationCap className="text-primary" />, text: "Instructores certificados" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    {item.icon}
                  </div>
                  <span className="text-lg font-black tracking-tight">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="bg-white rounded-[3rem] p-12 text-black shadow-[0_50px_100px_-20px_rgba(255,208,0,0.2)]"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <User size={14} /> Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Juan Pérez"
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 font-bold focus:border-primary focus:outline-none transition-all"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <ClipboardList size={14} /> Plan de Interés
                  </label>
                  <select
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 font-bold focus:border-primary focus:outline-none transition-all appearance-none"
                    onChange={(e) => setFormData({...formData, plan: e.target.value})}
                  >
                    <option>Principiante</option>
                    <option>Intermedio</option>
                    <option>Full Pack</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Car size={14} /> Experiencia
                  </label>
                  <select
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 font-bold focus:border-primary focus:outline-none transition-all appearance-none"
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  >
                    <option>Ninguna</option>
                    <option>Básica</option>
                    <option>Ya sé manejar</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <GraduationCap size={14} /> Servicio Deseado
                </label>
                <select
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 font-bold focus:border-primary focus:outline-none transition-all appearance-none"
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option>Curso Completo</option>
                  <option>Clases Sueltas</option>
                  <option>Alquiler para Examen</option>
                </select>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary text-black py-6 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 flex items-center justify-center gap-4 hover:bg-yellow-400 transition-all"
              >
                ENVIAR A WHATSAPP
                <Send size={24} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
