export interface LocationSEOData {
  slug: string;
  city: string;
  region: string;
  country: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutIntro: string;
  whyImportantTitle: string;
  whyImportantParagraphs: string[];
  faqs: { q: string; a: string }[];
}

export const LOCATION_PAGES: Record<string, LocationSEOData> = {
  dubai: {
    slug: 'dubai',
    city: 'Dubai',
    region: 'Dubai, UAE',
    country: 'United Arab Emirates',
    primaryKeyword: 'Best Freelance Full Stack Developer in Dubai',
    secondaryKeywords: [
      'Affordable Software Developer Dubai',
      'Premium Web Developer in Dubai',
      'Freelance React & Next.js Developer Dubai',
      'Django & Kotlin App Developer UAE',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Freelance Full Stack Developer in Dubai',
    metaDescription:
      'Hire Saheer MK, an affordable and reliable freelance full stack & software developer in Dubai. Premium React, Next.js, Django, and Kotlin Android apps without agency overhead.',
    heroHeadline: 'Best Freelance Full Stack Developer in Dubai',
    heroSubheadline:
      'Premium web apps, dashboards, and Android apps built at affordable freelance rates for startups and businesses in Dubai.',
    aboutIntro:
      'I am Saheer MK, a freelance software developer and full stack engineer working with clients in Dubai. I build fast React, Next.js, and Django web platforms and Kotlin Android apps—giving you agency-grade, premium software without inflated Dubai agency pricing.',
    whyImportantTitle: 'Why Hire an Affordable Freelance Software Developer in Dubai',
    whyImportantParagraphs: [
      'Most agencies in Dubai charge premium retainers for slow WordPress templates. As an independent freelance full stack developer in Dubai, I write clean, custom code with React, Next.js, TypeScript, and Django that loads fast and scales cleanly.',
      'You get direct communication, transparent pricing, and production-ready delivery—whether it is a high-converting landing page, a custom SaaS dashboard, or a native Kotlin Android app.',
    ],
    faqs: [
      {
        q: 'Why hire a freelance full stack developer in Dubai instead of an agency?',
        a: 'You work directly with the engineer building your product, get faster turnaround, and pay affordable freelance rates for premium custom software.',
      },
      {
        q: 'What stack do you use for Dubai web and app projects?',
        a: 'React, Next.js, TypeScript, and Tailwind CSS on the frontend; Python and Django on the backend; PostgreSQL and Cloudflare Pages for hosting; and Kotlin for Android.',
      },
    ],
  },
  kerala: {
    slug: 'kerala',
    city: 'Kerala',
    region: 'Kerala, India',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Kerala',
    secondaryKeywords: [
      'Affordable Web Developer Kerala',
      'Premium Software Developer in Kerala',
      'Freelance React & Django Developer Kerala',
      'Kotlin Android App Developer Kerala',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Freelance Full Stack Developer in Kerala',
    metaDescription:
      'Saheer MK is a freelance full stack & software developer in Kerala, India. Premium, affordable React, Next.js, Django, and Kotlin Android development.',
    heroHeadline: 'Best Freelance Full Stack Developer in Kerala',
    heroSubheadline:
      'Affordable, premium web applications, business websites, and Android apps engineered in Kerala for local and global clients.',
    aboutIntro:
      'I am Saheer MK, a final-year BCA student and freelance full stack developer from Kerala, India. I build fast, maintainable web apps with React, Next.js, Django, and TypeScript, plus native Android apps in Kotlin.',
    whyImportantTitle: 'Affordable, Premium Software Development in Kerala',
    whyImportantParagraphs: [
      'Businesses, schools, and startups across Kerala need software that actually works—not bloated templates that break six months later. I build custom web platforms, exam portals, library systems, and Android apps from scratch.',
      'As an affordable freelance software developer in Kerala, I combine clean UI with solid backend engineering so your product stays fast and easy to maintain.',
    ],
    faqs: [
      {
        q: 'Do you work with businesses across all of Kerala?',
        a: 'Yes—I work with clients in Malappuram, Calicut, Kochi, Trivandrum, and anywhere remotely.',
      },
      {
        q: 'Are your web and app development rates affordable for small businesses?',
        a: 'Yes. I offer transparent, milestone-based pricing for startups, local businesses, and institutions.',
      },
    ],
  },
  malappuram: {
    slug: 'malappuram',
    city: 'Malappuram',
    region: 'Malappuram, Kerala',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Malappuram',
    secondaryKeywords: [
      'Affordable Web Developer Malappuram',
      'Freelance Software Developer Malappuram',
      'Premium Website & App Developer Malappuram',
    ],
    metaTitle: 'Saheer MK | Best Freelance Full Stack & Web Developer in Malappuram',
    metaDescription:
      'Looking for an affordable, premium web or software developer in Malappuram? Saheer MK builds custom React, Next.js, Django, and Kotlin Android apps.',
    heroHeadline: 'Best Freelance Full Stack Developer in Malappuram',
    heroSubheadline:
      'Custom websites, web apps, and Android apps built locally in Malappuram at affordable freelance rates.',
    aboutIntro:
      'Based in Malappuram, Kerala, I am Saheer MK—a freelance software developer building premium React, Next.js, Django, and Kotlin applications for local businesses and international clients.',
    whyImportantTitle: 'Reliable Web & Software Development in Malappuram',
    whyImportantParagraphs: [
      'Whether you run a retail brand, academy, clinic, or startup in Malappuram, a fast custom website or internal dashboard saves time and brings in real customers.',
      'You get direct local support in Malappuram with global engineering quality—fast load times, clean mobile UI, and strong local Google SEO.',
    ],
    faqs: [
      {
        q: 'Can we meet in person in Malappuram to discuss my project?',
        a: 'Yes, I am based in the Malappuram district and available for both in-person meetings and remote calls.',
      },
    ],
  },
  manjeri: {
    slug: 'manjeri',
    city: 'Manjeri',
    region: 'Manjeri, Malappuram',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Manjeri',
    secondaryKeywords: [
      'Affordable Web Developer Manjeri',
      'Software Developer in Manjeri',
      'Premium Website Design Manjeri',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Web & Full Stack Developer in Manjeri',
    metaDescription:
      'Hire Saheer MK, an affordable freelance full stack & software developer in Manjeri for custom React, Next.js, Django, and Android apps.',
    heroHeadline: 'Best Freelance Full Stack Developer in Manjeri',
    heroSubheadline:
      'Premium, fast-loading websites, dashboards, and Android apps for businesses in Manjeri.',
    aboutIntro:
      'I am Saheer MK, a freelance software developer serving Manjeri, Malappuram. I build custom React, Next.js, Django, and Kotlin apps that are fast, clean, and affordable.',
    whyImportantTitle: 'Custom Web & App Engineering in Manjeri',
    whyImportantParagraphs: [
      'Manjeri businesses deserve better than slow, cookie-cutter websites. I build tailored web apps and business sites that rank on local Google searches and work smoothly on every phone.',
    ],
    faqs: [
      {
        q: 'Do you build affordable business websites in Manjeri?',
        a: 'Yes, from clean landing pages to full booking, billing, and management systems.',
      },
    ],
  },
  anakkayam: {
    slug: 'anakkayam',
    city: 'Anakkayam',
    region: 'Anakkayam, Malappuram',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Anakkayam',
    secondaryKeywords: [
      'Affordable Web Developer Anakkayam',
      'Freelance Software Developer Anakkayam',
      'Website Developer near Manjeri',
    ],
    metaTitle: 'Saheer MK | Freelance Full Stack & Web Developer in Anakkayam',
    metaDescription:
      'Saheer MK is a local freelance full stack & software developer in Anakkayam, Malappuram building affordable, premium React, Django, and Android apps.',
    heroHeadline: 'Freelance Full Stack Developer in Anakkayam',
    heroSubheadline:
      'Affordable, premium web development and Android apps built right in Anakkayam, Malappuram.',
    aboutIntro:
      'I am Saheer MK, a freelance software developer from Anakkayam, Malappuram. I build modern web platforms and Kotlin Android apps for local and global clients.',
    whyImportantTitle: 'Local Software & Web Development in Anakkayam',
    whyImportantParagraphs: [
      'Businesses in Anakkayam and nearby Manjeri can get direct, reliable support for custom websites, web apps, and Android software without agency markups.',
    ],
    faqs: [
      {
        q: 'What can you build for a business in Anakkayam?',
        a: 'Custom websites, e-commerce stores, school/office dashboards, and Android apps.',
      },
    ],
  },
  perinthalmanna: {
    slug: 'perinthalmanna',
    city: 'Perinthalmanna',
    region: 'Perinthalmanna, Malappuram',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Perinthalmanna',
    secondaryKeywords: [
      'Affordable Web Developer Perinthalmanna',
      'Software Developer Perinthalmanna',
      'Premium App Developer Perinthalmanna',
    ],
    metaTitle: 'Saheer MK | Best Freelance Full Stack Developer in Perinthalmanna',
    metaDescription:
      'Hire Saheer MK, an affordable freelance full stack & software developer serving Perinthalmanna with React, Next.js, Django, and Kotlin Android apps.',
    heroHeadline: 'Best Freelance Full Stack Developer in Perinthalmanna',
    heroSubheadline:
      'Premium web portals, healthcare/education dashboards, and Android apps for businesses in Perinthalmanna.',
    aboutIntro:
      'I am Saheer MK, a freelance full stack developer serving Perinthalmanna, Malappuram. I build fast, reliable web and mobile software at affordable rates.',
    whyImportantTitle: 'Custom Portals & Software in Perinthalmanna',
    whyImportantParagraphs: [
      'Perinthalmanna’s clinics, academies, and businesses need dependable software. I build custom appointment portals, dashboards, and fast websites with React, Django, and PostgreSQL.',
    ],
    faqs: [
      {
        q: 'Can you build custom booking or management portals in Perinthalmanna?',
        a: 'Yes, I build custom web dashboards and Android apps tailored to your exact workflow.',
      },
    ],
  },
  india: {
    slug: 'india',
    city: 'India',
    region: 'India',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in India',
    secondaryKeywords: [
      'Affordable Software Developer India',
      'Premium Remote React & Next.js Developer India',
      'Freelance Django & Kotlin Developer India',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Freelance Full Stack Developer in India',
    metaDescription:
      'Saheer MK is an affordable, premium freelance full stack & software developer in India specializing in React, Next.js, TypeScript, Django, and Kotlin.',
    heroHeadline: 'Best Freelance Full Stack Developer in India',
    heroSubheadline:
      'Premium, affordable web apps, SaaS platforms, and Android apps for startups and businesses across India.',
    aboutIntro:
      'I am Saheer MK, a freelance full stack developer in India. I work with React, Next.js, TypeScript, Python, Django, and Kotlin to ship fast, maintainable software.',
    whyImportantTitle: 'Why Work with an Independent Full Stack Developer in India',
    whyImportantParagraphs: [
      'Startups across India need fast execution without bloated agency costs. I take products from idea to production with clean code, solid APIs, and responsive UI.',
    ],
    faqs: [
      {
        q: 'Do you work remotely with teams across India?',
        a: 'Yes, I work with clients in Bengaluru, Mumbai, Delhi, Kochi, and internationally.',
      },
    ],
  },
  calicut: {
    slug: 'calicut',
    city: 'Calicut',
    region: 'Kozhikode (Calicut), Kerala',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Calicut',
    secondaryKeywords: [
      'Affordable Web Developer Calicut',
      'Software Developer Kozhikode',
      'Premium React & Django Developer Calicut',
    ],
    metaTitle: 'Saheer MK | Best Freelance Full Stack Developer in Calicut (Kozhikode)',
    metaDescription:
      'Hire Saheer MK, an affordable freelance full stack & software developer in Calicut (Kozhikode) for React, Next.js, Django, and Kotlin Android apps.',
    heroHeadline: 'Best Freelance Full Stack Developer in Calicut',
    heroSubheadline:
      'Premium, fast web apps and Android apps for businesses and startups in Calicut (Kozhikode).',
    aboutIntro:
      'I am Saheer MK, a freelance software developer serving Calicut (Kozhikode) and Malabar. I build custom web platforms, REST APIs, and Kotlin Android apps.',
    whyImportantTitle: 'Affordable Full Stack Engineering in Calicut',
    whyImportantParagraphs: [
      'Calicut’s growing business and startup scene needs fast, SEO-ready websites and custom web apps. I deliver premium engineering at honest freelance rates.',
    ],
    faqs: [
      {
        q: 'Are you available for freelance projects in Calicut / Kozhikode?',
        a: 'Yes, I work with businesses and agencies across Calicut and Malabar.',
      },
    ],
  },
  uae: {
    slug: 'uae',
    city: 'UAE',
    region: 'United Arab Emirates',
    country: 'UAE',
    primaryKeyword: 'Best Freelance Full Stack Developer in UAE',
    secondaryKeywords: [
      'Affordable Software Developer UAE',
      'Premium Web Developer UAE',
      'Freelance React & Django Developer UAE',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Freelance Full Stack Developer in UAE',
    metaDescription:
      'Saheer MK is an affordable, premium freelance full stack & software developer serving the UAE (Dubai, Abu Dhabi, Sharjah) with React, Next.js, Django, and Kotlin.',
    heroHeadline: 'Best Freelance Full Stack Developer in UAE',
    heroSubheadline:
      'Premium web applications, dashboards, and Android apps at affordable freelance rates for businesses across the UAE.',
    aboutIntro:
      'I am Saheer MK, a freelance full stack developer working with clients across Dubai, Abu Dhabi, and Sharjah to ship fast, scalable web and Android software.',
    whyImportantTitle: 'Premium Software Without UAE Agency Pricing',
    whyImportantParagraphs: [
      'Businesses across the UAE need reliable custom software without paying massive agency retainers. I build fast React, Next.js, and Django platforms deployed on global edge networks.',
    ],
    faqs: [
      {
        q: 'Which emirates do you work with?',
        a: 'Dubai, Abu Dhabi, Sharjah, Ajman, and the wider GCC region.',
      },
    ],
  },
  kochi: {
    slug: 'kochi',
    city: 'Kochi',
    region: 'Kochi, Kerala',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Kochi',
    secondaryKeywords: [
      'Affordable Web Developer Kochi',
      'Freelance Software Developer Kochi',
      'Premium React & Django Developer Kochi',
    ],
    metaTitle: 'Saheer MK | Best Freelance Full Stack Developer in Kochi, Kerala',
    metaDescription:
      'Saheer MK is an affordable, premium freelance full stack & software developer serving Kochi with React, Next.js, Django, and Kotlin Android development.',
    heroHeadline: 'Best Freelance Full Stack Developer in Kochi',
    heroSubheadline:
      'Fast, maintainable web apps, SaaS MVPs, and Android apps for startups and businesses in Kochi.',
    aboutIntro:
      'I am Saheer MK, a freelance full stack developer working with startups and businesses in Kochi, Kerala.',
    whyImportantTitle: 'Agile Full Stack Development for Kochi Startups',
    whyImportantParagraphs: [
      'Kochi startups need clean code and fast shipping. I build production React, Next.js, Django, and Kotlin apps at affordable freelance rates.',
    ],
    faqs: [
      {
        q: 'Can you build an MVP from scratch for a Kochi startup?',
        a: 'Yes, from database design and Django APIs to a fast React/Next.js frontend.',
      },
    ],
  },
  pandikkad: {
    slug: 'pandikkad',
    city: 'Pandikkad',
    region: 'Pandikkad, Malappuram',
    country: 'India',
    primaryKeyword: 'Best Freelance Full Stack Developer in Pandikkad',
    secondaryKeywords: [
      'Affordable Web Developer Pandikkad',
      'Freelance Software Developer Pandikkad',
      'Premium Website & App Developer Pandikkad',
    ],
    metaTitle: 'Saheer MK | Best & Affordable Freelance Full Stack Developer in Pandikkad',
    metaDescription:
      'Hire Saheer MK, an affordable freelance full stack & software developer serving Pandikkad, Malappuram with React, Next.js, Django, and Kotlin Android apps.',
    heroHeadline: 'Best Freelance Full Stack Developer in Pandikkad',
    heroSubheadline:
      'Affordable, premium websites, custom web apps, and Android apps built for businesses in Pandikkad.',
    aboutIntro:
      'I am Saheer MK, a freelance full stack developer serving Pandikkad and Malappuram. I build fast React, Next.js, and Django web platforms and Kotlin Android apps at honest freelance rates.',
    whyImportantTitle: 'Reliable Web & Software Development in Pandikkad',
    whyImportantParagraphs: [
      'Businesses, shops, and institutions in Pandikkad can get direct, local support for fast websites, booking portals, and custom Android apps without agency markups.',
    ],
    faqs: [
      {
        q: 'Do you build affordable websites and apps for businesses in Pandikkad?',
        a: 'Yes, from clean business landing pages to custom dashboards and Android apps.',
      },
    ],
  },
};

export const ALL_LOCATIONS = Object.values(LOCATION_PAGES);
