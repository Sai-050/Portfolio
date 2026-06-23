import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaRobot, FaChartLine, FaCalendarCheck } from 'react-icons/fa';
import aiImg from '../assets/project_competitor_ai.png';
import stockImg from '../assets/project_stock_prediction.png';
import plannerImg from '../assets/project_study_planner.png';

export default function Projects() {
  const projects = [
    {
      title: 'Competitor AI',
      desc: 'AI-powered platform that analyzes competitor pricing, features, positioning, strengths, and weaknesses to generate intelligent business reports.',
      image: aiImg,
      icon: <FaRobot className="text-cyan-accent" />,
      tech: ['Python', 'AI', 'Analytics', 'GPT-4'],
      features: ['AI Analysis', 'Competitor Tracking', 'Automated Reporting'],
      github: 'https://github.com/Sai-050/Competitor-AI',
      demo: 'https://competitor-8amovw17a-sais-projects-e5206b83.vercel.app/'
    },
    {
      title: 'Stock Market Prediction Web App',
      desc: 'Machine Learning powered stock forecasting platform using historical market data and LSTM neural network models for predictive analysis.',
      image: stockImg,
      icon: <FaChartLine className="text-purple-accent" />,
      tech: ['Python', 'Dash', 'LSTM', 'TensorFlow'],
      features: ['Predictions', 'Forecast Charts', 'Interactive Dashboard']
    },
    {
      title: 'Study Planner Dashboard',
      desc: 'Power BI learning dashboard for managing study schedules, exam preparation timelines, daily productivity tracking, and learning analytics.',
      image: plannerImg,
      icon: <FaCalendarCheck className="text-cyan-accent" />,
      tech: ['Power BI', 'DAX', 'Data Modeling', 'Excel'],
      features: ['KPI Cards', 'Productivity Heatmaps', 'Interactive Filters']
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden bg-gray-950/20">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-purple-accent/5 -z-20 filter blur-[120px]" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Featured <span className="text-cyan-accent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glassmorphism-card rounded-2xl overflow-hidden flex flex-col group h-full"
            >
              {/* Card Image Wrapper */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent z-10 opacity-70" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Float type Icon */}
                <div className="absolute top-4 left-4 z-25 w-10 h-10 rounded-lg bg-[#030014]/80 border border-gray-800 flex items-center justify-center">
                  {project.icon}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-white mb-2 group-hover:text-cyan-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-400 font-sans mb-4 leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Highlights Bullet */}
                  <div className="space-y-1.5 mb-6">
                    {project.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="inline-block text-[11px] font-heading font-semibold text-cyan-accent bg-cyan-accent/10 border border-cyan-accent/15 px-2.5 py-0.5 rounded-full mr-2 mb-2"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-6 border-t border-gray-900 pt-4">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-mono text-gray-500 font-medium bg-gray-900 border border-gray-800 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-gray-900/60 border border-gray-850 hover:border-cyan-accent/40 text-xs font-semibold text-gray-300 hover:text-white transition-all duration-300"
                    >
                      <FaGithub size={14} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-cyan-accent/10 border border-cyan-accent/20 hover:border-cyan-accent text-xs font-semibold text-cyan-accent hover:text-white hover:bg-cyan-accent/30 transition-all duration-300"
                    >
                      <FaExternalLinkAlt size={12} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
