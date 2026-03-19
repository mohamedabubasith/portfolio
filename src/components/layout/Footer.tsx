import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 py-12 border-t border-gray-100 dark:border-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter text-blue-600 dark:text-blue-400 mb-6">
          MAB<span className="text-gray-900 dark:text-white">.</span>
        </a>
        
        <div className="flex gap-6 mb-8">
          <a href="#" className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="#" className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:abubasith86@gmail.com" className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
          <a href="#" className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
            <Twitter className="w-6 h-6" />
          </a>
        </div>
        
        <p className="text-center text-gray-500 dark:text-gray-500 text-sm font-medium">
          © {new Date().getFullYear()} Mohamed Abu Basith. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
