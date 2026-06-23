import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaCode, FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaChartBar } from 'react-icons/fa';
import { SiJavascript, SiMysql, SiFirebase, SiGooglecloud, SiCplusplus, SiSqlite } from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C++', icon: <SiCplusplus className="text-blue-500" /> },
        { name: 'Python', icon: <FaPython className="text-yellow-500" /> },
        { name: 'C', icon: <FaCode className="text-gray-400" /> },
        { name: 'SQL', icon: <SiMysql className="text-cyan-400" /> },
        { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> }
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'React', icon: <FaReact className="text-cyan-accent" /> },
        { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
        { name: 'CSS3', icon: <FaCss3Alt className="text-blue-400" /> }
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MySQL', icon: <SiMysql className="text-blue-500" /> },
        { name: 'SQLite', icon: <SiSqlite className="text-sky-500" /> },
        { name: 'Firebase', icon: <SiFirebase className="text-amber-500" /> }
      ]
    },
    {
      title: 'Cloud & Data Tools',
      skills: [
        { name: 'Google Cloud', icon: <SiGooglecloud className="text-yellow-500" /> },
        { name: 'Git', icon: <FaGitAlt className="text-orange-650" /> },
        { name: 'Power BI', icon: <FaChartBar className="text-yellow-500" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden bg-gray-950/20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-accent/5 -z-20 filter blur-[150px]" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Technical <span className="text-cyan-accent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="glassmorphism-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <h3 className="text-base font-heading font-bold text-white mb-6 border-b border-gray-800 pb-3">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-900/40 border border-gray-850/60 hover:border-cyan-accent/20 hover:bg-cyan-accent/5 hover:scale-[1.03] transition-all duration-300 group"
                  >
                    <div className="text-xl group-hover:scale-110 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-medium text-gray-300 font-sans group-hover:text-white">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
