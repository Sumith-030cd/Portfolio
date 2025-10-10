"use client";

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { 
      name: 'GitHub', 
      href: 'https://github.com/Sumith-030cd', 
      icon: Github 
    },
    { 
      name: 'LinkedIn', 
      href: 'https://www.linkedin.com/in/sumith-v-suvarna/', 
      icon: Linkedin 
    },
    { 
      name: 'Email', 
      href: 'mailto:sumithsuvarna78@gmail.com', 
      icon: Mail 
    }
  ];

  const contactInfo = [
    { icon: Mail, text: 'sumithsuvarna78@gmail.com' },
    { icon: Phone, text: '+91 8050063933' },
    { icon: MapPin, text: 'Mangalore, Karnataka, India' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black border-t border-gray-800/50">
      {/* Enhanced Background with GitHub-inspired gradients */}
      <div className="absolute inset-0">
        {/* Primary gradient orb */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-br from-blue-500/10 via-purple-500/8 to-transparent rounded-full blur-3xl animate-pulse"></div>
        {/* Secondary gradient orb */}
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-emerald-500/8 via-blue-600/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        {/* Additional accent gradients */}
        <div className="absolute top-1/2 left-0 w-48 h-48 bg-gradient-to-r from-purple-600/5 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-0 w-64 h-64 bg-gradient-to-l from-cyan-500/6 to-transparent rounded-full blur-2xl"></div>
        {/* Subtle mesh gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-900/20 to-transparent opacity-60"></div>
      </div>

      <div className="px-24 relative z-10">
        <div className="py-16">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Social Links */}
            <div className="flex justify-center md:justify-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Enhanced Social Links */}
                <div className="flex gap-3 justify-center pt-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    const gradients = [
                      'from-blue-500 to-purple-600', // GitHub
                      'from-blue-600 to-blue-800', // LinkedIn  
                      'from-emerald-500 to-teal-600' // Email
                    ];
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1, type: "spring", stiffness: 100 }}
                        whileHover={{ 
                          scale: 1.15, 
                          y: -2,
                          boxShadow: "0 8px 25px -8px rgba(59, 130, 246, 0.6)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        viewport={{ once: true }}
                        className={`group relative w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[index]} p-[1px] shadow-lg hover:shadow-blue-500/25 transition-all duration-300`}
                        aria-label={social.name}
                      >
                        <div className="w-full h-full bg-black/80 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-black/60 transition-all duration-300">
                          <Icon size={20} className="text-white group-hover:text-blue-200 transition-colors duration-300" />
                        </div>
                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative mb-6">
                  <h4 className="text-xl font-bold text-white mb-1">Quick Links</h4>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                </div>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <motion.li 
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="group text-gray-400 hover:text-white transition-all duration-300 block py-2 text-left relative pl-0"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block font-medium">{link.name}</span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="relative mb-6">
                  <h4 className="text-xl font-bold text-white mb-1">Contact</h4>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                </div>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div 
                        key={index} 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-all duration-300"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-4 h-4 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                        </div>
                        <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors duration-300">{item.text}</span>
                      </motion.div>
                    );
                  })}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mt-6 p-3 rounded-lg bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20"
                  >
                    <div className="text-emerald-400 font-semibold text-sm flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse inline-block"></span>
                      Available for opportunities
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Section */}
        <div className="border-t border-gray-800/50 py-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-gray-400 text-sm"
            >
              <span>© {currentYear} Your Name. Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>and dedication</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="hidden sm:flex items-center gap-2 text-gray-500 text-sm">
                <span>Built with</span>
                <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 font-medium">Next.js</span>
                <span className="px-2 py-1 rounded-md bg-purple-500/10 text-purple-400 font-medium">TypeScript</span>
                <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 font-medium">Framer Motion</span>
              </div>
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:border-blue-400/50 transition-all duration-300 overflow-hidden"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5 text-white group-hover:text-blue-200 group-hover:-translate-y-1 transition-all duration-300 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Bottom gradient lines */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-40 translate-y-px"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500/20 via-emerald-500/30 to-purple-500/20 opacity-80 translate-y-0.5"></div>
      </div>
    </footer>
  );
}
