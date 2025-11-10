import { motion } from 'framer-motion';
import { Mail, DollarSign, MessageCircle, CreditCard, Phone, Lock } from 'lucide-react';

export default function AwarenessSection() {
  const crimes = [
    {
      icon: Mail,
      title: 'Phishing Attacks',
      description: 'Fraudulent emails or messages designed to steal sensitive information like passwords and credit card details.',
      examples: ['Fake bank emails', 'Lottery scams', 'Impersonation emails'],
      color: '#D4AF37',
    },
    {
      icon: DollarSign,
      title: 'Financial Fraud',
      description: 'Online scams involving unauthorized transactions, fake investment schemes, and UPI frauds.',
      examples: ['UPI scams', 'Investment frauds', 'Loan scams'],
      color: '#4AA3DF',
    },
    {
      icon: MessageCircle,
      title: 'Social Media Harassment',
      description: 'Cyberbullying, stalking, identity theft, and spreading of fake news or malicious content online.',
      examples: ['Cyberbullying', 'Account hacking', 'Fake profiles'],
      color: '#D4AF37',
    },
  ];

  const additionalCrimes = [
    { icon: CreditCard, title: 'Card Cloning' },
    { icon: Phone, title: 'Vishing/Smishing' },
    { icon: Lock, title: 'Ransomware' },
  ];

  return (
    <section id="awareness" className="py-20 bg-gradient-to-b from-[#112A4A] to-[#0A2140]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-wide uppercase">
            Types of <span className="text-[#D4AF37]">Cyber Crimes</span>
          </h2>
          <p className="text-[#A3B5C9] text-lg max-w-2xl mx-auto">
            Stay informed about common cyber threats to protect yourself and your loved ones
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {crimes.map((crime, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative group"
            >
              <div className="relative bg-[#0A2140] border-2 border-[#D4AF37]/30 rounded-xl p-6 h-full transition-all duration-300 group-hover:border-[#D4AF37] group-hover:shadow-2xl group-hover:shadow-[#D4AF37]/20">
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative">
                  <div className="mb-4 inline-block">
                    <div className="relative">
                      <crime.icon className="w-12 h-12 text-[#D4AF37]" strokeWidth={1.5} />
                      <div className="absolute inset-0 bg-[#D4AF37] blur-xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase">
                    {crime.title}
                  </h3>

                  <p className="text-[#A3B5C9] text-sm leading-relaxed mb-4">
                    {crime.description}
                  </p>

                  <div className="border-t border-[#A3B5C9]/20 pt-4 mt-4">
                    <p className="text-[#D4AF37] text-xs font-semibold mb-2 uppercase">Common Examples:</p>
                    <ul className="space-y-1">
                      {crime.examples.map((example, i) => (
                        <li key={i} className="text-[#A3B5C9] text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#4AA3DF] rounded-full"></div>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-[#0A2140] to-[#112A4A] border-2 border-[#D4AF37]/30 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center tracking-wide uppercase">
            Other Threats to Watch
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {additionalCrimes.map((crime, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="flex items-center gap-4 bg-[#0A2140]/50 p-4 rounded-lg border border-[#A3B5C9]/20"
              >
                <crime.icon className="w-8 h-8 text-[#4AA3DF]" />
                <span className="text-white font-semibold">{crime.title}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
