"use client";

import { motion } from 'framer-motion';
import { Trophy, Award } from 'lucide-react';

const journeyItems = [
  {
    year: "2024",
    title: "Practical Task Completion – JPMorgan Chase & Co.",
    description: "Successfully completed hands-on practical tasks, including interfacing with a stock price data feed to process market data, using JPMorgan Chase & Co. tooling to deliver industry‑aligned solutions, and visualizing insights for traders in an accessible format.",
    icon: Award,
    category: "achievement"
  },
  {
    year: "2025",
    title: "Certificate of Appreciation – Hunter's Quest (2nd Place)",
    description: "Awarded a Certificate of Appreciation for securing 2nd place in Hunter's Quest at the National Level Intercollegiate Fest – YENIXA 2.0, Yenepoya Institute of Arts, Science, Commerce & Management (8–9 April 2025).",
    icon: Trophy,
    category: "achievement"
  }
];

const categoryStyles = {
  education: "bg-blue-500/10 text-blue-400",
  achievement: "bg-yellow-500/10 text-yellow-400",
  certification: "bg-green-500/10 text-green-400"
};

export default function Journey() {
  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-black via-gray-950/50 to-black relative overflow-hidden min-h-screen flex items-center px-24">
      {/* Enhanced Background decoration with glass morphism */}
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
            className="inline-block bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl px-6 py-2 mb-6 border border-white/10"
          >
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-medium">Journey & Milestones</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            Achievements
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
          />
        </motion.div>

        <div className="relative">
          {/* Enhanced Timeline structure with 12-column grid */}
          <div className="grid grid-cols-12 gap-6 items-start relative">
            
            {/* Continuous vertical connecting line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-400 via-purple-500 to-sky-400 rounded-full z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-blue-500/50 blur-sm rounded-full" />
            </div>
            
            {journeyItems.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div key={item.title} className="contents">
                  {/* Left Column */}
                  <div className={`col-span-5 ${isLeft ? 'flex justify-end' : ''}`}>
                    {isLeft && (
                      <motion.article
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="max-w-[420px] w-full bg-black/50 backdrop-blur-sm p-6 rounded-xl border border-white/8 shadow-lg hover:bg-black/70 transition-all duration-300"
                      >
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className="inline-block px-3 py-1 bg-blue-900/60 rounded-full text-xs font-semibold text-blue-300"
                        >
                          {item.year}
                        </motion.span>
                        <h3 className="text-xl font-bold mt-3 text-white leading-tight line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-gray-200 line-clamp-4">
                          {item.description}
                        </p>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`mt-4 inline-flex p-2 rounded-lg ${categoryStyles[item.category as keyof typeof categoryStyles]}`}
                        >
                          <item.icon size={18} />
                        </motion.div>
                      </motion.article>
                    )}
                  </div>

                  {/* Center Column - Timeline */}
                  <div className="col-span-2 flex flex-col items-center relative z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.2 + 0.3,
                        type: "spring",
                        stiffness: 200
                      }}
                      viewport={{ once: true }}
                      className="mt-8"
                    >
                      <div className="w-4 h-4 bg-purple-600 rounded-full ring-2 ring-black shadow-lg relative">
                        <motion.div
                          animate={{ 
                            scale: [1, 1.8, 1],
                            opacity: [1, 0.3, 1]
                          }}
                          transition={{ 
                            duration: 3, 
                            repeat: Infinity,
                            delay: index * 0.5
                          }}
                          className="absolute inset-0 bg-purple-600/60 rounded-full blur-sm"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Column */}
                  <div className="col-span-5">
                    {!isLeft && (
                      <motion.article
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="max-w-[520px] w-full bg-black/50 backdrop-blur-sm p-6 rounded-xl border border-white/8 shadow-lg hover:bg-black/70 transition-all duration-300"
                      >
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className="inline-block px-3 py-1 bg-blue-900/60 rounded-full text-xs font-semibold text-blue-300"
                        >
                          {item.year}
                        </motion.span>
                        <h3 className="text-xl font-bold mt-3 text-white leading-tight line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-gray-200 line-clamp-4">
                          {item.description}
                        </p>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`mt-4 inline-flex p-2 rounded-lg ${categoryStyles[item.category as keyof typeof categoryStyles]}`}
                        >
                          <item.icon size={18} />
                        </motion.div>
                      </motion.article>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Animated floating elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-8 w-3 h-3 bg-primary/30 rounded-full blur-sm"
        />
        
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 left-8 w-2 h-2 bg-primary/20 rounded-full blur-sm"
        />
      </div>
    </section>
  );
}
