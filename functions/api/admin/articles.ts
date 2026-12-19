interface Env {
  DB: D1Database;
  ADMIN_PASSWORD?: string;
}

function verifyAuth(headers: Headers, env: Env): boolean {
  const adminPassword = env.ADMIN_PASSWORD || "admin";
  const authHeader = headers.get("Authorization");
  if (!authHeader) return false;
  const token = authHeader.replace(/^Bearer\s+/, "");
  return token === adminPassword;
}

function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const onRequest: PagesFunction<Env> = async (context) => {
  if (context.request.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  if (!verifyAuth(context.request.headers, context.env)) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { request, env } = context;
  const db = env.DB;

  try {
    if (request.method === "GET") {
      const { results } = await db
        .prepare(
          "SELECT id, slug, title, excerpt, content, content_mode, cover_image, tags_json, published, created_at, updated_at FROM articles ORDER BY created_at DESC"
        )
        .all<any>();

      const articles = (results || []).map((a) => ({
        ...a,
        tags: JSON.parse(a.tags_json || "[]"),
        published: Boolean(a.published),
      }));

      return new Response(JSON.stringify(articles), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.method === "POST") {
      const body = (await request.json()) as any;
      if (!body.title || !body.content) {
        return new Response(
          JSON.stringify({ error: "Title and content are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      let slug = body.slug ? slugify(body.slug) : slugify(body.title);
      if (!slug) slug = `article-${Date.now()}`;

      const existing = await db
        .prepare("SELECT id FROM articles WHERE slug = ?")
        .bind(slug)
        .first();
      if (existing) {
        slug = `${slug}-${Math.random().toString(36).substring(2, 6)}`;
      }

      const id = crypto.randomUUID ? crypto.randomUUID() : `art-${Date.now()}`;
      const now = new Date().toISOString();
      const tags = Array.isArray(body.tags) ? body.tags : [];
      const excerpt =
        body.excerpt?.trim() ||
        body.content.replace(/<[^>]*>/g, "").slice(0, 160).trim();

      await db
        .prepare(
          `INSERT INTO articles (id, slug, title, excerpt, content, content_mode, cover_image, tags_json, published, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          id,
          slug,
          body.title.trim(),
          excerpt,
          body.content,
          body.content_mode === "html" ? "html" : "normal",
          body.cover_image || "",
          JSON.stringify(tags),
          body.published === false ? 0 : 1,
          now,
          now
        )
        .run();

      return new Response(JSON.stringify({ success: true, id, slug }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.method === "PUT") {
      const body = (await request.json()) as any;
      if (!body.id || !body.title || !body.content) {
        return new Response(
          JSON.stringify({ error: "ID, title, and content are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      const now = new Date().toISOString();
      const slug = body.slug ? slugify(body.slug) : slugify(body.title);
      const tags = Array.isArray(body.tags) ? body.tags : [];
      const excerpt =
        body.excerpt?.trim() ||
        body.content.replace(/<[^>]*>/g, "").slice(0, 160).trim();

      await db
        .prepare(
          `UPDATE articles
           SET slug = ?, title = ?, excerpt = ?, content = ?, content_mode = ?, cover_image = ?, tags_json = ?, published = ?, updated_at = ?
           WHERE id = ?`
        )
        .bind(
          slug,
          body.title.trim(),
          excerpt,
          body.content,
          body.content_mode === "html" ? "html" : "normal",
          body.cover_image || "",
          JSON.stringify(tags),
          body.published ? 1 : 0,
          now,
          body.id
        )
        .run();

      return new Response(JSON.stringify({ success: true, id: body.id, slug }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.method === "DELETE") {
      const url = new URL(request.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return new Response(JSON.stringify({ error: "Missing id" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      await db.prepare("DELETE FROM articles WHERE id = ?").bind(id).run();
      return new Response(JSON.stringify({ success: true }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
