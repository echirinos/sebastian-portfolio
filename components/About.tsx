'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Users } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Associate in Business Administration from Miami Dade College',
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'Licensed Florida Home Inspector (Expected Dec 2025)',
    },
    {
      icon: Users,
      title: 'Experience',
      description: 'Background in inspections, safety compliance & customer service',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="max-w-3xl mx-auto mb-16">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I&apos;m a dedicated professional pursuing a career in code compliance and home inspection, 
              combining academic knowledge with hands-on experience in safety and documentation. 
              Currently completing my Associate in Business Administration at Miami Dade College 
              (May 2025), I&apos;m also working toward becoming a Licensed Florida Home Inspector (Expected December 2025).
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              My background includes extensive experience in retail and truck sales environments where 
              I&apos;ve developed strong skills in property inspections, safety compliance, detailed documentation, 
              and customer-facing interactions. I&apos;m passionate about ensuring properties meet code standards 
              and helping clients understand compliance requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
