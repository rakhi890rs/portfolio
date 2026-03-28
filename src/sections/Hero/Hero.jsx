import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 md:px-20 bg-black text-white relative overflow-hidden text-center"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-pink-900/10"></div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/10 blur-3xl rounded-full"></div>

      {/* content */}
      <motion.div
        className="max-w-3xl mx-auto relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* small heading */}
        <p className="text-purple-400 text-sm uppercase tracking-[0.3em] mb-6">
          Welcome to my portfolio
        </p>

        {/* main heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Hi, I’m Rakhi Singh
        </h1>

        {/* typing text */}
        <h2 className="text-xl md:text-2xl text-gray-300 mb-6 min-h-[40px]">
          <TypeAnimation
            sequence={[
              "Backend Developer",
              2000,
              "Full Stack Developer",
              2000,
              "Building Scalable Systems",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        {/* description */}
        <p className="text-gray-400 mb-10 leading-7">
          I build scalable backend systems and real-time applications with a
          focus on performance, clean architecture, and solving real-world
          problems.
        </p>

        {/* buttons */}
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-medium hover:opacity-90 transition"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 transition"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;