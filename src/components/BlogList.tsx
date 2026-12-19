'use client';
import { useEffect, useState } from 'react';
import type { Article } from '../utils/articleFormat';
import { ALL_PROFESSION_ARTICLES } from '../data/professionArticles';

export const BlogList = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Blog & Articles | Saheer MK — Full Stack Developer';
    fetch('/api/articles')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setArticles(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-blackbg text-offwhite font-sans selection:bg-accent selection:text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-blackbg/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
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
            <a href="/dubai" className="hover:text-offwhite transition-colors">
              Dubai
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24 space-y-12">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Writing &amp; Insights
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-offwhite">
            Articles &amp; Blog
          </h1>
          <p className="text-offwhite/70 max-w-2xl">
            Notes on full stack engineering, React, Django, mobile apps, and building fast products for the web.
          </p>
        </div>

        {loading ? (
          <p className="font-mono text-xs text-offwhite/50">Loading articles...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Featured Interactive Guide */}
            <a
              href="/blog/why-professionals-need-a-website"
              className="group block p-6 border border-accent/40 bg-accent/[0.04] hover:border-accent transition-colors rounded-sm space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-accent">
                <span>FEATURED GUIDE</span>
                <span>INTERACTIVE CHARTS</span>
              </div>
              <h2 className="font-serif text-2xl text-offwhite group-hover:text-accent transition-colors">
                Why Every Professional Needs a Website in 2026 (Digital Marketers, Designers, Video Editors &amp; More)
              </h2>
              <p className="text-sm text-offwhite/70 line-clamp-3 leading-relaxed">
                A data-backed breakdown of why digital marketers, graphic designers, video editors, photographers, and consultants convert more clients with an owned website.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Digital Marketing', 'Graphic Design', 'Video Editing', 'SEO'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[10px] font-mono bg-white/5 border border-white/10 text-offwhite/60 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>

            {ALL_PROFESSION_ARTICLES.map((guide) => (
              <a
                key={guide.slug}
                href={`/blog/${guide.slug}`}
                className="group block p-6 border border-white/10 bg-white/[0.02] hover:border-accent/60 transition-colors rounded-sm space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-accent">
                  <span>{guide.profession.toUpperCase()}</span>
                  <span>GUIDE</span>
                </div>
                <h2 className="font-serif text-2xl text-offwhite group-hover:text-accent transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-offwhite/70 line-clamp-3 leading-relaxed">
                  {guide.excerpt}
                </p>
              </a>
            ))}

            {articles.map((article) => (
              <a
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group block p-6 border border-white/10 bg-white/[0.02] hover:border-accent/60 transition-colors rounded-sm space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-offwhite/50">
                  <span>{new Date(article.created_at).toLocaleDateString()}</span>
                  <span className="uppercase">{article.content_mode}</span>
                </div>
                <h2 className="font-serif text-2xl text-offwhite group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-offwhite/70 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
                {article.tags && article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-mono bg-white/5 border border-white/10 text-offwhite/60 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
