import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FloatingButtons() {
  const navigate = useNavigate();
  const location = useLocation();

  const showReportButton = location.pathname !== '/chat';

  return (
    <>
      {showReportButton && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/chat')}
          className="fixed bottom-6 right-6 z-40 group"
        >
          <div className="relative">
            <div className="bg-[#D4AF37] hover:bg-[#4AA3DF] text-[#0A2140] p-4 rounded-full shadow-2xl transition-colors duration-300">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity -z-10"></div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#4AA3DF] rounded-full animate-ping"></div>
          </div>
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0A2140] text-white px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            Report Now
          </span>
        </motion.button>
      )}

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        className={`fixed ${showReportButton ? 'bottom-24' : 'bottom-6'} right-6 z-40 group cursor-pointer`}
      >
        <div className="relative">
          <div className="bg-[#25D366] p-4 rounded-full shadow-2xl">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div className="absolute inset-0 bg-[#25D366] rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity -z-10"></div>
        </div>
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0A2140] text-white px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          Call 1930
        </span>
      </motion.div>
    </>
  );
}
