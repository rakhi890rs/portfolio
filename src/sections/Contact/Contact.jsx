import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";

const contactItems = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "rakhisinghh65@gmail.com",
    link: "mailto:rakhisinghh65@gmail.com",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Phone",
    value: "+91-8873190804",
    link: "tel:+918873190804",
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "https://github.com/rakhi890rs",
    link: "https://github.com/rakhisingh",
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "linkedin.com/in/rakhisingh96",
    link: "https://www.linkedin.com/in/rakhisingh96/",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;

    window.location.href = `mailto:rakhisinghh65@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="min-h-screen px-6 md:px-20 py-20 bg-gradient-to-b from-black to-gray-950 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-purple-400 text-sm uppercase tracking-[0.3em] text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          Contact Me
        </motion.h2>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          I’m open to internships, collaborations, and opportunities in
          software development, backend engineering, and AI-powered products.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="rounded-3xl border border-gray-800 bg-gray-900/70 backdrop-blur-md p-8 shadow-lg"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Let’s Connect</h3>

            <div className="space-y-5">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target={
                    item.label === "GitHub" || item.label === "LinkedIn"
                      ? "_blank"
                      : "_self"
                  }
                  rel={
                    item.label === "GitHub" || item.label === "LinkedIn"
                      ? "noopener noreferrer"
                      : ""
                  }
                  className="flex items-start gap-4 rounded-2xl border border-gray-800 bg-black/40 p-4 hover:border-purple-500 hover:-translate-y-1 transition duration-300"
                >
                  <div className="text-purple-400 text-xl mt-1">{item.icon}</div>

                  <div>
                    <p className="text-sm text-gray-400">{item.label}</p>
                    <p className="text-white break-all">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-gray-800 bg-gray-900/70 backdrop-blur-md p-8 shadow-lg"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl bg-black/50 border border-gray-700 px-4 py-3 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl bg-black/50 border border-gray-700 px-4 py-3 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="w-full rounded-xl bg-black/50 border border-gray-700 px-4 py-3 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-purple-600 px-6 py-3 font-medium hover:bg-purple-700 hover:scale-[1.02] transition duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;