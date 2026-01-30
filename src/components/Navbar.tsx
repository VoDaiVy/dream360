import React from 'react';
import { motion } from 'motion/react';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
    >
      {/* Logo - Left */}
      <div className="pointer-events-auto">
        <img 
          src="/LogoDream360.png" 
          alt="Dream360" 
          className="h-16 w-auto object-contain"
        />
      </div>
      
      {/* Menu - Center */}
      <div className="hidden md:flex items-center gap-8 px-8 py-3 bg-white/80 backdrop-blur-xl border border-white/50 rounded-full shadow-lg pointer-events-auto ring-1 ring-black/5">
        <a href="#" className="text-sm font-bold text-gray-600 hover:text-black transition-colors">Home</a>
        <a href="#" className="text-sm font-bold text-gray-600 hover:text-black transition-colors">Explore</a>
        <a href="#" className="text-sm font-bold text-orange-500 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
          Create
        </a>
      </div>

      {/* Login - Right */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <button className="flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm font-bold text-sm hover:bg-white transition-all">
          Login
          <div className="w-6 h-6 bg-orange-100 rounded-full border border-orange-200 flex items-center justify-center overflow-hidden">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
          </div>
        </button>
      </div>
    </motion.nav>
  );
};
