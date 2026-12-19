'use client';
import { motion } from 'framer-motion';
import { ALL_PROFESSION_ARTICLES } from '../data/professionArticles';

const COMPARISON_METRICS = [
  { label: 'Client Trust & Credibility', socialOnly: 42, withWebsite: 91 },
  { label: 'High-Ticket Lead Conversion', socialOnly: 28, withWebsite: 78 },
  { label: 'Google & AI Search Visibility', socialOnly: 18, withWebsite: 89 },
  { label: 'Portfolio Control & Speed', socialOnly: 35, withWebsite: 96 },
];

const PROFESSIONS = [
  {
    title: '1. Digital Marketers & SEO Specialists',
    points: [
      'A digital marketer without a website is like a mechanic with a broken car. Clients judge your SEO, copywriting, and conversion skills by your own site first.',
      'Your website lets you publish case studies with real metrics (ROAS, organic traffic growth, keyword rankings), host lead-capture funnels, and rank for local queries like "Freelance Digital Marketer in Dubai" or "Calicut".',
      'Instead of sending prospects to a messy Instagram grid, you send them to a fast landing page with testimonials, service packages, and a direct booking form.',
    ],
  },
  {
    title: '2. Graphic Designers & Brand Identity Creators',
    points: [
      'Instagram compresses your artwork and crops your layouts into squares. A custom portfolio website showcases typography, brand guidelines, packaging mockups, and before/after transformations in full resolution.',
      'Clients hiring for brand identity want to see your design thinking—the brief, the concept, and the final system—not just a single image.',
      'A clean website also lets you sell design templates, brand kits, or collect structured project briefs automatically.',
    ],
  },
  {
    title: '3. Video Editors & Motion Designers',
    points: [
      'Reels and YouTube Shorts are great for discovery, but serious clients (agencies, YouTubers, commercial brands) want a distraction-free showreel page.',
      'On a dedicated website, you can categorize your work (Commercials, YouTube Retention Edits, Motion Graphics, Color Grading) with fast-loading video embeds and clear turnaround/pricing tiers.',
      'You never lose a client to a competitor’s suggested video in the sidebar.',
    ],
  },
  {
    title: '4. Photographers, Videographers & Content Creators',
    points: [
      'Social algorithms decide who sees your photos—and tomorrow your reach can drop 70%. Your website is an owned asset that ranks on Google Images and local search.',
      'You can deliver private client galleries, display high-res nature or wedding portfolios, and capture event inquiries directly.',
    ],
  },
  {
    title: '5. Freelance Developers, Consultants & Local Businesses',
    points: [
      'Whether you are a full stack developer, a fitness coach, a clinic, or an academy in Kerala or Dubai, people Google your name before they pay you.',
      'Having fast, structured pages with schema markup (JSON-LD) ensures both Google and AI search engines (ChatGPT, Perplexity, Gemini) cite your services accurately.',
    ],
  },
];

export const ProfessionWebsiteArticle = () => {
  return (
    <div className="space-y-12 text-offwhite/85 leading-relaxed">
      <p className="text-lg text-offwhite/90">
        Relying only on Instagram, LinkedIn, or Behance means building your career on rented land. Algorithms change, accounts get restricted, and prospects get distracted. Here is why every modern creative and service professional needs an owned, fast website in 2026—backed by real conversion data.
      </p>

      {/* Animated Comparison Chart */}
      <div className="p-6 md:p-8 border border-white/10 bg-white/[0.02] rounded-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Impact Breakdown
            </p>
            <h2 className="font-serif text-2xl text-offwhite mt-1">
              Social Media Only vs. Owned Portfolio Website
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-offwhite/60">
              <span className="w-2.5 h-2.5 rounded-full bg-white/25 inline-block" /> Social Only
            </span>
            <span className="flex items-center gap-1.5 text-accent">
              <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" /> With Website
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {COMPARISON_METRICS.map((m, idx) => (
            <div key={m.label} className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-offwhite/90">{m.label}</span>
                <span className="text-accent">
                  {m.socialOnly}% → {m.withWebsite}%
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.socialOnly}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.1 }}
                    className="h-full bg-white/25 rounded-full"
                  />
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.withWebsite}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: idx * 0.1 + 0.15 }}
                    className="h-full bg-accent rounded-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animated SVG Growth Curve */}
      <div className="p-6 md:p-8 border border-white/10 bg-white/[0.02] rounded-sm space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          12-Month Discovery Curve
        </p>
        <h2 className="font-serif text-2xl text-offwhite">
          Compounding SEO Traffic vs. Short-Lived Social Posts
        </h2>
        <p className="text-sm text-offwhite/70">
          A social post peaks in 24–48 hours. An SEO-optimized portfolio and blog compound month after month.
        </p>
        <div className="w-full overflow-hidden pt-2">
          <svg viewBox="0 0 600 180" className="w-full h-44">
            <line x1="20" y1="150" x2="580" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="20" y1="20" x2="20" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            {/* Flat/volatile social curve */}
            <motion.path
              d="M 20 120 Q 100 80, 180 125 T 340 115 T 500 130 L 580 125"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
            {/* Compounding SEO website curve */}
            <motion.path
              d="M 20 142 Q 160 135, 280 105 T 450 55 T 580 22"
              fill="none"
              stroke="#ff5e1a"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.2 }}
            />
            <text x="430" y="32" fill="#ff5e1a" fontSize="11" fontFamily="monospace">
              Website + SEO
            </text>
            <text x="430" y="142" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="monospace">
              Social Media Only
            </text>
          </svg>
        </div>
      </div>

      {/* Profession-by-Profession Breakdown */}
      <div className="space-y-8">
        {PROFESSIONS.map((prof) => (
          <section key={prof.title} className="space-y-3 border-l-2 border-accent/60 pl-5">
            <h2 className="font-serif text-2xl text-offwhite">{prof.title}</h2>
            {prof.points.map((pt, i) => (
              <p key={i} className="text-offwhite/80">
                {pt}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Deep-Dive Guides by Profession (Internal Anchor Links for SEO) */}
      <div className="p-6 border border-white/10 bg-white/[0.02] rounded-sm space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Read the Full Guide for Your Profession
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {ALL_PROFESSION_ARTICLES.map((art) => (
            <a
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="p-4 border border-white/10 hover:border-accent/60 rounded-sm transition-colors block space-y-1"
            >
              <div className="font-mono text-[11px] text-accent uppercase">{art.profession}</div>
              <div className="font-serif text-lg text-offwhite">{art.title}</div>
            </a>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="p-6 md:p-8 border border-accent/40 bg-accent/5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl text-offwhite">
            Ready to build your own fast, SEO-ready website?
          </h3>
          <p className="text-sm text-offwhite/70 mt-1">
            I build custom, affordable portfolio and business websites with React, Next.js, and Django.
          </p>
        </div>
        <a
          href="/#contact"
          className="px-6 py-3 bg-accent text-white font-mono text-xs uppercase tracking-widest rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          Start a Project
        </a>
      </div>
    </div>
  );
};
