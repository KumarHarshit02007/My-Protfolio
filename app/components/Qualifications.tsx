"use client";

import { motion } from "framer-motion";
import { qualifications } from "../lib/data";
import { BookOpen } from "lucide-react";

export default function Qualifications() {
  return (
    <section id="qualifications" className="py-24 px-6 bg-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Academic
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Qualifications
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mb-12 text-lg"
        >
          Your educational journey and achievements
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {qualifications.map((qual, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, translateY: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition duration-500 opacity-0 group-hover:opacity-100"></div>

              <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/50 transition duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <BookOpen className="w-8 h-8 text-cyan-400" />
                  <h3 className="text-2xl font-semibold text-cyan-400">
                    {qual.title}
                  </h3>
                </div>
                
                <div className="space-y-3 text-gray-300 text-sm">
                  {qual.school && (
                    <p>
                      <span className="text-cyan-300 font-semibold">School:</span> {qual.school}
                    </p>
                  )}
                  {qual.stream && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Stream:</span> {qual.stream}
                    </p>
                  )}
                  {qual.board && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Board:</span> {qual.board}
                    </p>
                  )}
                  {qual.marks && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Marks/GPA:</span> {qual.marks}
                    </p>
                  )}
                  {qual.year && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Year:</span> {qual.year}
                    </p>
                  )}
                  {qual.course && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Course:</span> {qual.course}
                    </p>
                  )}
                  {qual.duration && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Duration:</span> {qual.duration}
                    </p>
                  )}
                  {qual.details && (
                    <p>
                      <span className="text-cyan-300 font-semibold">Details:</span> {qual.details}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
