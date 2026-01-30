import React from 'react';
import { Mail, Github, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
          </div>
          <span className="font-black tracking-tight text-gray-900">Dream360</span>
        </div>

        <div className="flex gap-12 text-sm text-gray-500 font-medium">
          <a href="#" className="hover:text-black">About Us</a>
          <a href="#" className="hover:text-black">Contact</a>
          <a href="#" className="hover:text-black">Privacy Policy</a>
          <a href="#" className="hover:text-black">Terms</a>
        </div>

        <div className="flex gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Twitter className="w-5 h-5 text-gray-400" /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Mail className="w-5 h-5 text-gray-400" /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Github className="w-5 h-5 text-gray-400" /></button>
        </div>
      </div>
      <div className="text-center mt-12 text-xs text-gray-400">
        © 2026 Dream360. All rights reserved.
      </div>
    </footer>
  );
};
