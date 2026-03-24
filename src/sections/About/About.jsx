import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-black text-white px-6 md:px-20 py-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-purple-400 mb-3 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.p>

        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          Building with logic, clarity, and purpose
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-16 leading-7"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          I am a Computer Science student focused on backend development, real-time
          systems, and practical applications that solve real-world problems.
        </motion.p>

        <div className="grid md:grid-cols-[1.3fr_0.9fr] gap-8 items-stretch">
          <motion.div
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-8 md:p-10"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-300 leading-8 mb-6">
              I am currently pursuing B.Tech in Computer Science and Engineering,
              with a strong interest in building scalable backend systems and
              real-time applications.
            </p>

            <p className="text-gray-400 leading-8 mb-6">
              My main focus is working with technologies like Node.js, APIs,
              databases, and modern web tools to create clean, efficient, and
              practical solutions.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              I keep improving through projects, coding practice, and continuous
              learning, with the goal of becoming a strong backend developer who
              builds impactful products.
            </p>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-gray-300 hover:text-white transition duration-300"
            >
              View Resume →
            </a>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-white/10 bg-[#0b0b0f] p-8 md:p-10"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-2xl font-semibold mb-8">What I Do</h3>

            <div className="space-y-5 text-gray-400">
              <div className="border-b border-white/10 pb-4">
                <p className="text-white mb-1">Backend Development</p>
                <p className="text-sm leading-6">
                  Building APIs, server-side logic, and scalable application flow.
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-white mb-1">Full Stack Projects</p>
                <p className="text-sm leading-6">
                  Creating practical web applications with clean structure and UI.
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-white mb-1">Real-Time Applications</p>
                <p className="text-sm leading-6">
                  Working on projects with instant updates and interactive features.
                </p>
              </div>

              <div className="pb-1">
                <p className="text-white mb-1">Problem Solving</p>
                <p className="text-sm leading-6">
                  Strengthening logic and coding skills through DSA practice.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;