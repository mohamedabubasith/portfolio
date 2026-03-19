import { motion } from 'framer-motion';

export const Skills = () => {
  const categories = [
    {
      title: "Mobile Architecture",
      skills: [
        { name: "Android Development", progress: 95 },
        { name: "Flutter", progress: 90 },
        { name: "React Native", progress: 85 }
      ]
    },
    {
      title: "AI & Data Pipelines",
      skills: [
        { name: "Generative AI / LLM", progress: 92 },
        { name: "Conversational Agents", progress: 95 },
        { name: "Kubeflow & Vector DBs", progress: 85 }
      ]
    },
    {
      title: "Backend & Tooling",
      skills: [
        { name: "Node.js & JS/TS", progress: 88 },
        { name: "MCP Protocol", progress: 85 },
        { name: "Firebase", progress: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 pl-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Technical Arsenal
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-[2rem]"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-8">
                {cat.title}
              </h3>
              
              <div className="space-y-6">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{skill.name}</span>
                      <span className="text-xs font-bold text-blue-500">{skill.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (sIdx * 0.1), ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};
