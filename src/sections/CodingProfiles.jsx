import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces, SiHackerrank } from 'react-icons/si';

export default function CodingProfiles() {
  const profiles = [
    {
      name: 'LeetCode',
      icon: <SiLeetcode className="text-yellow-500" />,
      url: 'https://leetcode.com/u/jayasai2024/',
      stats: [
        { label: 'Solved', value: '200+' },
        { label: 'Contest Rating', value: '1666' },
        { label: 'Max Streak', value: '50d' }
      ],
      desc: 'Active solver specializing in algorithms, data structures, and dynamic programming contests.'
    },
    {
      name: 'GitHub',
      icon: <FaGithub className="text-white" />,
      url: 'https://github.com/Sai-050',
      stats: [
        { label: 'Repositories', value: '20+' },
        { label: 'Contributions', value: '70+' },
      ],
      desc: 'Host repository for full-stack React projects, machine learning scripts, and cloud templates.'
    },
    {
      name: 'CodeChef',
      icon: <SiCodechef className="text-amber-700" />,
      url: 'https://www.codechef.com/users/jayasai2024',
      stats: [
        { label: 'Stars', value: '2 ★' },
        { label: 'Rating', value: '1440' },
        { label: 'Global Rank', value: '35589' }
      ],
      desc: 'Participates in weekly Division 2 rated challenges and algorithmic optimizations.'
    }
  ];

  return (
    <section id="coding" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Coding <span className="text-cyan-accent">Profiles</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`glassmorphism-card p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.02] duration-300 ${
                index === 3 || index === 4 ? 'lg:col-span-1 md:col-span-1' : ''
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="text-3xl">
                      {profile.icon}
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white">
                      {profile.name}
                    </h3>
                  </div>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-cyan-accent hover:border-cyan-accent transition-colors duration-300"
                  >
                    <FaExternalLinkAlt size={12} />
                  </a>
                </div>

                <p className="text-xs md:text-sm text-gray-400 font-sans mb-6 leading-relaxed">
                  {profile.desc}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 border-t border-gray-900 pt-4 mt-auto">
                {profile.stats.map((s, idx) => (
                  <div key={idx} className="text-center">
                    <span className="text-xs text-gray-500 font-heading block mb-1">
                      {s.label}
                    </span>
                    <span className="text-sm font-heading font-bold text-cyan-accent">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
