import React from "react";
import { motion } from "framer-motion";

const profiles = [
  {
    name: "LeetCode",
    username: "rakhi-123",
    link: "https://leetcode.com/u/rakhi-123/",
    stats: "160+ Problems Solved | 100 Days Badge 2025",
    extra: "Rank: 955,007",
    icon: "💻",
  },
  {
    name: "GeeksforGeeks",
    username: "rakhisingb0pq",
    link: "https://www.geeksforgeeks.org/profile/rakhisingb0pq?tab=activity",
    stats: "Coding Score: 291",
    extra: "Active problem-solving and coding practice",
    icon: "📘",
  },
  {
    name: "HackerRank",
    username: "rakhisingh",
    link: "#",
    stats: "4-Star Rating | Python Silver Badge",
    extra: "Problem solving and Python practice",
    icon: "🏆",
  },
  {
    name: "Kaggle",
    username: "rakhisingh",
    link: "#",
    stats: "ML Practice & Datasets",
    extra: "Learning data analysis and ML workflows",
    icon: "📊",
  },
];

const CodingProfiles = () => {
  return (
    <section
      id="coding"
      className="min-h-screen px-6 md:px-20 py-20 bg-black text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Coding Journey
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Coding Profiles
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Platforms where I actively practice coding, solve problems, and
          strengthen my DSA and development skills.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {profiles.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.link}
              target={profile.link !== "#" ? "_blank" : "_self"}
              rel={profile.link !== "#" ? "noopener noreferrer" : ""}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.03, y: -6 }}
              className="block rounded-3xl border border-gray-800 bg-gray-900/70 backdrop-blur-md p-6 shadow-lg hover:shadow-purple-500/10 transition duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{profile.name}</h3>
                <span className="text-2xl">{profile.icon}</span>
              </div>

              <p className="text-purple-400 text-sm mb-2">@{profile.username}</p>

              <p className="text-gray-200 font-medium mb-2">{profile.stats}</p>

              <p className="text-gray-400 text-sm">{profile.extra}</p>

              {profile.link !== "#" && (
                <span className="inline-block mt-4 text-sm text-white border-b border-purple-500">
                  View Profile
                </span>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;