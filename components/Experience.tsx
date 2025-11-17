'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, MapPin } from 'lucide-react';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      company: 'HHGregg',
      position: 'Sales Associate (Truck Sales)',
      location: 'Miami, FL',
      period: 'Aug 2024 – Present',
      responsibilities: [
        'Sell commercial and consumer trucks by verifying customer needs, ensuring documentation accuracy, and confirming compliance with weight, towing, and safety regulations.',
        'Conduct detailed lot inspections to identify cosmetic and mechanical issues, documenting findings to improve safety and vehicle readiness.',
        'Prepare customer case notes, sales summaries, and inspection checklists that support warranties, compliance, and accurate recordkeeping.',
        'Collaborate with sales and financing teams to streamline deliveries and maintain complete, accurate documentation for each vehicle.',
      ],
    },
    {
      company: 'The Home Depot',
      position: 'Sales Associate / Forklift Operator',
      location: 'Miami, FL',
      period: 'Nov 2020 – Aug 2025',
      responsibilities: [
        'Performed routine safety and compliance inspections of aisles, storage zones, and equipment areas to meet OSHA and internal standards.',
        'Prepared shift reports, damage documentation, and discrepancy logs for supervisors to maintain store accuracy and compliance.',
        'Guided customers on product selection, explaining safety and installation best practices aligned with code-compliant standards.',
        'Operated forklifts and material-handling equipment safely in a highly regulated environment.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20"></div>

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                } md:w-1/2`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute top-8 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-gray-900 shadow-lg"
                  style={{
                    [index % 2 === 0 ? 'right' : 'left']: '-2.15rem',
                  }}
                ></div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                    <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
                      <Briefcase className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-primary">{exp.period}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                      {exp.position}
                    </h3>

                    <div className="flex flex-col gap-2 mb-4 text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        <span className="font-semibold">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className={`space-y-3 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      {exp.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="text-gray-700 dark:text-gray-300 flex items-start gap-2"
                        >
                          <span className={`inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 ${
                            index % 2 === 0 ? 'md:order-2' : ''
                          }`}></span>
                          <span className="flex-1">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
