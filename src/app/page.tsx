'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { About } from '../sections/About';
import { Projects } from '../sections/Projects';
import { Contact } from '../sections/Contact';
import { CursorSpotlight } from '../components/CursorSpotlight';
import { siteConfig as staticConfig } from '../config/site';

const Hero = dynamic(() => import('../sections/Hero').then((m) => m.Hero), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-blackbg" />,
});

export default function HomePage() {
  const [siteConfig, setSiteConfig] = useState(staticConfig);

  useEffect(() => {
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.name) setSiteConfig(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-blackbg min-h-screen text-offwhite font-sans selection:bg-accent selection:text-white">
      <CursorSpotlight />
      <Hero config={siteConfig} />
      <About config={siteConfig} />
      <Projects />
      <Contact config={siteConfig} />
    </div>
  );
}
