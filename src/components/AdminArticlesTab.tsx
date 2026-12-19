'use client';
import React, { useState, useEffect } from 'react';
import { type Article, normalTextToHtml, sanitizeHtml } from '../utils/articleFormat';
import { ALL_PROFESSION_ARTICLES } from '../data/professionArticles';
import { ShareButton } from './ShareButton';

interface AdminArticlesTabProps {
  password: string;
  onToast: (message: string, type: 'success' | 'error') => void;
}

export const AdminArticlesTab: React.FC<AdminArticlesTabProps> = ({ password, onToast }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [contentMode, setContentMode] = useState<'normal' | 'html'>('normal');
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState('');
  const [published, setPublished] = useState(true);
  const [showPreview, setShowPreview] = useState(true);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/articles', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        const data = await res.json();
        setArticles(Array.isArray(data) ? data : []);
      }
    } catch {
      onToast('Failed to load articles', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
    setContentMode('normal');
    setCoverImage('');
    setTags('');
    setPublished(true);
    setIsEditing(false);
  };

  const startEdit = (art: Article) => {
    setEditingId(art.id);
    setTitle(art.title);
    setSlug(art.slug);
    setExcerpt(art.excerpt);
    setContent(art.content);
    setContentMode(art.content_mode || 'normal');
    setCoverImage(art.cover_image || '');
    setTags((art.tags || []).join(', '));
    setPublished(art.published);
    setIsEditing(true);
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      onToast('Image size exceeds 2MB limit', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          setCoverImage(canvas.toDataURL('image/webp', 0.85));
          onToast('Cover image converted to WebP', 'success');
        } else {
          setCoverImage(dataUrl);
          onToast('Cover image uploaded', 'success');
        }
      };
      img.onerror = () => {
        setCoverImage(dataUrl);
        onToast('Cover image uploaded', 'success');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      onToast('Title and content are required', 'error');
      return;
    }

    const payload = {
      id: editingId,
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      content,
      content_mode: contentMode,
      cover_image: coverImage.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      published,
    };

    try {
      const res = await fetch('/api/admin/articles', {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${password}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to save article');
      }

      onToast(editingId ? 'Article updated!' : 'Article published!', 'success');
      resetForm();
      fetchArticles();
    } catch (err: any) {
      onToast(err.message || 'Error saving article', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article?')) return;
    try {
      const res = await fetch(`/api/admin/articles?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        onToast('Article deleted', 'success');
        fetchArticles();
      } else {
        onToast('Failed to delete article', 'error');
      }
    } catch {
      onToast('Error deleting article', 'error');
    }
  };

  const previewHtml = sanitizeHtml(
    contentMode === 'html' ? content : normalTextToHtml(content)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl text-offwhite">Articles &amp; Blog</h2>
          <p className="text-xs font-mono text-offwhite/50 mt-1">
            Write in Normal mode or switch to HTML with live preview
          </p>
        </div>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-accent text-white font-mono text-xs uppercase tracking-widest rounded-sm hover:opacity-90 transition-opacity"
          >
            + New Article
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-5 border border-white/10 p-6 rounded-sm bg-white/[0.02]">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-offwhite/70 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Why Businesses in Dubai Need Fast React Apps"
                className="w-full px-3 py-2 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite focus:border-accent focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-offwhite/70 mb-1.5">
                Slug (optional, auto-generated)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="why-businesses-in-dubai-need-fast-react-apps"
                className="w-full px-3 py-2 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-offwhite/70 mb-1.5">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="React, Dubai, Full Stack, SEO"
                className="w-full px-3 py-2 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-offwhite/70 mb-1.5">
                Cover Image (URL or Upload WebP)
              </label>
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/avatar.webp or https://..."
                className="w-full px-3 py-2 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite focus:border-accent focus:outline-none"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="mt-2 block w-full text-xs font-mono text-offwhite/60 file:mr-3 file:py-1 file:px-3 file:rounded-sm file:border file:border-white/15 file:text-xs file:font-mono file:bg-white/5 file:text-offwhite hover:file:border-accent cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-offwhite/70 mb-1.5">
              Excerpt (optional, auto-generated from content)
            </label>
            <input
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short summary for blog list and SEO meta description..."
              className="w-full px-3 py-2 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite focus:border-accent focus:outline-none"
            />
          </div>

          {/* Blogger-style Normal / HTML Switch + Live Preview Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-offwhite/60 mr-2">Editor Mode:</span>
              <button
                type="button"
                onClick={() => setContentMode('normal')}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                  contentMode === 'normal'
                    ? 'bg-accent text-white border-accent'
                    : 'border-white/15 text-offwhite/70 hover:text-offwhite'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setContentMode('html')}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                  contentMode === 'html'
                    ? 'bg-accent text-white border-accent'
                    : 'border-white/15 text-offwhite/70 hover:text-offwhite'
                }`}
              >
                HTML
              </button>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs font-mono text-offwhite/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPreview}
                  onChange={(e) => setShowPreview(e.target.checked)}
                  className="accent-accent"
                />
                Live HTML Preview
              </label>
              <label className="flex items-center gap-2 text-xs font-mono text-offwhite/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="accent-accent"
                />
                Published
              </label>
            </div>
          </div>

          {/* Editor + Live Preview Grid */}
          <div className={`grid gap-4 ${showPreview ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
            <div>
              <label className="block text-xs font-mono text-offwhite/60 mb-1.5">
                {contentMode === 'normal'
                  ? 'Write Normal Text (# Heading, ## Subheading, - List)'
                  : 'Write Raw HTML'}
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={14}
                placeholder={
                  contentMode === 'normal'
                    ? '# My Article Heading\n\nWrite your paragraph here...\n\n- Bullet point 1\n- Bullet point 2'
                    : '<h2>My Article Heading</h2>\n<p>Write your HTML content here...</p>'
                }
                className="w-full px-3 py-2.5 bg-blackbg border border-white/15 rounded-sm text-sm font-mono text-offwhite focus:border-accent focus:outline-none"
                required
              />
            </div>

            {showPreview && (
              <div>
                <label className="block text-xs font-mono text-offwhite/60 mb-1.5">
                  Live HTML Preview
                </label>
                <div
                  className="h-[340px] overflow-y-auto p-4 bg-blackbg border border-white/15 rounded-sm text-sm text-offwhite/85 space-y-3 [&_h1]:font-serif [&_h1]:text-2xl [&_h1]:text-offwhite [&_h2]:font-serif [&_h2]:text-xl [&_h2]:text-offwhite [&_h3]:font-serif [&_h3]:text-lg [&_h3]:text-offwhite [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-accent [&_a]:underline"
                  dangerouslySetInnerHTML={{
                    __html:
                      previewHtml ||
                      '<p class="text-white/30 italic">Preview will appear here...</p>',
                  }}
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-accent text-white font-mono text-xs uppercase tracking-widest rounded-sm hover:opacity-90 transition-opacity"
            >
              {editingId ? 'Update Article' : 'Publish Article'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 border border-white/20 text-offwhite/70 font-mono text-xs uppercase tracking-widest rounded-sm hover:text-offwhite"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : loading ? (
        <p className="text-xs font-mono text-offwhite/50">Loading articles...</p>
      ) : (
        <div className="space-y-3">
          {/* Built-in Static SEO Guides */}
          {[
            {
              slug: 'why-professionals-need-a-website',
              title: 'Why Every Professional Needs a Website in 2026',
              tag: 'FEATURED GUIDE',
              excerpt:
                'A data-backed breakdown of why digital marketers, graphic designers, video editors, photographers, and consultants convert more clients with an owned website.',
              content:
                '# Why Every Professional Needs a Website in 2026\n\nRelying only on Instagram, LinkedIn, or Behance means building your career on rented land. Edit this article here to customize it in D1.',
              tags: ['Digital Marketing', 'Graphic Design', 'Video Editing', 'SEO'],
            },
            ...ALL_PROFESSION_ARTICLES.map((g) => ({
              slug: g.slug,
              title: g.title,
              tag: g.profession.toUpperCase(),
              excerpt: g.excerpt,
              content: g.sections
                .map((s) => `## ${s.heading}\n\n${s.paragraphs.join('\n\n')}`)
                .join('\n\n'),
              tags: g.tags,
            })),
          ].map((guide) => (
            <div
              key={guide.slug}
              className="p-4 border border-white/10 bg-white/[0.02] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-offwhite">{guide.title}</h3>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-accent/20 text-accent rounded-sm">
                    Built-in
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-white/5 text-offwhite/60 rounded-sm">
                    {guide.tag}
                  </span>
                </div>
                <p className="text-xs font-mono text-offwhite/50">/blog/{guide.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <ShareButton url={`/blog/${guide.slug}`} title={guide.title} />
                <a
                  href={`/blog/${guide.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 text-xs font-mono border border-white/15 text-offwhite/70 hover:text-offwhite rounded-sm"
                >
                  View
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle(guide.title);
                    setSlug(guide.slug);
                    setExcerpt(guide.excerpt);
                    setContent(guide.content);
                    setContentMode('normal');
                    setTags(guide.tags.join(', '));
                    setPublished(true);
                    setIsEditing(true);
                  }}
                  className="px-3 py-1.5 text-xs font-mono border border-white/15 text-offwhite/80 hover:border-accent hover:text-accent rounded-sm"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}

          {articles.map((art) => (
            <div
              key={art.id}
              className="p-4 border border-white/10 bg-white/[0.02] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-offwhite">{art.title}</h3>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded-sm ${
                      art.published
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-yellow-500/20 text-yellow-300'
                    }`}
                  >
                    {art.published ? 'Published' : 'Draft'}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-white/5 text-offwhite/60 rounded-sm">
                    {art.content_mode}
                  </span>
                </div>
                <p className="text-xs font-mono text-offwhite/50">/blog/{art.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <ShareButton url={`/blog/${art.slug}`} title={art.title} />
                <a
                  href={`/blog/${art.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 text-xs font-mono border border-white/15 text-offwhite/70 hover:text-offwhite rounded-sm"
                >
                  View
                </a>
                <button
                  type="button"
                  onClick={() => startEdit(art)}
                  className="px-3 py-1.5 text-xs font-mono border border-white/15 text-offwhite/80 hover:border-accent hover:text-accent rounded-sm"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(art.id)}
                  className="px-3 py-1.5 text-xs font-mono border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
