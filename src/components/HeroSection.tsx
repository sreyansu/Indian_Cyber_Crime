import { motion } from 'framer-motion';
import { Shield, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A2140] via-[#112A4A] to-[#0A2140]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4AA3DF] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8 inline-block"
        >
          <div className="relative">
            <Shield className="w-32 h-32 text-[#D4AF37] mx-auto" strokeWidth={1.5} />
            <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-4 border-[#D4AF37]/30 rounded-full"
              style={{ transform: 'scale(1.3)' }}
            ></motion.div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-wide"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          YOUR CYBER SAFETY ASSISTANT
        </motion.h1>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-2xl sm:text-3xl text-[#D4AF37] font-bold mb-4 tracking-wider">
            HELPLINE 1930
          </p>
          <p className="text-lg sm:text-xl text-[#A3B5C9] max-w-3xl mx-auto leading-relaxed">
            Report cyber frauds, scams, or online harassment securely with AI-powered guidance.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <button
            onClick={() => navigate('/chat')}
            className="group relative inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-[#4AA3DF] text-[#0A2140] font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/50"
          >
            <span>START CHAT</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-[#D4AF37] rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity -z-10"></div>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 flex items-center justify-center gap-8 text-[#A3B5C9] text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#4AA3DF] rounded-full animate-pulse"></div>
            <span>24x7 Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#4AA3DF] rounded-full animate-pulse"></div>
            <span>Secure & Confidential</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
