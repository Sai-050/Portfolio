import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaReact, FaPython, FaChartBar } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces, SiHackerrank, SiGooglecloud } from 'react-icons/si';
import avatarImg from '../assets/developer_avatar.png';
import resumePdf from '../assets/Jaya_Sai_Resume.pdf';

function TypingText({ words }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const word = words[currentWordIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === word) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className="text-cyan-accent border-r-2 border-cyan-accent/80 pr-1 select-none">
      {currentText}
    </span>
  );
}

export default function Hero() {
  const words = [
    'AI Enthusiast',
    'Cloud Engineer Aspirant',
    'Full Stack Developer',
    'Data Analyst'
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden"
    >
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-purple-accent/10 -z-20 filter blur-[100px] neon-glow-bg" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-cyan-accent/10 -z-20 filter blur-[100px] neon-glow-bg" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          <span className="text-cyan-accent font-heading font-semibold tracking-widest text-sm uppercase mb-3">
            Welcome to my space
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-2 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">Jaya Sai Marni</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-sans font-medium text-gray-300 mb-4 h-12 flex items-center">
            <span className="mr-2">I am an</span>
            <TypingText words={words} />
          </h2>
          <p className="text-base md:text-lg text-gray-400 font-sans mb-8 leading-relaxed max-w-xl">
            Information Technology undergraduate passionate about building AI-powered applications, cloud solutions, and data-driven products. Experienced in web development, machine learning, Power BI dashboards, and software engineering.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-accent to-purple-accent text-white font-semibold text-sm hover:scale-105 hover:shadow-lg hover:shadow-cyan-accent/20 transition-all duration-300"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full border border-gray-700 bg-gray-900/40 text-gray-300 font-semibold text-sm hover:border-cyan-accent hover:text-white hover:bg-cyan-accent/5 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href={resumePdf}
              download="Jaya_Sai_Resume.pdf"
              className="px-8 py-3.5 rounded-full border border-cyan-accent/30 text-cyan-accent font-semibold text-sm hover:bg-cyan-accent/5 transition-all duration-300"
            >
              Download Resume
            </a>
          </div>

          {/* Social Profiles Grid */}
          <div>
            <h3 className="text-xs uppercase font-heading tracking-widest text-gray-500 mb-4">Connect with me</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: <FaGithub size={20} />, url: 'https://github.com/Sai-050', label: 'GitHub' },
                { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/jaya-sai-marni-94b914335/', label: 'LinkedIn' },
                { icon: <FaEnvelope size={20} />, url: 'mailto:jai.jsr12345@gmail.com', label: 'Gmail' },
                { icon: <SiLeetcode size={20} />, url: 'https://leetcode.com/u/jayasai2024/', label: 'LeetCode' },
                { icon: <SiCodechef size={20} />, url: 'https://www.codechef.com/users/jayasai2024', label: 'CodeChef' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-gray-800 bg-gray-900/50 text-gray-400 hover:text-cyan-accent hover:border-cyan-accent hover:scale-110 flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Graphic Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative py-12 lg:py-0"
        >
          {/* Main Glow Circle Frame */}
          <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center">
            {/* Spinning Gradient Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-accent via-purple-accent to-pink-500 opacity-60 blur-md animate-[spin_12s_linear_infinite]" />
            <div className="absolute inset-1.5 rounded-full bg-[#030014] -z-10" />

            {/* Profile Picture */}
            <div className="relative w-[96%] h-[96%] rounded-full overflow-hidden border border-gray-800">
              <img
                src={avatarImg}
                alt="Jaya Sai Marni Profile Avatar"
                className="w-full h-full object-cover object-top grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gray-900/80 border border-cyan-accent/30 flex items-center justify-center text-cyan-accent shadow-lg shadow-cyan-accent/10"
            >
              <FaReact size={24} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute top-12 -right-6 w-12 h-12 rounded-xl bg-gray-900/80 border border-purple-accent/30 flex items-center justify-center text-purple-accent shadow-lg shadow-purple-accent/10"
            >
              <FaPython size={24} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
              className="absolute -bottom-4 left-10 w-12 h-12 rounded-xl bg-gray-900/80 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shadow-lg shadow-yellow-500/10"
            >
              <SiGooglecloud size={24} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
              className="absolute bottom-16 -right-4 w-12 h-12 rounded-xl bg-gray-900/80 border border-cyan-accent/30 flex items-center justify-center text-cyan-accent shadow-lg shadow-cyan-accent/10"
            >
              <FaChartBar size={24} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
