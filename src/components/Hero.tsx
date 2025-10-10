"use client";

import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      
      {/* Diagonal glass effect - low intensity */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-1/3 h-full bg-gradient-to-br from-blue-500/5 to-transparent rotate-12 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-1/3 h-full bg-gradient-to-tl from-purple-500/5 to-transparent -rotate-12 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-1/4 h-1/2 bg-gradient-to-r from-cyan-500/3 to-transparent rotate-45 blur-2xl" />
      </div>
      
      {/* Full-Stack Developer Badge - Top */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute top-40 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 bg-primary/10 rounded-full border border-primary/20 text-xs sm:text-sm text-primary mb-6 sm:mb-8 backdrop-blur-sm" style={{ opacity: 1, transform: 'none' }}>
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          <span className="hidden sm:inline font-medium tracking-wide">Computer Science Engineer & Full-Stack Developer</span>
          <span className="sm:hidden font-medium tracking-wide">CS Engineer & Full-Stack Dev</span>
        </div>
      </motion.div>
      
      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-12 text-center"
        >

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-foreground"
          >
           
            <span className="text-primary">SUMITH V SUVARNA</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-foreground/70"
          >
            Building modern and scalable web applications.
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex justify-center items-center mt-16"
          >
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="relative px-12 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white rounded-lg font-medium shadow-2xl overflow-hidden backdrop-blur-sm border border-white/10"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #1e40af 100%)',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
                  height: '56px'
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View My Work
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5M6 12h12" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.button>

              <motion.a
                href="/SUMITH%20SUVARNA%20RESUME.pdf"
                download="SUMITH SUVARNA RESUME.pdf"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="relative px-12 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white rounded-lg font-medium shadow-2xl overflow-hidden backdrop-blur-sm border border-white/10"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #1e40af 100%)',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
                  height: '56px'
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Download Resume
                </span>
                <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
