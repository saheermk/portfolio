'use client';
import { useState, useEffect } from 'react';
import { Parallax } from '../components/Parallax';
import { ScrollReveal } from '../components/ScrollReveal';

const STATIC_SKILLS = [
  'React', 'React Native', 'TypeScript', 'Django', 'Python', 'Tailwind CSS',
  'Framer Motion', 'REST APIs', 'PostgreSQL', 'Cloudflare Pages', 'Git / GitHub',
  'Kotlin', 'Jetpack Compose', 'Vite'
];

import { siteConfig as fallbackConfig } from '../config/site';

interface AboutProps {
  config: {
    name: string;
    shortName: string;
    role: string;
    about?: {
      heading?: string;
      bio1?: string;
      bio2?: string;
      bio3?: string;
      whatIBuild?: string;
    };
  };
}

export const About = ({ config }: AboutProps) => {
  const [skillsList, setSkillsList] = useState(STATIC_SKILLS);

  useEffect(() => {
    fetch('/api/skills')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('API fetch failed');
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSkillsList(data);
        }
      })
      .catch(() => {
        // Fallback silently to static list
        console.log('Dynamic skills unavailable; using static fallback.');
      });
  }, []);

  return (
    <section id="about" className="py-24 px-6 md:px-16 lg:px-24 bg-blackbg relative z-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        
        <div className="flex-1">
          <Parallax offset={40} clampInitial>
            {/* Section label */}
            <ScrollReveal delay={0}>
              <div className="flex flex-col gap-2 mb-8">
                <p className="font-mono text-accent text-xs uppercase tracking-widest font-bold">About</p>
                <h2 className="font-black text-5xl md:text-[60px] leading-[1.1] font-impact text-offwhite uppercase tracking-tight">
                  {config.about?.heading || fallbackConfig.about.heading}
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Bio paragraphs — each fades up with stagger */}
            <div className="flex flex-col gap-6 text-gray-400 font-sans text-lg leading-relaxed">
              <ScrollReveal delay={0.1}>
                <p>{config.about?.bio1 || fallbackConfig.about.bio1}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p>{config.about?.bio2 || fallbackConfig.about.bio2}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p>{config.about?.bio3 || fallbackConfig.about.bio3}</p>
              </ScrollReveal>
            </div>
          </Parallax>
        </div>

        <div className="flex-1 flex flex-col gap-12">
          {/* "What I build" — slides in from right */}
          <Parallax offset={60} clampInitial>
            <ScrollReveal direction="right" distance={60}>
              <div className="flex flex-col gap-6">
                <h3 className="font-mono text-white text-lg uppercase tracking-widest border-b border-white/20 pb-4">
                  What I build
                </h3>
                <p className="text-gray-400 leading-relaxed font-sans text-lg">
                  {config.about?.whatIBuild || fallbackConfig.about.whatIBuild}
                </p>
              </div>
            </ScrollReveal>
          </Parallax>

          {/* "Tools of the trade" — slides in from right */}
          <Parallax offset={80} clampInitial>
            <ScrollReveal direction="right" distance={60} delay={0.1}>
              <div className="flex flex-col gap-6">
                <h3 className="font-mono text-white text-lg uppercase tracking-widest border-b border-white/20 pb-4">
                  Tools of the trade
                </h3>
                <div className="flex flex-wrap gap-3 mt-2">
                  {skillsList.map((skill, index) => (
                    <ScrollReveal
                      key={skill}
                      delay={index * 0.04}
                      distance={20}
                      duration={0.4}
                    >
                      <div
                        className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300 font-mono text-xs tracking-wider hover:border-accent hover:text-accent transition-colors cursor-default"
                      >
                        {skill}
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </Parallax>
        </div>

      </div>
    </section>
  );
};
