'use client';

import { motion } from 'framer-motion';
import { MapPin, Download, ArrowDown, Clipboard, HardHat, Home, Ruler, Zap } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingIcons = [
    { Icon: Clipboard, delay: 0, x: -20, y: -30 },
    { Icon: HardHat, delay: 0.2, x: 20, y: -20 },
    { Icon: Home, delay: 0.4, x: -30, y: 20 },
    { Icon: Ruler, delay: 0.6, x: 30, y: 30 },
    { Icon: Zap, delay: 0.8, x: -15, y: -40 },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden">
      {/* Floating inspection icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute opacity-10 dark:opacity-5"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.05, 0.15, 0.05],
              scale: [0.8, 1.2, 0.8],
              x: [item.x, item.x + 20, item.x],
              y: [item.y, item.y - 20, item.y],
            }}
            transition={{
              duration: 8,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${10 + index * 20}%`,
              top: `${20 + index * 15}%`,
            }}
          >
            <item.Icon className="w-24 h-24 text-primary" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            <div className="relative w-64 h-64 mx-auto overflow-hidden rounded-full border-4 border-primary/30 shadow-2xl">
              <Image
                src="/sebastian.png"
                alt="Sebastian Chirinos"
                width={400}
                height={400}
                className="object-cover scale-110"
                style={{ objectPosition: '50% 30%' }}
                priority
              />
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-gray-600 dark:text-gray-400 font-medium">
              Miami, FL
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4">
            Sebastian Chirinos
          </h1>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary dark:text-primary mb-6">
            Aspiring Code Compliance Officer & Home Inspector
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Detail-oriented professional with experience in inspections, safety, documentation, 
            and public-facing customer service.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
          
          <button
            onClick={() => scrollToSection('#contact')}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={() => scrollToSection('#about')}
            className="animate-bounce p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
