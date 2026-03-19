import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Basivo AI Platform",
    category: "AI/ML Engineering",
    desc: "AI-powered building platform enabling rapid development of intelligent applications with configurable pipelines.",
    tags: ["React", "Node.js", "Gen AI", "Vercel"],
    colSpan: "md:col-span-8",
    github: "https://github.com/mohamedabubasith/Basivo",
    live: "https://basivo.vercel.app"
  },
  {
    title: "Knowledge Base Service",
    category: "Architecture",
    desc: "Context-aware rapid retrieval system for AI projects with a full-featured frontend and scalable backend.",
    tags: ["React", "Node.js", "Vector DB"],
    colSpan: "md:col-span-4",
    github: "https://github.com/mohamedabubasith/knowledgebase-service-frontend",
    live: null
  },
  {
    title: "Cortex AI",
    category: "Conversational AI",
    desc: "Conversational AI agent with configurable LLM settings, real-time streaming, and seamless integrations.",
    tags: ["React", "WebSockets", "LLM", "Gen AI"],
    colSpan: "md:col-span-5",
    github: "https://github.com/mohamedabubasith/cortex-ai",
    live: null
  },
  {
    title: "Auth Service Dashboard",
    category: "Full Stack",
    desc: "Admin dashboard for managing authentication services, user sessions, and access control at scale.",
    tags: ["React", "Node.js", "Auth", "TypeScript"],
    colSpan: "md:col-span-7",
    github: "https://github.com/mohamedabubasith/auth-service-dashboard",
    live: null
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 pl-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Selected Works
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-panel p-8 md:p-10 rounded-[2rem] flex flex-col justify-between group overflow-hidden relative ${proj.colSpan}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="relative z-10">
                <span className="inline-block px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-100/50 dark:bg-blue-500/10 rounded-full border border-blue-200/50 dark:border-blue-500/20">
                  {proj.category}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                  {proj.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md font-light leading-relaxed">
                  {proj.desc}
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-medium px-3 py-1.5 border border-gray-200 dark:border-slate-700 bg-white/50 dark:bg-black/20 backdrop-blur-md rounded-lg text-gray-700 dark:text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-white transition-colors border border-gray-200 dark:border-white/10 shadow-sm"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-900 hover:bg-black text-white dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 transition-colors shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
