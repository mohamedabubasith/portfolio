import { motion } from 'framer-motion';
import { Smartphone, BrainCircuit, Cpu, Code2 } from 'lucide-react';

export const About = () => {
  const features = [
    {
      icon: <Smartphone className="w-6 h-6 text-blue-500" />,
      title: "Mobile Architecture",
      desc: "Scalable Android & React Native apps"
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-purple-500" />,
      title: "Generative AI",
      desc: "Enterprise AI & Doc Verification"
    },
    {
      icon: <Cpu className="w-6 h-6 text-emerald-500" />,
      title: "Conversational Agents",
      desc: "Intelligent Voice & Text Integration"
    },
    {
      icon: <Code2 className="w-6 h-6 text-orange-500" />,
      title: "Cross-Platform SDKs",
      desc: "Native bridging and wrapper SDKs"
    }
  ];

  return (
    <section id="about" className="px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-6">
          
          {/* Main About Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 glass-panel p-10 md:p-14 rounded-[2rem] flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Bridging the gap between <span className="text-blue-500">mobile architectures</span> and intelligent <span className="text-purple-500">Generative AI</span> systems.
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-2xl font-light">
              I'm a Results-driven Software Engineer and MBA graduate. Since January 2025, I've been actively leading and contributing to cutting-edge Generative AI and Conversational AI projects, consistently delivering scalable production-ready solutions for enterprise clients.
            </p>
          </motion.div>

          {/* Feature Bento Boxes */}
          <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-[1.5rem] flex items-start gap-4 hover:-translate-y-1 transition-transform cursor-default"
              >
                <div className="p-3 bg-white/50 dark:bg-white/5 rounded-2xl shadow-sm border border-black/5 dark:border-white/5">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{feature.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
