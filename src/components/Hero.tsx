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
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="relative px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-md font-medium overflow-hidden shadow-lg group"
                style={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                  boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.2), 0 4px 6px -4px rgba(37, 99, 235, 0.2)'
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                  View My Work
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5M6 12h12" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>

              <motion.a
                href="/SUMITH%20SUVARNA%20RESUME.pdf"
                download="SUMITH SUVARNA RESUME.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative px-8 py-3 border border-blue-500/30 text-blue-500 rounded-md font-medium overflow-hidden shadow-md group backdrop-blur-sm"
                style={{
                  background: 'rgba(30, 41, 59, 0.7)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)'
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                  Download Resume
                  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
