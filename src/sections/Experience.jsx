import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';

export default function Experience() {
  const experiences = [
    {
      role: 'Front-End Developer Intern',
      company: 'Edunet Foundation',
      period: 'June 2025 - August 2025',
      achievements: [
        'Developed clean, highly responsive web applications using React.js and Tailwind CSS.',
        'Created modular, reusable UI components, optimizing code maintainability and team workflow.',
        'Improved user experience by refining interface designs, layout accessibility, and page interactions.',
        'Enhanced responsiveness and loading times across multiple devices, mobile to ultra-wide displays.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-gray-950/10">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Work <span className="text-cyan-accent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-gray-800 ml-4 md:ml-8 pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Icon Node */}
              <div className="absolute -left-[50px] top-0 w-9 h-9 rounded-full bg-[#030014] border-2 border-cyan-accent flex items-center justify-center text-cyan-accent shadow-lg shadow-cyan-accent/25">
                <FaBriefcase size={14} />
              </div>

              {/* Content Card */}
              <div className="glassmorphism-card p-6 md:p-8 rounded-2xl">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-heading font-semibold text-cyan-accent">
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-sans text-gray-400 bg-gray-900/60 border border-gray-800 px-3 py-1.5 rounded-full w-max">
                    <FaCalendarAlt className="text-cyan-accent" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-4">
                  {exp.achievements.map((achievement, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                      className="flex items-start gap-3.5 text-sm md:text-base text-gray-300 font-sans leading-relaxed"
                    >
                      <FaCheckCircle className="text-cyan-accent mt-1 flex-shrink-0" size={16} />
                      <span>{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
