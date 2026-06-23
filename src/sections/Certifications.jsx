import React from 'react';
import { motion } from 'framer-motion';
import { SiSalesforce, SiGooglecloud } from 'react-icons/si';
import { FaAward, FaCloud } from 'react-icons/fa';

export default function Certifications() {
  const certifications = [
    {
      title: 'Salesforce Agentforce Specialist',
      issuer: 'Salesforce',
      icon: <SiSalesforce className="text-sky-500" />,
      color: 'rgba(2, 161, 221, 0.15)',
      borderColor: 'rgba(2, 161, 221, 0.4)',
      highlight: 'AI Agent Deployment & Orchestration'
    },
    {
      title: 'OCI AI Foundations Associate',
      issuer: 'Oracle Cloud Infrastructure',
      icon: <FaCloud className="text-red-500" />,
      color: 'rgba(240, 28, 38, 0.15)',
      borderColor: 'rgba(240, 28, 38, 0.4)',
      highlight: 'OCI Machine Learning, Generative AI & LLMs'
    },
    {
      title: 'Career Launchpad – Cloud Engineer Track',
      issuer: 'Google Cloud',
      icon: <SiGooglecloud className="text-yellow-500" />,
      color: 'rgba(244, 180, 0, 0.15)',
      borderColor: 'rgba(244, 180, 0, 0.4)',
      highlight: 'GCP Services, IAM & Kubernetes Deployment'
    },
    {
      title: 'Smart Coder (Smart Interviews)',
      issuer: 'Smart Interviews',
      icon: <FaAward className="text-purple-accent" />,
      color: 'rgba(139, 92, 246, 0.15)',
      borderColor: 'rgba(139, 92, 246, 0.4)',
      highlight: 'Data Structures, Advanced Algorithms & Optimization'
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-cyan-accent/5 -z-20 filter blur-[100px]" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Professional <span className="text-cyan-accent">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glassmorphism-card p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.03] duration-300 relative group"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.05)'
              }}
            >
              {/* Card background hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300 pointer-events-none -z-10"
                style={{
                  background: `radial-gradient(circle at center, ${cert.borderColor} 0%, transparent 70%)`
                }}
              />

              <div className="space-y-4">
                {/* Brand Badge */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border"
                  style={{
                    backgroundColor: cert.color,
                    borderColor: cert.borderColor
                  }}
                >
                  {cert.icon}
                </div>

                <div>
                  <h3 className="text-base font-heading font-bold text-white leading-snug">
                    {cert.title}
                  </h3>
                  <span className="text-xs text-purple-accent font-heading font-semibold mt-1 block">
                    {cert.issuer}
                  </span>
                </div>
              </div>

              {/* Highlights badge */}
              <div className="mt-6 border-t border-gray-900 pt-4">
                <span className="text-[11px] font-sans text-gray-400 leading-relaxed block">
                  {cert.highlight}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
