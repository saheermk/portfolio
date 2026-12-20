'use client';
import React, { useEffect, useState } from 'react';
import { type Article, normalTextToHtml, sanitizeHtml } from '../utils/articleFormat';
import { ProfessionWebsiteArticle } from './ProfessionWebsiteArticle';
import { PROFESSION_ARTICLES, ALL_PROFESSION_ARTICLES } from '../data/professionArticles';
import { ShareButton } from './ShareButton';
import { BlogDetailSkeleton } from './Skeletons';

interface BlogDetailProps {
  slug: string;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ slug }) => {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  const [resolvedSlug, setResolvedSlug] = useState(slug);
  const isFeaturedGuide = resolvedSlug === 'why-professionals-need-a-website';
  const professionGuide = PROFESSION_ARTICLES[resolvedSlug];

  useEffect(() => {
    const pathSlug = window.location.pathname.replace(/^\/blog\//, '').replace(/\/$/, '');
    const activeSlug = pathSlug || slug;
    setResolvedSlug(activeSlug);
    window.scrollTo(0, 0);
    if (activeSlug === 'why-professionals-need-a-website') {
      document.title = 'Why Every Professional Needs a Website in 2026 | Saheer MK';
      setLoading(false);
      return;
    }
    if (PROFESSION_ARTICLES[activeSlug]) {
      document.title = PROFESSION_ARTICLES[activeSlug].metaTitle;
      setLoading(false);
      return;
    }
    fetch(`/api/articles?slug=${encodeURIComponent(activeSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.title) {
          setArticle(data);
          document.title = `${data.title} | Saheer MK`;
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc && data.excerpt) {
            metaDesc.setAttribute('content', data.excerpt);
          }
          let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
          if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
          }
          canonical.href = `https://saheermk.pages.dev/blog/${data.slug}`;

          const scriptId = 'blog-posting-jsonld';
          let script = document.getElementById(scriptId) as HTMLScriptElement | null;
          if (!script) {
            script = document.createElement('script');
            script.id = scriptId;
            script.type = 'application/ld+json';
            document.head.appendChild(script);
          }
          script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: data.title,
            description: data.excerpt,
            datePublished: data.created_at,
            dateModified: data.updated_at || data.created_at,
            author: { '@type': 'Person', name: 'Saheer MK' },
            url: `https://saheermk.pages.dev/blog/${data.slug}`,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  const renderedHtml = article
    ? sanitizeHtml(
        article.content_mode === 'html'
          ? article.content
          : normalTextToHtml(article.content)
      )
    : '';

  return (
    <div className="min-h-screen bg-blackbg text-offwhite font-sans selection:bg-accent selection:text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-blackbg/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="/blog"
            className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite/70 hover:text-accent transition-colors"
          >
            ← All Articles
          </a>
          <div className="flex items-center gap-4">
            <ShareButton url={`/blog/${resolvedSlug}`} title={professionGuide?.title || article?.title || 'Blog Article'} />
            <a
              href="/"
              className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite hover:text-accent transition-colors"
            >
              Saheer MK
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        {loading ? (
          <BlogDetailSkeleton />
        ) : isFeaturedGuide ? (
          <article className="space-y-8">
            <div className="space-y-4 border-b border-white/10 pb-8">
              <div className="flex items-center gap-3 text-xs font-mono text-accent">
                <span>FEATURED GUIDE</span>
                <span>•</span>
                <span>DIGITAL MARKETERS • DESIGNERS • VIDEO EDITORS</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-offwhite leading-tight">
                Why Every Professional Needs a Website in 2026
              </h1>
            </div>
            <ProfessionWebsiteArticle />
          </article>
        ) : professionGuide ? (
          <article className="space-y-8">
            <div className="space-y-4 border-b border-white/10 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-accent">
                <span>{professionGuide.profession.toUpperCase()}</span>
                {professionGuide.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-sm text-offwhite/70">
                    {t}
                  </span>
                ))}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-offwhite leading-tight">
                {professionGuide.title}
              </h1>
            </div>
            <div className="space-y-8 text-offwhite/85 leading-relaxed">
              {professionGuide.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="font-serif text-2xl text-offwhite">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
            <div className="border-t border-white/10 pt-8 space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">More Profession Guides</p>
              <div className="flex flex-wrap gap-2">
                <a href="/blog/why-professionals-need-a-website" className="px-3 py-1.5 text-xs font-mono border border-white/15 rounded-sm hover:border-accent">
                  Main Overview Guide
                </a>
                {ALL_PROFESSION_ARTICLES.filter((a) => a.slug !== professionGuide.slug).map((a) => (
                  <a key={a.slug} href={`/blog/${a.slug}`} className="px-3 py-1.5 text-xs font-mono border border-white/15 rounded-sm hover:border-accent">
                    {a.profession}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ) : !article ? (
          <div className="space-y-4">
            <h1 className="font-serif text-3xl text-offwhite">Article not found</h1>
            <a href="/blog" className="text-accent font-mono text-xs uppercase underline">
              Back to Blog
            </a>
          </div>
        ) : (
          <article className="space-y-8">
            <div className="space-y-4 border-b border-white/10 pb-8">
              <div className="flex items-center gap-3 text-xs font-mono text-offwhite/50">
                <span>{new Date(article.created_at).toLocaleDateString()}</span>
                {article.tags?.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-sm text-offwhite/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-offwhite leading-tight">
                {article.title}
              </h1>
              {article.cover_image && (
                <img
                  src={article.cover_image}
                  alt={article.title}
                  className="w-full max-h-96 object-cover rounded-sm border border-white/10 mt-4"
                />
              )}
            </div>

            <div
              className="prose prose-invert max-w-none space-y-4 text-offwhite/85 leading-relaxed [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:text-offwhite [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-offwhite [&_h2]:mt-8 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-offwhite [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-accent [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />
          </article>
        )}
      </main>
    </div>
  );
};
