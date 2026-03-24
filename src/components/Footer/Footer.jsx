import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-20 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold">
              Rakhi<span className="text-purple-500">.</span>
            </h3>
            <p className="text-gray-400 mt-2 text-sm">
              Full Stack Developer | Backend Developer | AI Enthusiast
            </p>
          </div>

          <div className="flex items-center gap-5 text-xl">
            <a
              href="https://github.com/rakhisingh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rakhisingh96/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition duration-300 hover:scale-110"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:rakhisinghh65@gmail.com"
              className="text-gray-400 hover:text-white transition duration-300 hover:scale-110"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-900 text-center text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            Built with <FaHeart className="text-purple-500" /> by Rakhi Singh
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;