interface Env {
  DB: D1Database;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");

  try {
    if (slug) {
      const article = await env.DB.prepare(
        "SELECT id, slug, title, excerpt, content, content_mode, cover_image, tags_json, published, created_at, updated_at FROM articles WHERE slug = ? AND published = 1"
      )
        .bind(slug)
        .first<any>();

      if (!article) {
        return new Response(JSON.stringify({ error: "Article not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(
        JSON.stringify({
          ...article,
          tags: JSON.parse(article.tags_json || "[]"),
          published: Boolean(article.published),
        }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    const { results } = await env.DB.prepare(
      "SELECT id, slug, title, excerpt, content, content_mode, cover_image, tags_json, published, created_at, updated_at FROM articles WHERE published = 1 ORDER BY created_at DESC"
    ).all<any>();

    const articles = (results || []).map((a) => ({
      ...a,
      tags: JSON.parse(a.tags_json || "[]"),
      published: Boolean(a.published),
    }));

    return new Response(JSON.stringify(articles), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
