import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Auroma AI",
    duration: "January 2025",
    description:
      "A real-time conversational AI platform with authentication, chat management, and RAG-based context-aware responses using Google GenAI and Pinecone.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "Pinecone",
      "Google GenAI",
      "JWT",
    ],
    contributions: [
      "Built secure APIs and MongoDB models for Users, Chats, and Messages.",
      "Implemented real-time messaging using Socket.IO.",
      "Integrated AI-powered personalized responses for context-aware conversations.",
    ],
    github: "https://github.com/rakhi890rs/chatgpt-clone.git",
    live: "#",
    featured: true,
  },
  {
    title: "Margdarshak",
    duration: "June 2025 – July 2025",
    description:
      "A career guidance platform designed to provide personalized career insights, expert mentorship, and stream-specific guidance for students.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Mongoose",
    ],
    contributions: [
      "Developed scalable backend services and APIs.",
      "Worked on smooth user interaction and secure data flow.",
      "Integrated recommendation-based features to improve user experience.",
    ],
    github: "https://github.com/AdwaitPatel/Margdarshak",
    live: "https://margdarshak-five.vercel.app/",
    featured: false,
  },
  {
    title: "Process Monitor Dashboard",
    duration: "March 2025 – April 2025",
    description:
      "A real-time monitoring dashboard to track system performance, visualize metrics, and provide actionable insights for better decision-making.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Socket.IO",
      "Chart.js",
    ],
    contributions: [
      "Configured backend with Node.js.",
      "Built real-time communication using Socket.IO.",
      "Created interactive system metric dashboards using Chart.js.",
    ],
    github: "https://github.com/MerazMz/realtime_process_monitoring_dashboard",
    live: "https://realtime-process-monitoring-dashboard.vercel.app/",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 md:px-20 py-20 bg-gradient-to-b from-black to-gray-950 text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          My Work
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          Projects That Define My Journey
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14 leading-7"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          A selection of projects where I worked on full-stack development,
          backend systems, real-time applications, and AI-powered experiences.
        </motion.p>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-3xl border transition duration-300 ${
                project.featured
                  ? "border-purple-500/40 bg-gradient-to-br from-gray-900 via-black to-gray-950"
                  : "border-gray-800 bg-gray-900/60"
              }`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/5 pointer-events-none"></div>

              <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 p-7 md:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold">
                      {project.title}
                    </h3>

                    {project.featured && (
                      <span className="px-3 py-1 rounded-full text-xs bg-purple-600/20 border border-purple-500 text-purple-300">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-purple-400 mb-5">{project.duration}</p>

                  <p className="text-gray-400 leading-7 mb-7">
                    {project.description}
                  </p>

                  <div className="mb-7">
                    <h4 className="text-lg font-semibold mb-4 text-white">
                      Key Contributions
                    </h4>

                    <div className="space-y-3">
                      {project.contributions.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-3 text-gray-400"
                        >
                          <span className="mt-2 h-2 w-2 rounded-full bg-purple-500"></span>
                          <p className="leading-7">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition duration-300"
                    >
                      View GitHub
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl border border-gray-600 text-white hover:bg-white hover:text-black transition duration-300"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="rounded-3xl border border-gray-800 bg-black/40 p-5 backdrop-blur-md">
                    <h4 className="text-lg font-semibold mb-4 text-white">
                      Tech Stack
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="px-4 py-2 rounded-full bg-gray-950 border border-gray-700 text-sm text-gray-300 hover:border-purple-500 hover:text-white transition duration-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-3xl border border-gray-800 bg-black/30 p-5">
                    <p className="text-sm text-gray-500 uppercase tracking-[0.2em] mb-2">
                      Project Impact
                    </p>
                    <p className="text-gray-300 leading-7">
                      {project.featured
                        ? "Combined AI, real-time communication, and backend architecture into one strong production-style project."
                        : "Strengthened my practical understanding of scalable systems, user-focused design, and modern web development."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;