import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle, Share2 } from 'lucide-react';

const instagramPosts = [
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=500',
  'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&q=80&w=500',
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=500',
  'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?auto=format&fit=crop&q=80&w=500',
];

export default function SocialProof() {
  return (
    <section id="social" className="py-24 bg-gray-50 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Comunidad GO</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6 leading-tight">
              Seguinos en <span className="text-primary italic">Instagram</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-xl leading-relaxed">
              Sumate a nuestra comunidad de más de <span className="font-bold text-black">+22,000 seguidores</span>. 
              Compartimos tips diarios, historias de éxito y novedades de la academia.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <a
              href="https://instagram.com/autoescueladondorrego"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-gray-800 transition-all shadow-xl"
            >
              <Instagram size={24} className="text-primary" />
              @autoescueladondorrego
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square rounded-3xl overflow-hidden shadow-xl cursor-pointer"
            >
              <img
                src={post}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white">
                <div className="flex items-center gap-1">
                  <Heart size={20} className="fill-white" />
                  <span className="font-bold text-sm">1.2k</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle size={20} className="fill-white" />
                  <span className="font-bold text-sm">45</span>
                </div>
                <div className="flex items-center gap-1">
                  <Share2 size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
