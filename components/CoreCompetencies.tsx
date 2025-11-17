'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Eye,
  Languages,
  FileCheck,
  Users,
  Shield,
  BookOpen,
  MessageSquare,
  Wrench
} from 'lucide-react';

export default function CoreCompetencies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const competencies = [
    {
      icon: Eye,
      title: 'Attention to Detail',
      description: 'Thorough inspection methodology ensuring no violation goes unnoticed',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Languages,
      title: 'Bilingual Communication',
      description: 'Fluent in English & Spanish, serving diverse Miami communities',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FileCheck,
      title: 'Documentation Excellence',
      description: 'Precise record-keeping and comprehensive reporting skills',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Users,
      title: 'Client-Focused Service',
      description: '5+ years customer service experience in high-pressure environments',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Shield,
      title: 'Safety & Compliance',
      description: 'OSHA-trained with strong understanding of regulatory standards',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: BookOpen,
      title: 'Code Knowledge',
      description: 'Florida Building Code and Miami-Dade County regulations expertise',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: MessageSquare,
      title: 'Clear Communication',
      description: 'Ability to explain technical violations in accessible terms',
      color: 'from-rose-500 to-pink-500',
    },
    {
      icon: Wrench,
      title: 'Technical Aptitude',
      description: 'Hands-on experience with inspection tools and equipment',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Core Competencies
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-4 max-w-2xl mx-auto">
            Building a strong foundation in home inspection and code compliance
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {competencies.map((competency, index) => (
              <motion.div
                key={competency.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 h-full">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${competency.color} mb-4`}>
                    <competency.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {competency.title}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {competency.description}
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
