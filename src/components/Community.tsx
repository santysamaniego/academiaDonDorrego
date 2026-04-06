import { motion } from 'motion/react';
import { Instagram, Play, Heart, MessageCircle } from 'lucide-react';

const reels = [
  { id: 1, url: 'https://www.instagram.com/p/DS8gOGsAWTM/', cover: '/video1.png' },
  { id: 2, url: 'https://www.instagram.com/p/DWJcXWngf5q/', cover: '/video2.png' },
  { id: 3, url: 'https://www.instagram.com/p/DToTSlnASwQ/', cover: '/video3.png' },
  { id: 4, url: 'https://www.instagram.com/p/DSvtrxegQ7s/', cover: '/video4.png' }
];

export default function Community() {
  return (
    <section id="comunidad" className="py-32 bg-gray-50 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
          >
            <span className="text-primary font-black uppercase tracking-[0.5em] text-sm mb-6 block">
              SOCIAL PROOF
            </span>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              NUESTRA <br />
              <span className="text-primary italic">COMUNIDAD.</span>
            </h2>
          </motion.div>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://instagram.com/autoescueladondorrego"
            target="_blank"
            className="flex items-center gap-4 bg-black text-white px-10 py-6 rounded-[2rem] font-black text-lg shadow-2xl hover:bg-primary hover:text-black transition-all"
          >
            <Instagram size={24} />
            @autoescueladondorrego
          </motion.a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {reels.map((reel, index) => (
            <motion.a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.15, type: "spring" }}
              className="group relative aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer block"
            >
              {/* PORTADA REAL */}
              <img
                src={reel.cover}
                alt={`Reel ${reel.id}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/20 backdrop-blur-xl p-6 rounded-full border border-white/30 transform scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Play size={40} className="text-white fill-white" />
                </div>
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-white font-black">
                    <Heart size={20} className="fill-primary text-primary" />
                    <span>1.2k</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-black">
                    <MessageCircle size={20} className="fill-white" />
                    <span>84</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}