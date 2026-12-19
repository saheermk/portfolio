'use client';
import React, { useEffect, useState } from 'react';
import { LOCATION_PAGES, ALL_LOCATIONS } from '../data/locations';
import { ScrollReveal } from './ScrollReveal';

interface LocationSEOPageProps {
  slug: string;
}

const SERVICES = [
  {
    title: 'Full Stack Web Development',
    desc: 'High-performance web applications built with React, TypeScript, Tailwind CSS, and Django.',
  },
  {
    title: 'Mobile App Development',
    desc: 'Cross-platform React Native and native Android (Kotlin / Jetpack Compose) applications.',
  },
  {
    title: 'Backend & REST APIs',
    desc: 'Scalable Python, Django, and Cloudflare Workers APIs backed by PostgreSQL and D1.',
  },
  {
    title: 'Technical SEO & Performance',
    desc: 'Core Web Vitals optimization, semantic HTML, structured JSON-LD data, and fast edge delivery.',
  },
  {
    title: 'UI/UX & Motion Engineering',
    desc: 'Clean, responsive interfaces with Framer Motion animations and accessible design systems.',
  },
  {
    title: 'Cloud & Edge Deployment',
    desc: 'Zero-downtime deployments on Cloudflare Pages, Vercel, and automated CI/CD pipelines.',
  },
];

const PROFICIENCY = [
  { label: 'React & TypeScript', value: 94 },
  { label: 'Django & Python', value: 90 },
  { label: 'Tailwind CSS & UI Systems', value: 95 },
  { label: 'React Native & Kotlin', value: 85 },
  { label: 'PostgreSQL & Cloudflare D1', value: 88 },
  { label: 'Technical SEO & Performance', value: 89 },
];

export const LocationSEOPage: React.FC<LocationSEOPageProps> = ({ slug }) => {
  const data = LOCATION_PAGES[slug] || LOCATION_PAGES.dubai;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = data.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', data.metaDescription);
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://saheermk.pages.dev/${data.slug}`;

    // Inject JSON-LD structured data for Local/ProfessionalService SEO
    const scriptId = 'location-seo-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: `Saheer MK — ${data.primaryKeyword}`,
      description: data.metaDescription,
      areaServed: {
        '@type': 'Place',
        name: `${data.city}, ${data.country}`,
      },
      url: `https://saheermk.pages.dev/${data.slug}`,
      provider: {
        '@type': 'Person',
        name: 'Saheer MK',
        jobTitle: 'Full Stack Developer',
        url: 'https://saheermk.pages.dev/',
      },
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [data]);

  return (
    <div className="min-h-screen bg-blackbg text-offwhite font-sans selection:bg-accent selection:text-white">
      {/* Top Bar */}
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

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-24">
        {/* Hero */}
        <section className="space-y-6 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            {data.region} • {data.primaryKeyword}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-offwhite">
            {data.heroHeadline}
          </h1>
          <p className="text-lg md:text-xl text-offwhite/75 leading-relaxed max-w-2xl">
            {data.heroSubheadline}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="/#contact"
              className="px-6 py-3 bg-accent text-white font-mono text-xs uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm"
            >
              Let&apos;s Connect
            </a>
            <a
              href="/projects"
              className="px-6 py-3 border border-white/20 text-offwhite font-mono text-xs uppercase tracking-widest hover:border-white/50 transition-colors rounded-sm"
            >
              View Projects
            </a>
          </div>
          <div className="flex flex-wrap gap-2 pt-4">
            {data.secondaryKeywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 text-[11px] font-mono bg-white/5 border border-white/10 text-offwhite/60 rounded-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* About */}
        <ScrollReveal>
          <section className="grid md:grid-cols-12 gap-8 border-t border-white/10 pt-14">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                About Me
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                {data.primaryKeyword}
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4 text-offwhite/80 leading-relaxed">
              <p>{data.aboutIntro}</p>
              <p>
                From architecture and database design to responsive UI and edge deployment, I build software that is fast, accessible, and engineered for long-term growth.
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* Services */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                Services in {data.city}
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                Full Stack Engineering Services
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((srv) => (
                <div
                  key={srv.title}
                  className="p-6 border border-white/10 bg-white/[0.02] hover:border-accent/50 transition-colors rounded-sm space-y-3"
                >
                  <h3 className="font-serif text-xl text-offwhite">{srv.title}</h3>
                  <p className="text-sm text-offwhite/70 leading-relaxed">{srv.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Proficiency & Stats */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Proficiency Level
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                Technical Stack &amp; Expertise
              </h2>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 border border-white/10 rounded-sm">
                  <div className="font-serif text-2xl text-accent">15+</div>
                  <div className="font-mono text-[11px] text-offwhite/60 uppercase mt-1">
                    Projects
                  </div>
                </div>
                <div className="p-4 border border-white/10 rounded-sm">
                  <div className="font-serif text-2xl text-accent">10+</div>
                  <div className="font-mono text-[11px] text-offwhite/60 uppercase mt-1">
                    Core Tools
                  </div>
                </div>
                <div className="p-4 border border-white/10 rounded-sm">
                  <div className="font-serif text-2xl text-accent">100%</div>
                  <div className="font-mono text-[11px] text-offwhite/60 uppercase mt-1">
                    Delivery
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-7 space-y-4">
              {PROFICIENCY.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-offwhite/90">{item.label}</span>
                    <span className="text-accent">{item.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Why Important SEO Content */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 max-w-4xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Local Expertise
            </p>
            <h2 className="font-serif text-3xl text-offwhite">
              {data.whyImportantTitle}
            </h2>
            <div className="space-y-4 text-offwhite/80 leading-relaxed">
              {data.whyImportantParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* FAQ */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 max-w-4xl space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                FAQ
              </p>
              <h2 className="font-serif text-3xl text-offwhite">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3">
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-white/10 rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-medium text-offwhite hover:bg-white/[0.02] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="font-mono text-accent text-sm ml-4">
                      {openFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-offwhite/75 leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Other Locations Internal Linking for SEO */}
        <ScrollReveal>
          <section className="border-t border-white/10 pt-14 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                Service Areas
              </p>
              <h2 className="font-serif text-2xl text-offwhite">
                Full Stack Development Across Regions
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {ALL_LOCATIONS.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/${loc.slug}`}
                  className={`px-3.5 py-2 text-xs font-mono border rounded-sm transition-colors ${
                    loc.slug === data.slug
                      ? 'border-accent text-accent bg-accent/10'
                      : 'border-white/10 text-offwhite/70 hover:border-white/30 hover:text-offwhite'
                  }`}
                >
                  {loc.city}
                </a>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </main>

      <footer className="border-t border-white/10 py-8 px-6 text-center text-xs font-mono text-offwhite/50">
        © {new Date().getFullYear()} Saheer MK • {data.primaryKeyword}
      </footer>
    </div>
  );
};
