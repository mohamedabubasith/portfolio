import { ThemeProvider } from './components/common/ThemeToggle';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Cursor } from './components/common/Cursor';
import { Loader } from './components/common/Loader';
import { motion } from 'framer-motion';

const BackgroundOrbs = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <motion.div 
      animate={{ 
        x: [0, 100, 0],
        y: [0, -100, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-500/20 dark:bg-blue-600/10 blur-[120px]" 
    />
    <motion.div 
      animate={{ 
        x: [0, -150, 0],
        y: [0, 150, 0],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/20 dark:bg-purple-600/10 blur-[150px]" 
    />
    <motion.div 
      animate={{ 
        x: [0, 50, 0],
        y: [0, 50, 0],
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute top-[40%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-emerald-500/10 dark:bg-emerald-600/5 blur-[100px]" 
    />
  </div>
);

const AppContent = () => {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen transition-colors duration-500">
      <Loader />
      <Cursor />
      <BackgroundOrbs />
      
      <div className="relative z-10 selection:bg-blue-500/30">
        <Navbar />
        <main className="flex flex-col gap-24 md:gap-32 pb-32">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
