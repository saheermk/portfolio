'use client';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ALL_LOCATIONS } from '../data/locations';
import { ScrollReveal } from './ScrollReveal';

const STACK_METRICS = [
  { name: 'React & Next.js', level: 95 },
  { name: 'TypeScript', level: 92 },
  { name: 'Python & Django', level: 90 },
  { name: 'Kotlin (Android)', level: 86 },
  { name: 'Tailwind CSS & UI', level: 95 },
  { name: 'PostgreSQL & Cloudflare D1', level: 88 },
];

export const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      'About Saheer MK | Best & Affordable Freelance Full Stack Developer in Kerala, Dubai & India';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Learn about Saheer MK—a final-year BCA student at Sreenarayanaguru Open University, Steyp full stack developer, and freelance software engineer serving Dubai, UAE, Kerala, Malappuram, Manjeri, Anakkayam, Perinthalmanna, Pandikkad, Calicut, Kochi, and India.'
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://saheermk.pages.dev/about';

    const scriptId = 'about-person-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Saheer MK',
      jobTitle: 'Freelance Full Stack & Software Developer',
      url: 'https://saheermk.pages.dev/about',
      alumniOf: 'Sreenarayanaguru Open University',
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'Python',
        'Django',
        'Kotlin',
        'Android Development',
        'Full Stack Web Development',
      ],
      areaServed: ALL_LOCATIONS.map((l) => `${l.city}, ${l.country}`),
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-blackbg text-offwhite font-sans selection:bg-accent selection:text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-blackbg/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="/"
            className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite hover:text-accent transition-colors"
          >
            Saheer MK
          </a>
          <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-offwhite/70">
            <a href="/" className="hover:text-offwhite transition-colors">
              Home
            </a>
            <a href="/projects" className="hover:text-offwhite transition-colors">
              Projects
            </a>
            <a href="/blog" className="hover:text-offwhite transition-colors">
              Blog
            </a>
            <a
              href="/#contact"
              className="px-3 py-1.5 border border-accent/60 text-accent hover:bg-accent hover:text-white transition-colors rounded-sm"
            >
              Hire Me
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-20">
        {/* Hero */}
        <section className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              About Saheer MK • Freelance Full Stack &amp; Software Developer
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-offwhite leading-[1.08]">
              I build things that actually work.
            </h1>
            <p className="text-lg text-offwhite/80 leading-relaxed">
              I&apos;m <strong className="text-white">Saheer MK</strong>, a final-year BCA student at Sreenarayanaguru Open University and a freelance full stack developer from Kerala, India. I&apos;m also studying full stack development at Steyp.
            </p>
            <p className="text-base text-offwhite/70 leading-relaxed">
              I take on real client projects and lead a small dev team. My main stack is Python, Django, React, TypeScript, Next.js, and Kotlin. Outside of code, I run a nature photography page and make Malayalam content on YouTube.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-center">
            <img
              src="/avatar.webp"
              alt="Saheer MK — Freelance Full Stack Developer"
              className="w-52 h-52 rounded-full border-2 border-accent/50 object-cover shadow-2xl"
            />
          </div>
        </section>

        {/* Proficiency */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Core Stack
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                Web, Mobile &amp; Backend Engineering
              </h2>
              <p className="text-sm text-offwhite/70 leading-relaxed">
                Web apps, dashboards, landing pages, client websites, internal tools, and Android apps—built to load fast and stay maintainable.
              </p>
            </div>
            <div className="md:col-span-7 space-y-4">
              {STACK_METRICS.map((item, idx) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-offwhite/90">{item.name}</span>
                    <span className="text-accent">{item.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: idx * 0.08 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Service Areas & Local SEO */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                Service Areas
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                Best &amp; Affordable Full Stack Developer Across Regions
              </h2>
              <p className="text-sm text-offwhite/70 mt-2 max-w-3xl">
                Whether you are looking for an affordable freelance software developer in Malappuram, Manjeri, Anakkayam, Perinthalmanna, Pandikkad, Calicut, Kochi, or a premium React &amp; Django developer in Dubai, UAE, or India—explore dedicated service pages below:
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_LOCATIONS.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/${loc.slug}`}
                  className="p-5 border border-white/10 bg-white/[0.02] hover:border-accent/60 transition-colors rounded-sm space-y-1.5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
                    {loc.region}
                  </div>
                  <h3 className="font-serif text-xl text-offwhite">{loc.primaryKeyword}</h3>
                  <p className="text-xs text-offwhite/60 line-clamp-2">{loc.heroSubheadline}</p>
                </a>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </main>
    </div>
  );
};
