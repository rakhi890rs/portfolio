import React from "react";
import { motion } from "framer-motion";

const trainingData = [
  {
    title: "Job Ready Cohort",
    organization: "Sheryians Coding School",
    duration: "January 2025 – September 2025",
    description:
      "Focused on full-stack development, DevOps practices, and problem-solving through real-world projects.",
    highlights: [
      "Worked on frontend, backend, and DevOps concepts",
      "Used CI/CD, Docker, and Kubernetes in workflows",
      "Strengthened DSA, aptitude, and reasoning skills",
      "Built practical projects for industry readiness",
    ],
  },
  {
    title: "Full Stack (MERN) with Gen AI",
    organization: "W3Grads – Flames25",
    duration: "June 2025 – July 2025",
    description:
      "Learned MERN stack development with modern GenAI integration and real-world application flow.",
    highlights: [
      "Built full-stack MERN applications",
      "Integrated GenAI features into projects",
      "Worked on APIs, authentication, and databases",
      "Improved debugging and deployment skills",
    ],
  },
];

const Training = () => {
  return (
    <section
      id="training"
      className="bg-black text-white px-6 md:px-20 py-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.3em] text-purple-400 text-center mb-3"
        >
          Learning Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-4"
        >
          Training & Programs
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14 leading-7"
        >
          Programs that helped me strengthen my full-stack development,
          backend fundamentals, and practical project-building skills.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {trainingData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition duration-300 hover:border-purple-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="mb-6">
                  <p className="text-sm text-purple-400 mb-2">
                    {item.organization}
                  </p>

                  <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>

                  <p className="text-sm text-gray-500">{item.duration}</p>
                </div>

                <p className="text-gray-400 leading-7 mb-6">
                  {item.description}
                </p>

                <div className="space-y-3">
                  {item.highlights.map((point, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-purple-400 shrink-0"></span>
                      <p className="text-sm leading-6">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;