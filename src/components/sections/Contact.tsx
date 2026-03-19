import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="px-6 relative z-10 w-full mx-auto max-w-7xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-8 md:p-14 rounded-[2rem] overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="grid lg:grid-cols-2 gap-16 relative z-10">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white mb-6">
              Let's create something <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">extraordinary.</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-12 font-light max-w-md leading-relaxed">
              Whether you need to architect a scalable mobile experience or integrate an intelligent Generative AI pipeline.
            </p>
            
            <div className="space-y-8">
              <a href="mailto:abubasith86@gmail.com" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white text-lg">abubasith86@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+919585909514" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center text-purple-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white text-lg">+91 9585909514</p>
                </div>
              </a>
              
              <div className="flex items-center gap-5 group cursor-default">
                <div className="w-14 h-14 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Location</p>
                  <p className="font-medium text-gray-900 dark:text-white text-lg">Rajiv Gandhi Salai, Perungudi, Chennai</p>
                </div>
              </div>
            </div>
          </div>

          <form className="glass-panel p-8 rounded-3xl flex flex-col gap-5 border border-black/5 dark:border-white/10 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Send a Message</h3>
            
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              />
              <textarea 
                rows={4} 
                placeholder="Your Message..." 
                className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all resize-none"
              ></textarea>
            </div>
            
            <button type="button" className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-xl py-4 mt-2 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-[0.98]">
              Send Request <Send size={18} />
            </button>
          </form>

        </div>
      </motion.div>
    </section>
  );
};
