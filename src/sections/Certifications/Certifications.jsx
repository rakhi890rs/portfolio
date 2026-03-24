import React from "react";
import { motion } from "framer-motion";

const certificates = [
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "October 2025",
    link: "https://drive.google.com/file/d/1kFFhcx4O_xniBnxExmFQoju00xpo_cXq/view",
  },
  {
    title: "ChatGPT-4 Prompt Engineering",
    issuer: "Infosys",
    date: "August 2025",
    link: "https://drive.google.com/file/d/1latO58UJz3sY5eNCdfUq6bkHN2tpc3Lt/view",
  },
  {
    title: "Data Structures and Algorithm",
    issuer: "Neo Colab",
    date: "December 2024",
    link: "https://drive.google.com/file/d/1C5IvvyvBdMm-rOBG_u2TVEannNvX9-Q9/view",
  },
  {
    title: "AWS Certification Series",
    issuer: "iNeuron",
    date: "March 2024",
    link: "https://drive.google.com/file/d/1fDrekdEuzalzuCXBlzW9aF7uC-TkV7g9/view",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="min-h-screen px-6 md:px-20 py-20 bg-gradient-to-b from-black to-gray-950 text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Credentials
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Certifications
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Certifications that validate my skills in cloud, AI, and software development.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl border border-gray-800 bg-gray-900/70 backdrop-blur-md p-6 shadow-lg hover:shadow-purple-500/10 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">
                {cert.title}
              </h3>

              <p className="text-purple-400 text-sm mb-2">
                {cert.issuer}
              </p>

              <p className="text-gray-400 text-sm mb-5">
                {cert.date}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition duration-300"
              >
                View Certificate
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;