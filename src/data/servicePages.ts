// Content for the individual service pages at /services/<slug>.
// Each page opens with plain answers (what it is, who it's for, how it works,
// how long it takes) so search engines and AI answer tools can quote it.
// Timelines are typical ranges, not promises. No prices on these pages.

import type { ServiceSlug } from "./caseStudies";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: ServiceSlug;
  name: string; // short name, used in links and breadcrumbs
  serviceType: string[];
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  answer: string; // the one-paragraph answer that opens the page
  whatItIs: string;
  whoItsFor: string[];
  timeline: string;
  steps: { title: string; text: string }[];
  includes: string[];
  faqs: ServiceFAQ[];
  related: { text: string; href: string }[];
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ai-automations",
    name: "AI Automation",
    serviceType: ["AI automation", "Workflow automation", "AI agents", "WhatsApp automation"],
    seoTitle: "AI Automation Services for Businesses | AutoDigiX, Hyderabad",
    metaDescription:
      "AI automation services from AutoDigiX: WhatsApp automation, AI chatbots and calling agents, lead follow-ups and CRM workflows. What it is, who it's for, how it works and how long it takes.",
    eyebrow: "AI Automation",
    h1: "AI Automation Services for Growing Businesses",
    answer:
      "AI automation is software that does a business's repeat tasks for it, such as replying to enquiries, following up leads, sending reminders, updating the CRM and preparing reports, and uses AI to read and write like a person where fixed rules aren't enough. AutoDigiX plans, builds and runs these automations for businesses in India, the UAE and worldwide, fully online.",
    whatItIs:
      "A set of connected workflows and AI agents that move information between your tools (WhatsApp, email, forms, CRM, calendar, sheets) and handle routine conversations, so your team only steps in when a person is needed.",
    whoItsFor: [
      "Teams that spend hours each week copying data between apps or sending the same messages by hand",
      "Businesses that miss WhatsApp, call or website enquiries outside office hours",
      "Clinics, real estate, education, retail and service businesses with lots of bookings, reminders and follow-ups",
      "Founders who want a first AI agent working on one clear job before automating more",
    ],
    timeline:
      "A single workflow usually takes 1 to 3 weeks. A custom AI agent for one job, such as answering enquiries or booking calls, usually takes 2 to 6 weeks. Larger systems that connect several tools are planned and delivered in phases.",
    steps: [
      {
        title: "Discovery call",
        text: "We list the tasks your team repeats, the tools you use and the result you want, such as replying to every enquiry within a minute.",
      },
      {
        title: "Plan the first workflow",
        text: "We pick one high-volume task to start with and write out each step, including the point where a person takes over.",
      },
      {
        title: "Build and connect",
        text: "We connect your tools, such as the WhatsApp Business API, Gmail, your CRM, Google Sheets and calendar, using n8n, Make, Zapier or custom code with AI models.",
      },
      {
        title: "Test with your team",
        text: "Your team tries the workflow on real cases and we fix what confuses customers before it goes live.",
      },
      {
        title: "Launch and improve",
        text: "After launch we review results and real conversations, then add the next workflow once the first one is working well.",
      },
    ],
    includes: [
      "WhatsApp automation: instant replies, reminders, order updates and lead capture",
      "AI chatbots for websites and messaging apps",
      "AI calling agents for inbound calls, reminders and lead qualification",
      "Lead follow-up sequences across email and WhatsApp",
      "CRM, form, sheet and calendar sync with no copy-paste",
      "Automatic reports and alerts for your team",
    ],
    faqs: [
      {
        question: "What business tasks can AI automation handle?",
        answer:
          "Good first tasks are the ones your team repeats every day: replying to new enquiries, booking and reminding appointments, following up leads, sending payment reminders, moving form and chat data into a CRM, and preparing daily or weekly reports. Tasks that need judgement can still be automated up to the point where a person reviews them.",
      },
      {
        question: "Which tools does AutoDigiX use for automation?",
        answer:
          "We use n8n, Make and Zapier for workflows, the official WhatsApp Business API for WhatsApp, and AI models such as OpenAI and Anthropic Claude for agents that read and write messages. Where off-the-shelf tools don't fit, we write custom code. The choice depends on your tools, your volume and who will maintain it.",
      },
      {
        question: "Do I have to change the software I already use?",
        answer:
          "Usually not. Most automations connect to the tools you already have, such as Gmail, Google Sheets, your CRM, your calendar or your website forms. If a tool has no way to connect, we suggest the smallest change that makes the automation possible.",
      },
      {
        question: "Can customers still reach a real person?",
        answer:
          "Yes. Every automation we build has a clear handoff: when a customer asks for a person, when a question is complex, or when a sale or complaint needs a human touch, the conversation goes to your team with the details already filled in.",
      },
      {
        question: "Can AutoDigiX work with businesses outside India?",
        answer:
          "Yes. We work fully online with clients in India, the UAE and other countries. Discovery, reviews, testing and launch all happen over video calls, shared documents and chat, with progress shown at each milestone.",
      },
    ],
    related: [
      {
        text: "AI calling agents for small businesses",
        href: "/blogs/ai-calling-agents-small-businesses",
      },
      {
        text: "What an AI calling agent costs to run in India",
        href: "/blogs/ai-calling-agent-cost-india",
      },
      {
        text: "WhatsApp automation: what to automate first",
        href: "/blogs/whatsapp-automation-small-business",
      },
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    serviceType: [
      "Custom software development",
      "Web application development",
      "Custom CRM development",
      "Mobile app development",
    ],
    seoTitle: "Custom Software Development: Web Apps, CRMs & Mobile Apps | AutoDigiX",
    metaDescription:
      "Custom software development from AutoDigiX: web apps, custom CRMs, dashboards, client portals and mobile apps built around how your business works. Who it's for, how it works and typical timelines.",
    eyebrow: "Software Development",
    h1: "Custom Software Development: Web Apps, CRMs and Business Tools",
    answer:
      "Custom software development means building an application around how your business actually works, instead of bending your process to fit an off-the-shelf tool. AutoDigiX builds web applications, custom CRMs, internal dashboards, client portals and mobile apps, and connects them to the tools you already use.",
    whatItIs:
      "Software designed for your own workflow: the screens your team needs, the data you track and the rules you follow, built in stages so you can see and use working parts early.",
    whoItsFor: [
      "Businesses that have outgrown spreadsheets and WhatsApp groups for tracking work",
      "Teams whose off-the-shelf CRM or tool forces workarounds every day",
      "Companies that want a client portal, booking system or order tracker of their own",
      "Startups that need a first version (MVP) to test with real users",
    ],
    timeline:
      "A focused first version (MVP) or internal tool usually takes 4 to 8 weeks. A full web app, custom CRM or mobile app usually takes 2 to 4 months, delivered in milestones so you see working parts along the way.",
    steps: [
      {
        title: "Discovery and scope",
        text: "We map your process, users and must-have features, and agree what the first version includes.",
      },
      {
        title: "Design",
        text: "We design the main screens and flows and review them with you before building, so changes are cheap.",
      },
      {
        title: "Build in milestones",
        text: "We build in short stages with a demo at the end of each, so you can test real features as they are ready.",
      },
      {
        title: "Test and connect",
        text: "Your team tests with real data, and we connect the software to your existing tools, such as WhatsApp, email, payment or accounting systems.",
      },
      {
        title: "Launch and support",
        text: "We launch, train your team and agree how updates and support will work after launch.",
      },
    ],
    includes: [
      "Web applications and SaaS products",
      "Custom CRMs with pipelines, tasks, quotations and team roles",
      "Dashboards and reports from your business data",
      "Client and partner portals",
      "APIs and integrations with WhatsApp, email, payments and other tools",
      "iOS and Android apps",
    ],
    faqs: [
      {
        question: "Should I build custom software or use an off-the-shelf tool?",
        answer:
          "Use an off-the-shelf tool when it fits your process with little change. Custom software makes sense when your team relies on workarounds every day, when you need features no tool offers, or when the software itself is part of what you sell. A discovery call usually makes the answer clear.",
      },
      {
        question: "Which technologies does AutoDigiX use?",
        answer:
          "We mostly build with React, Vite and Next.js on the front end, Node.js and TypeScript on the back end, PostgreSQL databases, and cross-platform frameworks for mobile apps. We pick the stack that suits the project and the team that will maintain it.",
      },
      {
        question: "Can you build on top of my existing system or data?",
        answer:
          "Yes. We can extend an existing application, move data from spreadsheets or an old system, or connect new software to the tools you keep. We review the current setup first and say plainly what can be reused.",
      },
      {
        question: "How will I see progress during the build?",
        answer:
          "Work is split into milestones. At the end of each one you get a demo of working features, usually on a test link, and your feedback shapes the next milestone.",
      },
      {
        question: "Can you build a custom CRM for my business?",
        answer:
          "Yes. A custom CRM can match your exact sales stages, quotation process, team roles and follow-up rules, and can connect to WhatsApp, email and your website forms so leads arrive automatically.",
      },
    ],
    related: [
      { text: "AI agents in digital marketing", href: "/blogs/ai-agents-digital-marketing-2026" },
      { text: "AI automation services", href: "/services/ai-automations" },
    ],
  },
  {
    slug: "seo-optimization",
    name: "SEO",
    serviceType: [
      "Search engine optimization",
      "Local SEO",
      "Answer engine optimization",
      "Generative engine optimization",
    ],
    seoTitle: "SEO Services in Hyderabad: Google, Maps & AI Answers | AutoDigiX",
    metaDescription:
      "SEO services from AutoDigiX in Hyderabad: technical SEO, content, local SEO for Google Maps, and AEO and GEO so AI answer tools can find and mention your business. How it works and how long it takes.",
    eyebrow: "SEO",
    h1: "SEO Services for Google, Google Maps and AI Answers",
    answer:
      "SEO (search engine optimisation) is the work of making your website and Google Business Profile easy for search engines and AI answer tools to find, understand and recommend. AutoDigiX covers technical SEO, on-page content, local SEO for Google Maps, and answer and generative engine optimisation (AEO and GEO) so your business shows up when people ask ChatGPT, Gemini or Google's AI answers.",
    whatItIs:
      "Ongoing work on your site's technical health, the content on each page, your Google Business Profile, your listings on other sites and your reviews, measured month by month.",
    whoItsFor: [
      "Local businesses that want to appear on Google Maps and 'near me' searches",
      "Service businesses that depend on steady enquiries from search",
      "Companies whose website gets little traffic or isn't readable by search engines",
      "Brands that want to be mentioned in AI answers, not only blue links",
    ],
    timeline:
      "Most sites see early movement in 3 to 6 months and steadier traffic gains in 6 to 12 months. Local SEO and Google Business Profile work often shows results sooner. Timing depends on competition, the site's technical health and how often new content goes up.",
    steps: [
      {
        title: "Audit",
        text: "We check your site's technical health, page content, Google Business Profile, listings and reviews, and where competitors rank.",
      },
      {
        title: "Keyword and question research",
        text: "We find the searches and questions your buyers use, including the questions they ask AI tools.",
      },
      {
        title: "Fix the foundations",
        text: "We fix crawling, speed, titles, page structure and schema so search engines and AI tools can read every page.",
      },
      {
        title: "Content and local SEO",
        text: "We improve service pages, add clear answers and FAQs, publish helpful articles, and optimise your Google Business Profile and listings.",
      },
      {
        title: "Report and improve",
        text: "You get a monthly report on rankings, traffic and enquiries, and we adjust the plan based on what's working.",
      },
    ],
    includes: [
      "Technical SEO audits and fixes",
      "On-page SEO: titles, headings, content and internal links",
      "Local SEO and Google Business Profile optimisation",
      "Schema markup (Organization, LocalBusiness, FAQ, articles)",
      "AEO and GEO: clear answers and listings that AI tools quote",
      "Monthly ranking, traffic and enquiry reports",
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "Most sites see early movement in 3 to 6 months and steadier traffic gains in 6 to 12 months. Local SEO and Google Business Profile work often shows results sooner. Competition, the site's technical health and how often new content goes up all change the timing.",
      },
      {
        question: "What is local SEO?",
        answer:
          "Local SEO helps a business appear in Google Maps and local searches such as 'digital marketing agency near me'. It covers your Google Business Profile, consistent name, address and phone details across the web, reviews, and pages about the areas you serve.",
      },
      {
        question: "What are AEO and GEO?",
        answer:
          "AEO (answer engine optimisation) and GEO (generative engine optimisation) are the work of getting your business quoted in AI answers from tools like ChatGPT, Gemini, Perplexity and Google's AI Overviews. They rely on clear answers on your pages, schema markup, listings on trusted directories, reviews and named results that AI tools can cite.",
      },
      {
        question: "Can you guarantee a number one ranking on Google?",
        answer:
          "No, and no honest agency can, because Google decides rankings. What we commit to is the work: fixing technical issues, improving content and listings, and reporting progress every month so you can see what is changing.",
      },
      {
        question: "Do you work with businesses outside Hyderabad?",
        answer:
          "Yes. We are based in SR Nagar, Hyderabad, and handle SEO for businesses across India and abroad fully online, including local SEO for businesses in other cities and countries.",
      },
    ],
    related: [
      { text: "SEO trends in 2026", href: "/blogs/seo-trends-2026" },
      { text: "AI-powered search in 2027", href: "/blogs/ai-powered-search-2027" },
    ],
  },
  {
    slug: "google-meta-ads",
    name: "Google & Meta Ads",
    serviceType: [
      "Google Ads management",
      "Meta Ads management",
      "PPC management",
      "Facebook and Instagram ads",
    ],
    seoTitle: "Google Ads & Meta Ads Management | AutoDigiX, Hyderabad",
    metaDescription:
      "Google Ads and Meta (Facebook and Instagram) ads management from AutoDigiX: campaign planning, tracking, creatives and weekly optimisation for better-quality leads. How it works and how long it takes.",
    eyebrow: "Google & Meta Ads",
    h1: "Google Ads and Meta Ads Management",
    answer:
      "Google and Meta ads management is planning, running and improving paid campaigns on Google (Search, Performance Max and YouTube) and Meta (Facebook, Instagram and click-to-WhatsApp), with tracking set up so every enquiry is counted. AutoDigiX handles the strategy, tracking, creatives and weekly optimisation, with a focus on lead quality, not just lead volume.",
    whatItIs:
      "A managed advertising service: we decide where to advertise, who to reach, what the ads say and where they send people, then test and adjust every week based on real results.",
    whoItsFor: [
      "Businesses that need enquiries now while SEO builds up",
      "Local service businesses targeting a city or neighbourhood",
      "Companies launching a product, course or offer",
      "Businesses whose current ads bring junk leads or numbers that never answer",
    ],
    timeline:
      "Campaigns usually launch within 10 to 14 business days of the discovery call, once tracking, creatives and landing pages are ready. First enquiries often arrive in the first week after launch, and campaigns usually need a few weeks of data before results settle.",
    steps: [
      {
        title: "Goals and offer",
        text: "We agree what a good lead looks like, your target areas and audience, and the offer the ads will lead with.",
      },
      {
        title: "Tracking setup",
        text: "We set up GA4, Google Ads conversions and the Meta Pixel and Conversions API so each enquiry is counted correctly.",
      },
      {
        title: "Campaign build",
        text: "We plan keywords and audiences, write the ads, prepare image and video creatives, and choose the right destination: a landing page, a lead form or WhatsApp.",
      },
      {
        title: "Launch and optimise",
        text: "After launch we check results every week, pause what doesn't work, test new creatives and filter out low-quality leads.",
      },
      {
        title: "Report",
        text: "You get clear reports on spend, enquiries, cost per lead and lead quality, with the next steps we recommend.",
      },
    ],
    includes: [
      "Google Search, Performance Max, Display and YouTube campaigns",
      "Meta campaigns on Facebook, Instagram and click-to-WhatsApp",
      "GA4, conversion and Meta Conversions API tracking",
      "Ad copy, image and video creatives",
      "Landing pages and lead forms",
      "Retargeting and weekly optimisation",
    ],
    faqs: [
      {
        question: "Should I advertise on Google or on Meta?",
        answer:
          "Google ads reach people already searching for what you offer, so they suit urgent and high-intent needs. Meta ads on Facebook and Instagram reach people by interest and location before they search, so they suit offers that need to be seen first. Many businesses use both, starting with the one closest to how their buyers look for them.",
      },
      {
        question: "How soon will I get leads from ads?",
        answer:
          "First enquiries often arrive within the first week after launch. Campaigns usually need a few weeks of data before cost per lead and lead quality settle, and weekly testing improves them from there.",
      },
      {
        question: "Why do my ads bring junk leads, and how do you fix it?",
        answer:
          "Junk leads usually come from instant forms that are too easy to submit, broad targeting, or offers that attract the wrong people. We fix it by adding qualifying questions, using click-to-WhatsApp or landing pages where it suits better, tightening audiences, and optimising campaigns for real enquiries instead of form fills.",
      },
      {
        question: "How do you track which ads bring customers?",
        answer:
          "We set up GA4, Google Ads conversion tracking and the Meta Pixel with the Conversions API, so calls, forms and WhatsApp clicks are tied to the ad that produced them. Where a CRM is in place, we can also feed back which leads became customers.",
      },
      {
        question: "Can you run ads for other countries, like the UAE?",
        answer:
          "Yes. We run campaigns for businesses in India and abroad, including the UAE, with targeting, language and timing set for each market, and we manage everything online.",
      },
    ],
    related: [
      { text: "AI agents in digital marketing", href: "/blogs/ai-agents-digital-marketing-2026" },
      {
        text: "WhatsApp automation for small businesses",
        href: "/blogs/whatsapp-automation-small-business",
      },
    ],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
