"use client";

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Code2 } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: "Advanced Authentication System",
    category: "WEB",
    description: "A comprehensive authentication system featuring JWT tokens, OAuth integration, multi-factor authentication, password recovery, and role-based access control with a modern React frontend.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "OAuth", "Bcrypt"],
    liveDemo: "https://authentication-system-delta-lovat.vercel.app/",
    sourceCode: "#",
    image: "/auth.png"
  },
  {
    title: "Quick Polls API",
    category: "API",
    description: "A poll and voting API enabling creation of polls, casting of votes, and real-time update of results with RESTful endpoints.",
    techStack: ["Node.js", "Express", "Socket.io", "MongoDB"],
    liveDemo: "#",
    sourceCode: "#",
    image: "/window.svg"
  },
  {
    title: "RealTimeChatHub",
    category: "WEB",
    description: "Real-time chat application supporting private and group messaging with instant message delivery and live user presence tracking.",
    techStack: ["React.js", "Node.js", "Express", "Socket.io", "MongoDB"],
    liveDemo: "#",
    sourceCode: "#",
    image: "/globe.svg"
  },
  {
    title: "Smart Water Logging Prevention System",
    category: "IOT",
    description: "IoT-based simulation project designed for prevention and management of water logging using virtual sensors and data-driven monitoring.",
    techStack: ["Node.js", "Python", "Flask", "ThingSpeak API", "HTML/CSS", "JavaScript"],
    liveDemo: "#",
    sourceCode: "#",
    image: "/file.svg"
  }
];

const categoryColors = {
  WEB: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  API: "bg-green-500/10 text-green-400 border-green-500/20",
  MOBILE: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  IOT: "bg-orange-500/10 text-orange-400 border-orange-500/20"
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-20 bg-black relative overflow-hidden min-h-screen flex flex-col justify-center px-24">
      {/* Enhanced Background decoration with glass morphism - matching Contact section */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/3 to-cyan-500/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 via-purple-500/8 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-purple-500/8 via-cyan-500/6 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-2xl" />
      </div>

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block bg-primary/10 rounded-2xl px-6 py-2 mb-6"
          >
            
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text">
            Projects 
          </h2>
          <br />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`group relative glass-effect rounded-xl overflow-hidden hover:bg-accent/5 transition-all duration-300 ${
                project.title === "Advanced Authentication System" ? "cursor-pointer" : ""
              }`}
              style={{ opacity: 1, transform: 'none' }}
              onClick={() => {
                if (project.title === "Advanced Authentication System") {
                  window.open("https://authentication-system-delta-lovat.vercel.app/", "_blank", "noopener,noreferrer");
                }
              }}
            >
              <div className={`relative overflow-hidden ${project.title === "Advanced Authentication System" ? "h-64" : "h-48"}`}>
                <div className={`absolute inset-0 ${project.title === "Advanced Authentication System" ? "bg-gradient-to-br from-blue-900/30 via-blue-800/20 to-blue-700/30 bg-opacity-80" : "bg-gradient-to-br from-primary/20 via-secondary/30 to-primary/10"} flex items-center justify-center`}>
                  {project.image && project.title === "Advanced Authentication System" && project.image === "/auth.png" && (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image 
                        src={project.image} 
                        alt={project.title}
                        width={300}
                        height={300}
                        className="object-contain opacity-90 transform scale-150 mt-4"
                        priority
                      />
                    </div>
                  )}
                  {project.image && !(project.title === "Advanced Authentication System" && project.image === "/auth.png") && (
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="text-6xl opacity-30 group-hover:opacity-50 transition-all duration-500"
                    >
                      <Image 
                        src={project.image} 
                        alt={project.title}
                        width={96}
                        height={96}
                        className="object-contain"
                      />
                    </motion.div>
                  )}
                  {!project.image && (
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="text-6xl opacity-30 group-hover:opacity-50 transition-all duration-500"
                    >
                      <Code2 />
                    </motion.div>
                  )}
                </div>
                <div className={`absolute inset-0 bg-gradient-to-t ${project.title === "Advanced Authentication System" ? "from-background/90 to-transparent" : "from-background/80 to-transparent"}`}></div>
                
                {/* Hover overlay with action buttons */}
                <div className="absolute inset-0 bg-accent/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-4">
                    {project.title === "Advanced Authentication System" && (
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-primary text-background rounded-full hover:scale-110 transition-transform duration-200 flex items-center gap-2"
                      >
                        <ExternalLink size={20} />
                        <span className="text-sm font-medium">Visit Project</span>
                      </motion.div>
                    )}
                    {project.liveDemo && project.liveDemo !== "#" && project.title !== "Advanced Authentication System" && (
                      <motion.a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-primary text-background rounded-full hover:scale-110 transition-transform duration-200"
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    )}
                    {project.sourceCode && project.sourceCode !== "#" && (
                      <motion.a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-foreground text-background rounded-full hover:scale-110 transition-transform duration-200"
                      >
                        <Github size={20} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Category badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${categoryColors[project.category as keyof typeof categoryColors]}`}>
                    {project.category.toUpperCase()}
                  </span>
                </div>

                {/* Project title */}
                <h4 className={`text-xl font-bold mb-2 ${
                  project.title === "Advanced Authentication System" 
                  ? "text-blue-400 group-hover:text-blue-300" 
                  : "text-foreground group-hover:text-primary"
                } transition-colors duration-300 flex items-center gap-2`}>
                  {project.title}
                  {project.title === "Advanced Authentication System" && (
                    <ExternalLink size={16} className="inline-block group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  )}
                </h4>

                {/* Project description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {project.liveDemo && project.liveDemo !== "#" && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 transition-colors duration-200"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.sourceCode && project.sourceCode !== "#" && (
                      <a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Call to action with improved styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <a
              href="https://github.com" // Replace with your GitHub profile
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-transparent via-primary/5 to-transparent border-2 border-primary/30 hover:border-primary text-primary px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-primary/10 transition-all duration-500 backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Github size={24} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>View More on GitHub</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-primary/70"
              >
                →
              </motion.div>
            </a>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-foreground/50 text-sm mt-4"
          >
            
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}