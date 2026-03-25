import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navItems = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "achievements",
    "contact",
  ];

  useEffect(() => {
    const handleScroll = () => {
      navItems.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop - 120;
          const height = section.offsetHeight;

          if (window.scrollY >= top && window.scrollY < top + height) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    `relative cursor-pointer transition duration-300 ${
      active === id ? "text-white" : "text-gray-400 hover:text-white"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-lg border-b border-gray-800 text-white">
      <div className="flex justify-between items-center px-6 md:px-20 py-4">
        {/* LOGO */}
        <h1 className="text-xl font-bold tracking-wide">
          Rakhi<span className="text-purple-500">.</span>
        </h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 text-sm font-medium items-center">
          {navItems.map((item) => (
            <li key={item} className={linkClass(item)}>
              <a href={`#${item}`} className="relative group">
                {item.charAt(0).toUpperCase() + item.slice(1)}

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full"></span>

                {active === item && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-purple-500"></span>
                )}
              </a>
            </li>
          ))}

          {/* CV DOWNLOAD */}
          <li>
            <a
              href="/resume.pdf"
              download="Rakhi_Singh_Resume.pdf"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              CV
            </a>
          </li>
        </ul>

        {/* BUTTON */}
        <a
          href="#contact"
          className="hidden md:block px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
        >
          Hire Me
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed top-0 right-0 w-2/3 h-screen bg-black/95 backdrop-blur-xl flex flex-col p-8 gap-6 text-lg border-l border-gray-800"
        >
          {/* CLOSE BUTTON */}
          <button
            className="self-end text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>

          {/* LINKS */}
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}

          {/* MOBILE CV DOWNLOAD */}
          <a
            href="/resume.pdf"
            download="Rakhi_Singh_Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="text-gray-300 hover:text-white transition"
          >
            CV
          </a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;