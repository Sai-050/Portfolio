import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGraduationCap, FaTrophy, FaCertificate, FaRobot } from 'react-icons/fa';

function CountUp({ end, duration = 2, suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const endVal = parseFloat(end);
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad formula
      const current = endVal * (progress * (2 - progress));

      setCount(current);

      if (frame < totalFrames) {
        requestAnimationFrame(counter);
      } else {
        setCount(endVal);
      }
    };

    requestAnimationFrame(counter);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const stats = [
    {
      icon: <FaGraduationCap size={28} className="text-cyan-accent" />,
      title: 'Current CGPA',
      value: '8.85',
      decimals: 2,
      suffix: ' / 10',
      desc: 'Academics at CMREC IT'
    },
    {
      icon: <FaTrophy size={28} className="text-purple-accent" />,
      title: 'Coding Rank',
      value: '2752',
      decimals: 0,
      suffix: '',
      desc: 'Among 56,591 participants'
    },
    {
      icon: <FaCertificate size={28} className="text-cyan-accent" />,
      title: 'Industry Credentials',
      value: '4',
      decimals: 0,
      suffix: '+',
      desc: 'Salesforce, Oracle, GCP'
    },
    {
      icon: <FaRobot size={28} className="text-purple-accent" />,
      title: 'AI Projects',
      value: '5',
      decimals: 0,
      suffix: '+',
      desc: 'Developed & Implemented'
    }
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden bg-gray-950/20">
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-purple-accent/5 -z-20 filter blur-[120px]" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glassmorphism-card p-8 rounded-2xl flex flex-col items-center text-center relative group"
            >
              {/* Spinning background glow */}
              <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-r from-cyan-accent/5 to-purple-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center mb-6 shadow-md">
                {stat.icon}
              </div>

              {/* Value Counter */}
              <span className="text-4xl font-heading font-bold text-white mb-2 tracking-tight">
                <CountUp end={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </span>

              {/* Label */}
              <h3 className="text-sm font-heading font-semibold text-gray-300 uppercase tracking-wider mb-2">
                {stat.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-500 font-sans">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
