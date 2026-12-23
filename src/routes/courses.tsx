import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealText, CinematicTitle } from "../components/Reveal";
import { MagneticButton } from "../components/MagneticButton";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      {
        title:
          "Digital Marketing Courses | Learn & Grow | AutoDigiX",
      },
      {
        name: "description",
        content:
          "Learn digital marketing with practical courses from AutoDigiX. Build skills in SEO, Google Ads, Meta Ads, social media and online marketing.",
      },
      {
        name: "keywords",
        content:
          "digital marketing course, digital marketing courses, digital marketing training, digital marketing course online, online digital marketing course, digital marketing course for beginners, digital marketing certification course, digital marketing course with internship, AI digital marketing course, digital marketing classes, web development course, AI automation course",
      },
      {
        property: "og:title",
        content:
          "Digital Marketing Courses | Learn & Grow | AutoDigiX",
      },
      {
        property: "og:description",
        content:
          "Learn digital marketing with practical courses from AutoDigiX. Build skills in SEO, Google Ads, Meta Ads, social media and online marketing.",
      },
      { property: "og:url", content: "https://www.autodigix.com/courses" },
    ],
    links: [{ rel: "canonical", href: "https://www.autodigix.com/courses" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "AutoDigiX Digital Marketing & Tech Courses",
          url: "https://www.autodigix.com/courses",
          description: "30-day live digital marketing courses online with internship support, certification, and AI-integrated curriculum.",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              item: {
                "@type": "Course",
                name: "AI Automation Course",
                description: "30-day live AI automation course covering N8N, Make.com, AI chatbots, OpenAI API, CRM automation, and real-world business workflows.",
                url: "https://www.autodigix.com/courses",
                courseMode: ["online", "onsite"],
                educationalLevel: "beginner",
                hasCourseInstance: {
                  "@type": "CourseInstance",
                  courseMode: "online",
                  duration: "P30D",
                  inLanguage: "en",
                },
                offers: {
                  "@type": "Offer",
                  price: "5999",
                  priceCurrency: "INR",
                  availability: "https://schema.org/InStock",
                },
                provider: {
                  "@type": "Organization",
                  name: "AutoDigiX",
                  sameAs: "https://www.autodigix.com",
                },
              },
            },
            {
              "@type": "ListItem",
              position: 2,
              item: {
                "@type": "Course",
                name: "Web Development Course with Internship",
                description: "30-day online web development course covering HTML, CSS, JavaScript, React, AI coding tools, and deployment. Includes internship support and certification.",
                url: "https://www.autodigix.com/courses",
                courseMode: ["online", "onsite"],
                educationalLevel: "beginner",
                hasCourseInstance: {
                  "@type": "CourseInstance",
                  courseMode: "online",
                  duration: "P30D",
                  inLanguage: "en",
                },
                offers: {
                  "@type": "Offer",
                  price: "4999",
                  priceCurrency: "INR",
                  availability: "https://schema.org/InStock",
                },
                provider: {
                  "@type": "Organization",
                  name: "AutoDigiX",
                  sameAs: "https://www.autodigix.com",
                },
              },
            },
            {
              "@type": "ListItem",
              position: 3,
              item: {
                "@type": "Course",
                name: "Digital Marketing Course Online",
                description: "30-day online digital marketing course for beginners — covers Meta Ads, Google Ads, SEO, AI digital marketing, analytics, and live campaign practice. Certification + internship support included.",
                url: "https://www.autodigix.com/courses",
                courseMode: ["online", "onsite"],
                educationalLevel: "beginner",
                hasCourseInstance: {
                  "@type": "CourseInstance",
                  courseMode: "online",
                  duration: "P30D",
                  inLanguage: "en",
                },
                offers: {
                  "@type": "Offer",
                  price: "3499",
                  priceCurrency: "INR",
                  availability: "https://schema.org/InStock",
                },
                provider: {
                  "@type": "Organization",
                  name: "AutoDigiX",
                  sameAs: "https://www.autodigix.com",
                },
              },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://www.autodigix.com/courses#webpage",
          url: "https://www.autodigix.com/courses",
          name: "Digital Marketing Courses | Learn & Grow | AutoDigiX",
          description:
            "Learn digital marketing with practical courses from AutoDigiX. Build skills in SEO, Google Ads, Meta Ads, social media and online marketing.",
          headline: "Digital Marketing Courses & Training",
          keywords:
            "digital marketing course, digital marketing courses, digital marketing training, digital marketing course online, online digital marketing course, digital marketing course for beginners, digital marketing certification course, digital marketing course with internship, AI digital marketing course, digital marketing classes",
          isPartOf: { "@id": "https://www.autodigix.com/#website" },
          hasPart: [
            {
              "@type": "WebPageElement",
              cssSelector: "h2",
              name: "Learn Digital Marketing With Practical Training",
            },
            {
              "@type": "WebPageElement",
              cssSelector: "h3",
              name: "SEO Training",
            },
            {
              "@type": "WebPageElement",
              cssSelector: "h4",
              name: "Google Ads Training",
            },
            {
              "@type": "WebPageElement",
              cssSelector: "h5",
              name: "Meta Ads & Social Media Training",
            },
            {
              "@type": "WebPageElement",
              cssSelector: "h6",
              name: "AI & Digital Marketing Skills",
            },
          ],
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.autodigix.com/" },
              { "@type": "ListItem", position: 2, name: "Courses", item: "https://www.autodigix.com/courses" },
            ],
          },
          publisher: {
            "@type": "Organization",
            name: "AutoDigiX",
            url: "https://www.autodigix.com",
            logo: "https://www.autodigix.com/logo.png",
          },
        }),
      },
    ],
  }),

  component: CoursesPage,
});

const courses = [
  {
    title: "AI Automation",
    price: "₹5,999",
    subtitle: "N8N, Make & Low-Code Workflow Automation",
    duration: "30 Days",
    payLink:
      "https://wa.me/918639191907?text=Hello%20AutoDigiX,%20I'd%20like%20to%20enroll%20in%20the%20AI%20Automation%20program!",
    bullets: [
      "N8N, Make.com (Integromat) & Zapier Pipelines",
      "AI Chatbots & Voice Agent Integration",
      "OpenAI, Anthropic & Claude API Tools",
      "Database Integration (Airtable, Notion, Sheets)",
      "CRM & Lead Response Automation",
      "Real-World Business Project Scenarios",
      "Professional Certificate & Placement Support",
    ],
  },
  {
    title: "Web Development",
    price: "₹4,999",
    subtitle: "Frontend Development & AI Assisted Coding",
    duration: "30 Days",
    payLink: "https://rzp.io/rzp/dxXNSM2D",
    bullets: [
      "HTML5, CSS3, Flexbox & CSS Grid",
      "JavaScript Core & Dynamic DOM Logic",
      "React & Modern Responsive Web Layouts",
      "AI Development & Copilot Tools",
      "Deployment, Git, Vercel & Web Hosting",
      "Building Production-Ready Portfolio Sites",
      "Internship Support & Certification",
    ],
  },
  {
    title: "Digital Marketing",
    price: "₹3,499",
    subtitle: "Performance Marketing & Growth Hacking",
    duration: "30 Days",
    payLink: "https://rzp.io/rzp/whMcDOtc",
    bullets: [
      "Meta Ads (Facebook & Instagram Campaigns)",
      "Google Search, Display & YouTube Ads",
      "SEO Optimizations & Organic Search Traffic",
      "High-Converting Funnel & Copywriting Design",
      "Analytics, Pixel Tracking & Reporting",
      "Live Client Campaign Budgets",
      "Placement Support & Certification",
    ],
  },
];

function CoursesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <>
      <section ref={ref} className="relative pt-40 pb-16 px-6 overflow-hidden">
        <motion.div
          style={{ y }}
          aria-hidden
          className="absolute -top-10 left-0 right-0 text-center font-display  text-[22vw] text-[var(--ink)]/[0.04] leading-[0.85] select-none pointer-events-none"
        >
          courses
        </motion.div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--ink-soft)] mb-6">
            ◆ Industry-Focused AI Programs
          </div>
          <h1 className="font-display text-[clamp(2rem,9vw,9rem)] leading-[1.1] text-[var(--ink)] font-light">
            <CinematicTitle text="Transform Your" />
            <br />
            <span className="">
              <CinematicTitle text="Career Today." delay={0.25} />
            </span>
          </h1>
          <Reveal delay={0.4}>
            <p className="mt-10 max-w-xl text-lg text-[var(--ink-soft)] leading-relaxed">
              30 Days Live Training • Real Projects • Recordings Access • Doubt Support •
              Career-Focused Practical Learning
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#programs-section">Explore Programs</MagneticButton>
              <MagneticButton
                href="https://wa.me/918639191907?text=Hello%20AutoDigiX,%20I'd%20like%20to%20talk%20to%20an%20advisor%20about%20your%20courses!"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
              >
                Talk to Advisor
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="programs-section" className="py-20 px-6 bg-[var(--beige)]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course, i) => {
            const isFeatured = i === 0;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div
                  onMouseMove={handleMouseMove}
                  data-cursor="info"
                  className={`glow-container relative rounded-[2rem] p-8 md:p-10 border flex flex-col justify-between h-full transition-all duration-300 ${
                    isFeatured
                      ? "bg-[var(--ink)] text-[var(--beige-light)] border-[var(--ink)] shadow-gold"
                      : "bg-[var(--beige-light)] text-[var(--ink)] border-[var(--ink)]/5 shadow-soft"
                  }`}
                >
                  <div className="glow-card-border" />
                  {isFeatured && (
                    <div className="absolute -top-3.5 right-6 text-[9px] uppercase tracking-widest bg-[var(--gold)] text-[var(--ink)] font-bold px-3 py-1.5 rounded-full z-10">
                      Best Value
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                        className={`px-3.5 py-1 bg-[var(--ink)]/[0.04] text-[10px] uppercase tracking-[0.2em] rounded-full font-medium ${isFeatured ? "text-[var(--gold)] bg-[var(--gold)]/10" : "text-[var(--ink-soft)] bg-[var(--ink)]/5"}`}
                      >
                        {course.duration} Program
                      </span>
                      <span
                        className={`px-3.5 py-1 bg-[var(--gold)]/10 text-[var(--gold)] text-[10px] uppercase tracking-[0.2em] rounded-full font-medium`}
                      >
                        Certificate
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-light leading-tight mb-2">
                      {course.title}
                    </h3>
                    <p
                      className={`text-sm mb-8 leading-relaxed ${isFeatured ? "text-[var(--beige-light)]/75" : "text-[var(--ink-soft)]"}`}
                    >
                      {course.subtitle}
                    </p>
                    <div className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-8">
                      {course.price}
                    </div>

                    <div
                      className={`w-full h-px mb-8 ${isFeatured ? "bg-[var(--beige-light)]/15" : "bg-[var(--ink)]/10"}`}
                    />

                    <ul className="space-y-4 mb-10 text-sm">
                      <li className="flex items-start gap-2.5">
                        <span
                          className={`text-xs ${isFeatured ? "text-[var(--gold)]" : "text-[var(--gold)]"}`}
                        >
                          —
                        </span>
                        <span
                          className={
                            isFeatured ? "text-[var(--beige-light)]/90" : "text-[var(--ink)]/90"
                          }
                        >
                          Live Classes + Daily Recordings
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span
                          className={`text-xs ${isFeatured ? "text-[var(--gold)]" : "text-[var(--gold)]"}`}
                        >
                          —
                        </span>
                        <span
                          className={
                            isFeatured ? "text-[var(--beige-light)]/90" : "text-[var(--ink)]/90"
                          }
                        >
                          1-on-1 Interaction Support
                        </span>
                      </li>
                      {course.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span
                            className={`text-xs ${isFeatured ? "text-[var(--gold)]" : "text-[var(--gold)]"}`}
                          >
                            —
                          </span>
                          <span
                            className={
                              isFeatured ? "text-[var(--beige-light)]/90" : "text-[var(--ink)]/90"
                            }
                          >
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={course.payLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center w-full py-3.5 rounded-full text-sm font-medium transition-all duration-300 relative z-10 ${
                      isFeatured
                        ? "bg-[var(--gold)] text-[var(--ink)] hover:shadow-glow"
                        : "bg-[var(--ink)] text-[var(--beige-light)] hover:shadow-glow"
                    }`}
                  >
                    Enroll In Program
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-16 md:py-32 px-6 bg-[var(--beige-light)]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--ink-soft)] mb-12 text-center">
              ◆ Why Choose AutoDigiX Courses?
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                t: "Real-Time Practical Training",
                d: "Learn by working on real projects, live campaigns, and hands-on implementations — not just theory.",
              },
              {
                t: "AI-Integrated Learning",
                d: "We teach modern AI tools and workflows that professionals actually use in marketing and development today.",
              },
              {
                t: "Live Doubt & 1-on-1 Support",
                d: "Direct mentor interaction, live doubt sessions, and personal guidance throughout the program.",
              },
              {
                t: "Industry Recognized Certificate",
                d: "Receive a completion certificate that strengthens your resume and professional credibility.",
              },
              {
                t: "Career-Focused Skill Development",
                d: "Skills aligned with real industry demand to help you become job-ready or freelance-ready.",
              },
              {
                t: "Lifetime Recordings Access",
                d: "Revisit recorded sessions anytime for revision, practice, and long-term mastery.",
              },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-8 rounded-[2rem] bg-[var(--beige)] border border-[var(--ink)]/5 h-full">
                  <div className="font-display text-2xl text-[var(--ink)] mb-4 leading-tight">
                    {p.t}
                  </div>
                  <p className="text-[var(--ink-soft)] text-sm leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
