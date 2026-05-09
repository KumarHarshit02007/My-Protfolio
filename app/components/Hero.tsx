"use client";

import { motion } from "framer-motion";
import { Code2, Zap, Rocket, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated background elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mb-8"
        >
          <Sparkles className="w-12 h-12 text-cyan-400 mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent leading-tight"
        >
          Welcome to My Portfolio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
        >
          I'm a passionate student developer building futuristic web experiences with cutting-edge technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-semibold hover:scale-105 transition duration-300 inline-flex items-center justify-center gap-2"
          >
            <Rocket size={20} />
            View My Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition duration-300 inline-flex items-center justify-center gap-2"
          >
            <Code2 size={20} />
            Get In Touch
          </a>
        </motion.div>

        {/* Floating Icons */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0 }}
          className="absolute left-10 top-1/3"
        >
          <Code2 className="w-8 h-8 text-cyan-400/50" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          className="absolute right-10 top-1/3"
        >
          <Zap className="w-8 h-8 text-purple-500/50" />
        </motion.div>
      </div>
    </section>
  );
}
