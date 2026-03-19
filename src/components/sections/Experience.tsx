import { motion } from 'framer-motion';

export const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer",
      company: "Grootan Technologies Pvt Ltd",
      duration: "Jan 2022 – Present",
      description: [
        "Leading a Conversational AI project featuring a Voice + Text agent with Knowledge Base integration, External MCP connections, and Database connectivity.",
        "Architecting an enterprise-level Knowledge Base platform leveraging Kubeflow for scalable AI pipeline management.",
        "Transitioned to AI/Gen AI engineering (Jan 2025); built a POC for Document Verification using Generative AI.",
        "Designed, developed, and maintained Android and Flutter applications across multiple client projects."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "Grootan Technologies Pvt Ltd",
      duration: "Jul 2021 – Dec 2021",
      description: [
        "Designed and developed applications for mobile phones and tablets.",
        "Worked with backend APIs and database response servers to integrate server-side logic.",
        "Built applications with Firebase Authentication and Firebase Real-time Database."
      ]
    }
  ];

  return (
    <section id="experience" className="px-6 relative z-10 w-full mx-auto max-w-7xl">
       <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-8 md:p-14 rounded-[2rem] w-full"
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-12">
          Professional Journey
        </h2>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-white/10 before:to-transparent">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Timeline marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#0a0a0a] bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-2">
                  <h3 className="font-bold text-gray-900 dark:text-white text-xl">{exp.role}</h3>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full whitespace-nowrap">{exp.duration}</span>
                </div>
                <h4 className="font-semibold text-gray-600 dark:text-gray-300 mb-6">{exp.company}</h4>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </motion.div>
    </section>
  );
};
