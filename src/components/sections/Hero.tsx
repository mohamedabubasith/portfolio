import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import Typewriter from 'typewriter-effect';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 md:pt-48 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel px-6 py-2 rounded-full flex items-center gap-3 mb-10"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold tracking-wide text-gray-800 dark:text-gray-200">
              AVAILABLE FOR NEW OPPORTUNITIES
            </span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-white/40 mb-6 drop-shadow-sm"
          >
            Mohamed <br className="hidden md:block" /> Abu Basith
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-3xl font-medium text-gray-600 dark:text-gray-400 mb-10 h-10"
          >
            <Typewriter
              options={{
                strings: [
                  'Software Engineer.',
                  'Generative AI Architect.',
                  'Conversational AI Builder.',
                  'Mobile Experiences Creator.'
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap justify-center gap-6"
          >
            <a href="#projects" className="group glass-button px-8 py-4 rounded-full flex items-center gap-3 text-gray-900 dark:text-white font-semibold hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300">
              Explore Work 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="glass-panel px-6 py-4 rounded-full flex items-center gap-3">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">Perungudi, Chennai</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
