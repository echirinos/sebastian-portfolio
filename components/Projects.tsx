'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Home, FileText, CheckCircle, AlertTriangle, Camera, X } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      title: 'Residential Property Inspection Portfolio',
      description:
        'Evaluated multiple residential properties using Florida Building Code and Miami-Dade County Code checklists; documented structural issues, photographed conditions, and prepared practice inspection reports that mirror professional code-compliance documentation.',
      icon: Home,
      tags: ['Inspection', 'Documentation', 'Florida Building Code'],
      details: {
        scope: 'Comprehensive evaluation of 5+ residential properties',
        findings: [
          'Identified structural violations in foundations and load-bearing walls',
          'Documented electrical code violations including improper grounding',
          'Assessed plumbing compliance and water damage indicators',
          'Evaluated HVAC installations against current Miami-Dade standards'
        ],
        tools: ['Digital camera for documentation', 'Moisture meter', 'Electrical tester', 'Measuring tools'],
        outcome: 'Created detailed inspection reports with photographic evidence and code references'
      }
    },
    {
      title: 'Miami Lakes Code Compliance Study',
      description:
        'Completed a detailed review of Miami Lakes zoning requirements and Miami-Dade Code Chapters 8 & 10; produced internal reference sheets summarizing enforcement procedures, violation types, and documentation standards to strengthen field readiness.',
      icon: FileText,
      tags: ['Code Compliance', 'Research', 'Documentation'],
      details: {
        scope: 'In-depth analysis of local zoning and code compliance regulations',
        findings: [
          'Compiled comprehensive reference guide for Miami Lakes zoning requirements',
          'Mapped common violation categories and citation procedures',
          'Documented photo evidence requirements for different violation types',
          'Created flowcharts for enforcement escalation processes'
        ],
        tools: ['Miami-Dade Code Books', 'Digital documentation systems', 'Legal reference databases'],
        outcome: 'Produced field-ready quick-reference materials for code enforcement officers'
      }
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <button
                  onClick={() => setSelectedProject(index)}
                  className="block w-full h-full bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group overflow-hidden text-left"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <project.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-primary font-medium">
                        View Details
                        <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary dark:bg-primary/20 rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Project Detail Modal */}
          {selectedProject !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                        {selectedProject === 0 ? <Home className="w-8 h-8 text-primary" /> : <FileText className="w-8 h-8 text-primary" />}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {projects[selectedProject].title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                        <Camera className="w-5 h-5 text-primary" />
                        Project Scope
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {projects[selectedProject].details.scope}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-primary" />
                        Key Findings
                      </h4>
                      <ul className="space-y-2">
                        {projects[selectedProject].details.findings.map((finding, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Tools & Methods
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {projects[selectedProject].details.tools.map((tool, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 text-gray-700 dark:text-gray-300 rounded-lg font-medium text-sm"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-4 rounded-lg">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Outcome
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        {projects[selectedProject].details.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
