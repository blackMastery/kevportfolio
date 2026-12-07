// Knowledge base for the site chatbot (/api/chatbot).
//
// Projects, services, FAQs (prices, timelines, payment terms) and contact
// details are pulled from the same config the pages render, so editing the
// site updates the bot automatically. Only copy that lives inline in
// components (about, process, resume) is restated here — keep it in sync with
// About.tsx, Hero.tsx, HomeSections.tsx and Resume.tsx.

import { WHATSAPP_URL, CONTACT_EMAIL, CONTACT_PHONE } from "~/config/contact";
import { SERVICE_PAGES } from "~/config/services";
import { SERVICE_FAQS } from "~/config/serviceFaqs";
import { portfolioProjectPath, portfolioProjects } from "~/data/portfolioProjects";
import { MOBILE_APPS_PATH, mobileProjectPath, mobileProjects } from "~/data/mobileApps";

const SITE_URL = "https://www.kevoncadogan.com";

const ABOUT = `## About Kevon
Kevon Cadogan is a Guyana-based full-stack software engineer and technology solutions consultant (also works with V75 Inc). He builds web applications, mobile apps, custom business software and AI agents for businesses in Georgetown, across Guyana, and internationally (remote).
His approach goes beyond writing code: he works directly with businesses to understand their challenges, find opportunities for improvement and deliver practical technology solutions, from planning to implementation and ongoing support. Clients work directly with him — no agency middlemen.
Tagline: "I help businesses solve problems through technology."
Numbers: 121 projects delivered, 32 happy clients, 5+ years building, 20,000+ hours of freelance work. Freelance availability: available.`;

const SKILLS = `## Skills & technologies
Front end: React, Next.js, Remix, TypeScript, JavaScript, Angular, Tailwind CSS.
Back end & data: Node.js, Python, Django, Supabase, PostgreSQL, MySQL, MongoDB.
Mobile: Flutter and React Native (one codebase for iOS and Android).
AI: AI agents and agentic workflows (LangGraph, CrewAI, AutoGen/AG2, IBM BeeAI, agentic RAG, multi-agent systems), deep learning with TensorFlow, NLP.
Cloud & DevOps: AWS (serverless, security, migrations), Vercel, CI/CD with GitHub.
Also: software architecture, business process automation, Agile project management.`;

const PROCESS = `## How a project works
1. Free discovery call — goals, customers, and what success looks like.
2. Plan & quote — clear scope, timeline and fixed price before any work begins.
3. Build in iterations — regular progress updates so the client can review and steer.
4. Launch & support — launch, then on hand for updates, fixes and new features.
Common problems he solves: too much time on paperwork and spreadsheets; selling online with Guyanese payment options; website and store inventory managed separately; turning a business idea into a product; existing software that isn't meeting needs; introducing AI into a business.`;

const RESUME = `## Education & certifications
- Building AI Agents and Agentic Workflows (LangGraph, CrewAI, IBM BeeAI, AG2/AutoGen; memory, agentic RAG, multi-agent orchestration)
- Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization (TensorFlow)
- Neural Networks and Deep Learning
- Sequence Models (RNNs, GRUs/LSTMs, NLP & word embeddings, attention, HuggingFace transformers)
- AWS Fundamentals: Addressing Security Risk
- AWS Fundamentals: Migrating to the Cloud
- AWS Fundamentals: Building Serverless Applications
Full resume: ${SITE_URL}/resume`;

const SOCIAL = `GitHub: https://github.com/blackMastery | LinkedIn: https://www.linkedin.com/in/kevon-cadogan-113034a8 | X/Twitter: https://x.com/kevon_cadogan | Facebook: https://www.facebook.com/kevongudlove24`;

function contactSection(): string {
  return `## Contact
Book a free consultation / chat on WhatsApp: ${WHATSAPP_URL}
Email: ${CONTACT_EMAIL} | Phone: ${CONTACT_PHONE} | Location: Georgetown, Guyana | Contact page: ${SITE_URL}/contact
${SOCIAL}`;
}

function servicesSection(): string {
  const services = SERVICE_PAGES.map(
    (s) => `- ${s.cardTitle} (${SITE_URL}${s.path}): ${s.summary}`,
  ).join("\n");
  return `## Services
${services}
- Cloud & DevOps: cloud hosting, server migrations, and CI/CD pipelines on AWS and GitHub, planned to keep costs down while improving security and performance.`;
}

function faqSection(): string {
  // Questions shared across pages (payment, overseas clients, after launch)
  // appear on every page; print each question once.
  const seen = new Set<string>();
  const blocks = SERVICE_PAGES.map((service) => {
    const faqs = (SERVICE_FAQS[service.path] ?? []).filter((faq) => {
      if (seen.has(faq.question)) return false;
      seen.add(faq.question);
      return true;
    });
    if (faqs.length === 0) return "";
    const lines = faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n");
    return `### ${service.cardTitle}\n${lines}`;
  }).filter(Boolean);
  return `## Pricing, timelines & FAQs\n${blocks.join("\n\n")}`;
}

function projectsSection(): string {
  const projects = portfolioProjects
    .map((p) => {
      return `- ${p.name} [${p.detail.category}] — ${p.description} Live: ${p.url} | Case study: ${SITE_URL}${portfolioProjectPath(p)} | Stack: ${p.detail.stack.join(", ")}`;
    })
    .join("\n");
  return `## Portfolio projects (${portfolioProjects.length})
${projects}
All work: ${SITE_URL}/portfolio`;
}

function mobileAppsSection(): string {
  const apps = mobileProjects
    .map((p) => {
      const stores = p.apps
        .map((app) => {
          const links = [
            app.appStoreUrl && `App Store: ${app.appStoreUrl}`,
            app.googlePlayUrl && `Google Play: ${app.googlePlayUrl}`,
          ].filter(Boolean);
          return `${app.name} (${app.audience.toLowerCase()}) — ${links.join(" | ")}`;
        })
        .join("; ");
      return `- ${p.name} [${p.category}, ${p.year}] — ${p.tagline} Apps: ${stores} | Showcase: ${SITE_URL}${mobileProjectPath(p)}`;
    })
    .join("\n");
  return `## Mobile apps (${mobileProjects.length} products, live on the App Store and Google Play)
${apps}
All mobile work: ${SITE_URL}${MOBILE_APPS_PATH}`;
}

function siteSection(): string {
  return `## Website pages
Home ${SITE_URL}/ | About ${SITE_URL}/about | Services ${SITE_URL}/services | Portfolio ${SITE_URL}/portfolio | Resume ${SITE_URL}/resume | Blog ${SITE_URL}/blog (articles on web development and AI) | Contact ${SITE_URL}/contact`;
}

/** Full markdown knowledge base, built once per server instance. */
export const CHATBOT_KNOWLEDGE = [
  `# Kevon Cadogan — Website Knowledge Base`,
  ABOUT,
  contactSection(),
  servicesSection(),
  PROCESS,
  faqSection(),
  projectsSection(),
  mobileAppsSection(),
  SKILLS,
  RESUME,
  siteSection(),
].join("\n\n");
