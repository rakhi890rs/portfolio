import React from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "C++", level: 88 },
      { name: "Java", level: 78 },
      { name: "JavaScript", level: 85 },
      { name: "PHP", level: 75 },
      { name: "SQL", level: 82 },
    ],
  },
  {
    title: "Full Stack",
    skills: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "Tailwind", level: 90 },
      { name: "React.js", level: 80 },
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
      { name: "MongoDB", level: 76 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
      { name: "Postman", level: 80 },
      { name: "VS Code", level: 92 },
      { name: "Figma", level: 70 },
      { name: "Docker", level: 60 },
    ],
  },
];

const Skills = () => {
  return (
    <section className="bg-black text-white px-6 md:px-20 py-20">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">
          Skills
        </h2>

        <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
          Technologies I use to build scalable and efficient applications.
        </p>

        {/* 3 BOX GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800"
            >
              <h3 className="text-xl font-semibold text-center mb-6">
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill.name}</span>
                      <span className="text-gray-400">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-gray-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.7, delay: i * 0.05 }}
                        className="h-2 bg-purple-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-4">
            Currently Learning
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {["DSA", "React", "Node.js", "MongoDB"].map((item) => (
              <span
                key={item}
                className="px-4 py-2 border border-gray-700 rounded-md text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;