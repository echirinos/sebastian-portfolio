'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      institution: 'Miami Dade College',
      location: 'Miami, FL',
      degree: 'Associate in Business Administration',
      date: 'Expected May 2025',
      icon: GraduationCap,
    },
    {
      institution: 'Florida Home Inspector Certification',
      location: 'Florida',
      degree: 'Licensed Florida Home Inspector',
      date: 'Expected Dec 2025',
      icon: Award,
    },
  ];

  const coursework = [
    'Property Law & Real Estate Principles',
    'Florida Building Code Fundamentals',
    'Structural Systems & Foundations',
    'Electrical Systems Inspection',
    'Plumbing Systems & Water Supply',
    'HVAC Systems & Energy Efficiency',
    'Roofing Materials & Installation',
    'Interior & Exterior Components',
    'Report Writing & Documentation',
    'Business Compliance & Ethics',
    'Risk Assessment & Liability',
    'Miami-Dade County Code Requirements',
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Education & Certifications
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-primary"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {item.institution}
                    </h3>
                    <p className="text-primary font-medium mb-2">{item.degree}</p>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>{item.location}</span>
                      <span className="font-medium">{item.date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 p-8 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Relevant Coursework
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coursework.map((course, index) => (
                <motion.div
                  key={course}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {course}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
