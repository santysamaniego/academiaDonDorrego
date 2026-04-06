import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/541162229854?text=Hola!%20Quiero%20información%20sobre%20los%20planes%20de%20manejo"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle size={32} className="fill-white" />
      <span className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gray-100">
        ¿Hablamos por WhatsApp?
      </span>
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20 -z-10" />
    </motion.a>
  );
}
