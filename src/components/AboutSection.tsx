import { motion } from 'framer-motion';
import { Shield, Search, AlertTriangle, Eye } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: Eye,
      title: 'Awareness',
      description: 'Educating citizens about cyber threats and prevention',
    },
    {
      icon: Search,
      title: 'Investigation',
      description: 'Expert analysis and tracking of cybercrime activities',
    },
    {
      icon: Shield,
      title: 'Protection',
      description: 'Safeguarding digital infrastructure and personal data',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A2140] to-[#112A4A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-wide uppercase">
              About Cyber Crime Helpline{' '}
              <span className="text-[#D4AF37]">1930</span>
            </h2>
            <p className="text-[#A3B5C9] text-lg leading-relaxed mb-6">
              The Cyber Crime Helpline <span className="text-[#D4AF37] font-bold">1930</span> is a
              dedicated service by the <span className="text-white font-semibold">Indian Cyber Police</span>{' '}
              to combat digital crimes across the nation. Our mission is to provide immediate assistance,
              guidance, and support to victims of cybercrime.
            </p>
            <p className="text-[#A3B5C9] text-lg leading-relaxed mb-8">
              We work round-the-clock to investigate online frauds, financial scams, identity theft,
              social media harassment, and other cyber threats. Your safety in the digital world is our
              priority.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-[#D4AF37] p-2 rounded-lg">
                    <feature.icon className="w-6 h-6 text-[#0A2140]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-[#A3B5C9] text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-[#0A2140] to-[#1a3a5a] p-8 rounded-2xl border-2 border-[#D4AF37]/30 shadow-2xl">
              <div className="absolute inset-0 bg-[#D4AF37] opacity-5 rounded-2xl blur-xl"></div>
              <div className="relative">
                <Shield className="w-full h-64 text-[#D4AF37] opacity-20" strokeWidth={0.5} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <AlertTriangle className="w-24 h-24 text-[#D4AF37] mx-auto mb-4 animate-pulse" />
                    <p className="text-white text-2xl font-bold tracking-wider">STAY VIGILANT</p>
                    <p className="text-[#A3B5C9] mt-2">Report suspicious activities immediately</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#D4AF37] rounded-full blur-2xl opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#4AA3DF] rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
