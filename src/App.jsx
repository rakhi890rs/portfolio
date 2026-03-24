import React from "react";
import MainLayout from "./layouts/MainLayout";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Education from "./sections/Education/Education";
import Achievements from "./sections/Achievements/Achievements";
import Certifications from "./sections/Certifications/Certifications";
import CodingProfiles from "./sections/CodingProfiles/CodingProfiles";
import Contact from "./sections/Contact/Contact";

function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Achievements />
      <Certifications />
      <CodingProfiles />
      <Contact />
    </MainLayout>
  );
}

export default App;