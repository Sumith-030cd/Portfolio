"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, Github, Mail, Linkedin } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { 
    name: 'GitHub', 
    href: 'https://github.com/Sumith-030cd',
    icon: Github 
  },
  { 
    name: 'Email', 
    href: 'mailto:sumithsuvarna78@gmail.com',
    icon: Mail 
  },
  { 
    name: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/sumith-v-suvarna/',
    icon: Linkedin 
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-16 w-full relative">
          {/* Logo - Left */}
          <div className="flex-shrink-0">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="#home"
              onClick={() => scrollToSection('#home')}
              className="text-xl font-bold text-primary cursor-pointer"
            >
              SUMITH
            </motion.a>
          </div>

          {/* Navigation - Absolute Center */}
          <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex">
            <div className="flex items-center gap-12">
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#home"
                onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                Home
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#about"
                onClick={(e) => { e.preventDefault(); scrollToSection('#about'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                About
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#achievements"
                onClick={(e) => { e.preventDefault(); scrollToSection('#achievements'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                Achievements
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#skills"
                onClick={(e) => { e.preventDefault(); scrollToSection('#skills'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                Skills
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#projects"
                onClick={(e) => { e.preventDefault(); scrollToSection('#projects'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                Projects
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
                className="text-foreground/70 hover:text-blue-500 transition-colors duration-200 px-3 py-2 text-sm font-medium"
                style={{ opacity: 1, transform: 'none' }}
              >
                Contact
              </motion.a>
            </div>
          </div>

          {/* Social Icons - Right End */}
          <div className="hidden md:flex items-center gap-5 flex-shrink-0">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-blue-500 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-500/10"
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left text-foreground/80 hover:text-primary transition-colors font-medium py-2"
              >
                {item.name}
              </motion.button>
            ))}
            
            {/* Mobile Social Links */}
            <div className="flex space-x-4 pt-4 border-t border-border/50">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-primary transition-colors p-2 rounded-lg hover:bg-primary/10"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}
