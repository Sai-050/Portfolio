import React, { useState, useEffect } from 'react';
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces, SiHackerrank } from 'react-icons/si';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-900 bg-[#030014]/60 backdrop-blur-md py-12 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        
        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs md:text-sm font-heading font-medium text-gray-400 hover:text-cyan-accent transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          {[
            { icon: <FaGithub size={18} />, url: 'https://github.com' },
            { icon: <FaLinkedin size={18} />, url: 'https://linkedin.com' },
            { icon: <FaEnvelope size={18} />, url: 'mailto:jayasaicmrec@gmail.com' },
            { icon: <SiLeetcode size={18} />, url: 'https://leetcode.com' },
            { icon: <SiCodechef size={18} />, url: 'https://codechef.com' },
            { icon: <SiCodeforces size={18} />, url: 'https://codeforces.com' },
            { icon: <SiHackerrank size={18} />, url: 'https://hackerrank.com' }
          ].map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-gray-900 bg-gray-950/40 text-gray-500 hover:text-cyan-accent hover:border-cyan-accent/30 flex items-center justify-center transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-xs md:text-sm text-gray-500 font-sans tracking-wide">
            &copy; {currentYear} Jaya Sai. Crafted with passion and innovation.
          </p>
        </div>
      </div>

      {/* Floating Back To Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-accent to-purple-accent text-white flex items-center justify-center hover:scale-115 transition-transform duration-300 shadow-lg shadow-cyan-accent/20 cursor-pointer focus:outline-none"
          aria-label="Back to Top"
        >
          <FaArrowUp size={16} />
        </button>
      )}
    </footer>
  );
}
