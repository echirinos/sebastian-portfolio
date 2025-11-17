'use client';

import NavBar from '@/components/NavBar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CoreCompetencies from '@/components/CoreCompetencies';
import InspectorRunner from '@/components/InspectorRunner';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <About />
      <CoreCompetencies />
      <InspectorRunner />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
