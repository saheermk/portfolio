interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { results } = await context.env.DB.prepare(
      "SELECT key, value FROM site_config"
    ).all();
    
    const config: Record<string, string> = {};
    results.forEach((row: any) => {
      config[row.key] = row.value;
    });
    
    // Construct the structured config object expected by frontend components
    const mappedConfig = {
      name: config.name || "Saheer MK",
      shortName: config.shortName || "Saheer",
      role: config.role || "Full Stack Developer",
      email: config.email || "saheeermk@gmail.com",
      cvUrl: "/api/cv",
      hasCustomCv: !!config.cv_file_base64,
      links: {
        github: config.github || "https://github.com/saheermk",
        linkedin: config.linkedin || "https://linkedin.com/in/saheermk"
      },
      seo: {
        title: config.seo_title || "Saheer MK | Full Stack Developer | React, Django & React Native",
        description: config.seo_description || "Saheer MK is a freelance full stack developer from Kerala, India. Works with React, Django, TypeScript, and React Native to build web and mobile apps.",
        url: config.seo_url || "https://saheermk.pages.dev/"
      },
      hero: {
        intro: config.hero_intro || "I'm a freelance full stack developer from Kerala, India. I build web apps and Android apps that load fast, are easy to maintain, and don't fall apart later.",
        stackNote: config.hero_stack_note || "I mostly work with React and Next.js on the frontend, Django on the backend, and TypeScript throughout. For Android, I use Kotlin. Landing pages, dashboards, full platforms, whatever the project needs."
      },
      about: {
        heading: config.about_heading || "I build things that actually work.",
        bio1: config.about_bio1 || "I'm Saheer MK, a final-year BCA student at Sreenarayanaguru Open University and a freelance full stack developer from Kerala, India. I'm also studying full stack development at Steyp.",
        bio2: config.about_bio2 || "I take on real client projects and lead a small dev team. My main stack is Python, Django, React, TypeScript, Next.js, and Kotlin. I like code that's straightforward to maintain and doesn't break when you look at it wrong.",
        bio3: config.about_bio3 || "Outside of code, I run a nature photography page and make Malayalam content on YouTube.",
        whatIBuild: config.about_what_i_build || "Web apps, dashboards, landing pages, client websites, internal tools, and Android apps."
      }
    };
    
    return new Response(JSON.stringify(mappedConfig), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
