import React from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';

interface NavbarProps {
  onOpenAuth?: (state: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
    >
      {/* Logo - Left */}
      <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm pointer-events-auto">
        <div className="w-8 h-8 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
          </svg>
        </div>
        <span className="font-black tracking-tight text-gray-900">Dream360</span>
      </div>

      {/* Menu - Center */}
      <div className="hidden md:flex items-center gap-8 px-8 py-3 bg-white/80 backdrop-blur-xl border border-white/50 rounded-full shadow-lg pointer-events-auto ring-1 ring-black/5">
        <a href="#" className="text-sm font-bold text-gray-600 hover:text-black transition-colors">Home</a>
        <a href="#" className="text-sm font-bold text-gray-600 hover:text-black transition-colors">Explore</a>
        <a href="#" className="text-sm font-bold text-orange-500 flex items-center gap-1.5 cursor-pointer" onClick={(e) => { e.preventDefault(); onOpenAuth?.('register'); }}>
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
          Create
        </a>
      </div>

      {/* Login - Right */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <motion.button
          onClick={() => onOpenAuth?.('login')}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="group flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm font-bold text-sm hover:bg-white transition-all relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
          <span className="relative z-10">Login</span>
          <div className="relative z-10 w-7 h-7 bg-orange-100 rounded-full border border-orange-200 flex items-center justify-center overflow-hidden group-hover:bg-orange-500 transition-colors">
            <User className="w-4 h-4 text-orange-600 group-hover:text-white transition-colors" />
          </div>
        </motion.button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </motion.nav>
  );
};
