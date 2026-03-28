import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Braces,
  Wrench,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    description: "Core programming languages I use for problem solving and development.",
    skills: ["Python", "C", "C++", "Java", "JavaScript", "PHP", "SQL"],
  },
  {
    title: "Frameworks",
    icon: Braces,
    description: "Frontend, backend, and communication technologies for full stack development.",
    skills: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React.js",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "AI/ML Basics",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    description: "Development tools, deployment platforms, and workflow utilities I work with.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "MySQL",
      "XAMPP",
      "Postman",
      "Figma",
      "CI/CD",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    title: "Soft Skills",
    icon: Sparkles,
    description: "Personal strengths that help me collaborate, learn, and deliver effectively.",
    skills: [
      "Dedicated",
      "Proactive",
      "Analytical",
      "Collaborative",
      "Self-Disciplined",
      "Adaptable",
      "Agile",
    ],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-black text-white px-6 md:px-20 py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_35%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-md">
            <Sparkles size={16} className="text-purple-400" />
            My Technical Toolkit
          </span>

          <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
            Skills &
            <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              {" "}
              Expertise
            </span>
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed">
            A curated set of technologies, tools, and strengths I use to build
            responsive interfaces, scalable backend systems, and impactful
            digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative rounded-3xl border border-white/10 bg-[#0f172a]/80 p-7 md:p-8 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.35)] transition-all duration-500 overflow-hidden"
              >
                {/* Card Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10" />
                <div className="absolute -top-24 -right-24 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl group-hover:bg-purple-500/20 transition duration-500" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-white/10 mb-4">
                        <Icon className="text-purple-400" size={26} />
                      </div>

                      <h3 className="text-2xl font-semibold tracking-wide">
                        {category.title}
                      </h3>

                      <p className="mt-2 text-sm md:text-base text-gray-400 leading-relaxed max-w-md">
                        {category.description}
                      </p>
                    </div>

                    <ChevronRight className="text-gray-600 group-hover:text-purple-400 transition duration-300 mt-1" />
                  </div>

                  {/* Tags */}
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-3"
                  >
                    {category.skills.map((skill, index) => (
                      <motion.span
                        key={index}
                        variants={tagVariants}
                        whileHover={{ scale: 1.08 }}
                        className="px-4 py-2.5 rounded-xl border border-white/10 bg-gradient-to-r from-white/5 to-white/10 text-sm md:text-[15px] text-gray-200 shadow-md hover:border-purple-400/40 hover:text-white hover:shadow-purple-500/10 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;