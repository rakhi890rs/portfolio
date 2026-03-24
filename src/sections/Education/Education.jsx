import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    title: "Bachelor of Technology - Computer Science & Engineering",
    institute: "Lovely Professional University, Punjab",
    duration: "August 2023 – Present",
    score: "CGPA: 7.54",
    highlight: "Focused on Full Stack Development, DSA, and AI",
  },
  {
    title: "Intermediate (12th)",
    institute: "DAV Public School, Bihar",
    duration: "April 2021 – March 2023",
    score: "Percentage: 70%",
    highlight: "Built strong foundation in Mathematics & Science",
  },
  {
    title: "Matriculation (10th)",
    institute: "Holy Mission Public School, Bihar",
    duration: "April 2019 – March 2021",
    score: "Percentage: 70%",
    highlight: "Developed interest in computers and problem solving",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen px-6 md:px-20 py-20 bg-black text-white"
    >
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My Journey
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education
        </motion.h2>

        {/* TIMELINE */}
        <div className="relative border-l border-gray-800 pl-6 space-y-12">

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* DOT */}
              <div className="absolute -left-[11px] top-2 w-5 h-5 bg-purple-500 rounded-full shadow-lg"></div>

              {/* CARD */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/10 transition duration-300">
                
                <h3 className="text-xl font-semibold mb-1">
                  {edu.title}
                </h3>

                <p className="text-purple-400 text-sm mb-2">
                  {edu.institute}
                </p>

                <p className="text-gray-400 text-sm mb-2">
                  {edu.duration}
                </p>

                <p className="text-gray-300 mb-2">
                  {edu.score}
                </p>

                <p className="text-gray-400 text-sm">
                  {edu.highlight}
                </p>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Education;