import { Shield, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A2140] border-t border-[#D4AF37]/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#D4AF37]" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm tracking-wider">INDIAN CYBER POLICE</span>
              <span className="text-[#A3B5C9] text-xs">Anti Cyber Crime Unit</span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[#A3B5C9] text-sm">
              © 2025 Cyber Crime Helpline (1930). All Rights Reserved.
            </p>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#4AA3DF] transition-colors text-sm mt-2"
            >
              Visit Official Portal
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white font-bold text-2xl tracking-wider">1930</p>
            <p className="text-[#A3B5C9] text-xs">24x7 Helpline</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
