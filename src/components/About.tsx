"use client";

import { motion } from 'framer-motion';
import { GraduationCap, Sprout } from 'lucide-react';
import Image from 'next/image';

const badges = [
  {
    icon: GraduationCap,
    text: "B.E in CSE",
    description: "Computer Science & Engineering"
  },
  {
    icon: Sprout,
    text: "Always Learning",
    description: "Continuous skill development"
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 scroll-mt-20 relative overflow-hidden px-24" style={{
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
      minHeight: '100vh'
    }}>
      {/* Background decoration - Glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary/3 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/3 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/2 rounded-full blur-2xl" />
      
      <div className="w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-center text-4xl md:text-5xl font-extrabold mb-8 text-white">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="text-lg md:text-xl text-gray-200 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                I&apos;m <span className="text-blue-500 font-semibold">Sumith V Suvarna</span>, a Computer Science Engineering student at Shree Devi Institute of Technology, Mangalore, currently maintaining a strong academic record with an <span className="text-blue-500 font-semibold">8.66 CGPA</span>.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                My journey in technology primarily revolves around full-stack development – from designing intuitive front-end interfaces to building scalable back-end systems. I&apos;m particularly passionate about creating robust, user-focused solutions while continuously upskilling myself through new frameworks, open-source contributions, and side projects.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                Based in <span className="text-blue-500 font-semibold">Mangalore, Karnataka</span>, I focus on upskilling myself by exploring new frameworks, contributing to open-source, and working on side projects that strengthen my problem-solving skills and creativity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                Beyond coding, I&apos;m passionate about <span className="text-blue-500 font-semibold">painting and sketching</span> – creative pursuits that help me think outside the box and approach problems with fresh perspectives. I also love playing <span className="text-blue-500 font-semibold">football</span>, which keeps me active and teaches me valuable lessons about teamwork and strategy that I apply to my development work.
              </motion.p>
            </div>

            <div className="flex justify-center gap-6 mt-8">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-lg px-8 py-4 text-lg font-medium bg-gray-800 flex items-center space-x-3"
                >
                  <badge.icon className="w-5 h-5 text-white/80" />
                  <span className="text-white/90">{badge.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center -mt-8"
            >
              <div className="w-64 h-72 md:w-72 md:h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Sumith V Suvarna"
                  width={400}
                  height={480}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </motion.div>

            {/* Cards Side by Side */}
            <div className="grid grid-cols-2 gap-3">
              {/* Academic Performance Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-black/80 border border-gray-600/30 rounded-xl shadow-md p-4 text-center backdrop-blur-sm"
              >
                <div className="bg-blue-500/20 p-1.5 rounded-lg w-fit mx-auto mb-1">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-1">8.66</div>
                <h3 className="text-sm font-semibold text-white mb-1">Current Academic Performance</h3>
                <p className="text-xs text-gray-300">CGPA out of 10</p>
              </motion.div>

              {/* Technologies Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-black/80 border border-gray-600/30 rounded-xl shadow-md p-4 text-center backdrop-blur-sm"
              >
                <div className="text-3xl font-bold text-blue-500 mb-1">5+</div>
                <h3 className="text-sm font-semibold text-white">
                  Technologies Proficient In
                </h3>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}