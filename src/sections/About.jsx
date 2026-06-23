import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBrain, FaCloud, FaChartLine, FaCode } from 'react-icons/fa';

export default function About() {
  const passions = [
    { icon: <FaBrain className="text-cyan-accent" />, title: 'AI & Machine Learning', desc: 'Training ML models and developing smart cognitive systems.' },
    { icon: <FaCloud className="text-purple-accent" />, title: 'Cloud Computing', desc: 'Designing secure and scalable architectures on GCP and Oracle Cloud.' },
    { icon: <FaChartLine className="text-cyan-accent" />, title: 'Data Analytics', desc: 'Crafting clean dashboards in Power BI and turning raw data into insight.' },
    { icon: <FaCode className="text-purple-accent" />, title: 'Software Engineering', desc: 'Writing clean, testable, and high-performance React and Python code.' }
  ];

  const timeline = [
    {
      year: '2023 - 2027',
      title: 'B.Tech in Information Technology',
      institution: 'CMR Engineering College (CMREC)',
      details: 'Acquired strong foundations in DSA, DBMS, OOP, and AI algorithms. Maintaining an excellent academic standing with an 8.85 CGPA.'
    },
    {
      year: '2025 (Internship)',
      title: 'Front-End Developer Intern',
      institution: 'Edunet Foundation',
      details: 'Built responsive web layouts, implemented reusable UI frameworks, and improved page rendering speeds.'
    }
  ];

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            About <span className="text-cyan-accent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Education & Passions */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="glassmorphism-card p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-accent/10 border border-cyan-accent/30 flex items-center justify-center text-cyan-accent">
                  <FaGraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-white">Education Profile</h3>
                  <span className="text-sm text-gray-400">Undergraduate Degree</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-heading text-white font-medium">CMR Engineering College (CMREC)</h4>
                  <p className="text-gray-300 font-sans mt-1">Bachelor of Technology in Information Technology</p>
                </div>
                <div className="flex items-center justify-between border-t border-gray-800 pt-4 mt-4">
                  <span className="text-gray-400 font-sans">Current CGPA</span>
                  <span className="text-2xl font-heading font-bold text-cyan-accent">8.85 <span className="text-xs text-gray-500 font-normal">/ 10</span></span>
                </div>
              </div>
            </div>

            {/* Passion cards */}
            <div className="space-y-4">
              <h3 className="text-xl font-heading font-semibold text-white mb-2">Areas of Focus & Passion</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {passions.map((passion, index) => (
                  <div key={index} className="glassmorphism-card p-5 rounded-xl flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-900/80 border border-gray-850 flex items-center justify-center text-lg">
                      {passion.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-semibold text-white mb-1">{passion.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">{passion.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="glassmorphism-card p-8 rounded-2xl relative">
              <h3 className="text-xl font-heading font-semibold text-white mb-8">Journey Roadmap</h3>

              {/* Timeline Container */}
              <div className="relative border-l border-gray-800 ml-4 pl-8 space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Floating Node Bullet */}
                    <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#030014] border-2 border-cyan-accent flex items-center justify-center shadow-lg shadow-cyan-accent/20">
                      <div className="w-2 h-2 rounded-full bg-cyan-accent" />
                    </div>

                    <div className="flex flex-col text-left">
                      <span className="text-xs font-heading font-medium text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/20 px-2.5 py-0.5 rounded-full w-max mb-2">
                        {item.year}
                      </span>
                      <h4 className="text-base font-heading font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <span className="text-xs text-purple-accent font-heading mb-2">
                        {item.institution}
                      </span>
                      <p className="text-sm text-gray-400 leading-relaxed font-sans">
                        {item.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
