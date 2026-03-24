import React from "react";
import { motion } from "framer-motion";

const achievementsData = [
  {
    title: "LeetCode 100 Days Badge 2025",
    date: "2025",
    description:
      "Maintained coding consistency on LeetCode and earned the 100 Days Badge through regular problem-solving practice.",
    tag: "Consistency",
  },
  {
    title: "160+ Problems Solved on LeetCode",
    date: "Current",
    description:
      "Solved problems across easy, medium, and hard levels to strengthen DSA, logic building, and coding confidence.",
    tag: "DSA",
  },
  {
    title: "GeeksforGeeks Coding Score: 291",
    date: "Current",
    description:
      "Built consistent coding practice through GeeksforGeeks and improved problem-solving skills with regular submissions.",
    tag: "GFG",
  },
  {
    title: "HackerRank 4-Star Rating & Python Silver Badge",
    date: "March 2024",
    description:
      "Demonstrated strong Python programming and structured coding practice through HackerRank challenges.",
    tag: "Python",
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="min-h-screen px-6 md:px-20 py-20 bg-gradient-to-b from-gray-950 to-black text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          Milestones
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          Achievements
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          Highlights from my coding journey, problem-solving practice, and
          technical growth.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {achievementsData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/70 backdrop-blur-md p-7 shadow-lg"
            >
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full text-xs bg-purple-600/20 border border-purple-500 text-purple-300">
                    {item.tag}
                  </span>
                  <span className="text-sm text-gray-400">{item.date}</span>
                </div>

                <h3 className="text-xl font-semibold mb-4 leading-snug">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7 text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;