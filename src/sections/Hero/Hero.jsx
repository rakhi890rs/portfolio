import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-between px-6 md:px-20 pt-24 md:pt-0 bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/10 blur-3xl rounded-full"></div>

      <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        
        {/* LEFT */}
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-purple-400 text-sm uppercase tracking-[0.3em] mb-4">
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Hi, I’m <span className="text-white">Rakhi Singh</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-300 mb-6 min-h-[40px]">
            <TypeAnimation
              sequence={[
                "Backend Developer",
                2000,
                "Full Stack Developer",
                2000,
                "UI/UX designer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="text-gray-400 mb-8 leading-7">
  I design and develop scalable backend systems and real-time applications with a focus on performance, clean architecture, and practical solutions to real-world problems.
</p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full"></div>

            <img
              src="/profile.png"
              alt="Rakhi Singh"
              className="relative z-10 w-80 md:w-[420px] rounded-3xl border border-gray-700 shadow-2xl hover:scale-105 transition duration-300"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;