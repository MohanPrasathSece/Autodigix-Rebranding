import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealText, CinematicTitle } from "../components/Reveal";
import { CaseStudyList } from "../components/CaseStudyList";
import { CASE_STUDIES } from "../data/caseStudies";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio: Brand & Web3 Projects · AutoDigiX" },
      {
        name: "description",
        content:
          "Selected AutoDigiX projects across premium home products, healthcare, retail and Web3, covering digital marketing, websites and AI automation.",
      },
      { property: "og:title", content: "Portfolio: Brand & Web3 Projects · AutoDigiX" },
      {
        property: "og:description",
        content:
          "Selected AutoDigiX projects across premium home products, healthcare, retail and Web3, covering digital marketing, websites and AI automation.",
      },
      { property: "og:url", content: "https://www.autodigix.com/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://www.autodigix.com/portfolio" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AutoDigiX Portfolio: Brand & Web3 Projects",
          description: "Selected AutoDigiX projects across premium home products, healthcare, retail and Web3, covering digital marketing, websites and AI automation.",
          url: "https://www.autodigix.com/portfolio"
        }),
      }
    ],
  }),
  component: PortfolioPage,
});

import img1 from "../components/brands/altum.png";
import img2 from "../components/brands/winsta.png";
import img3 from "../components/brands/nirvana.png";
import img4 from "../components/brands/solter - crypto.png";
import img5 from "../components/brands/murtik.png";
import img6 from "../components/brands/city pet mart.png";
import imgCrypto1 from "../components/brands/asset office crypto.png";
import imgCrypto2 from "../components/brands/vertex iq crypto.png";
import imgCrypto3 from "../assets/portfolio/alphachain vault german.png";
import imgCrypto4 from "../assets/portfolio/lumera markets italian.png";
import imgCrypto5 from "../assets/portfolio/nova ledger french.png";
import imgCrypto6 from "../assets/portfolio/the capital space .png";
import img7 from "../components/brands/bhumi.png";

const projects = [
  {
    client: "Altum Systems",
    sector: "Premium Windows & Doors",
    location: "India",
    metric: "High Value Lead Gen",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img1,
    desc: "Digital marketing strategies targeting premium customers for high-value architectural products.",
  },
  {
    client: "Winsta",
    sector: "Premium Windows & Doors",
    location: "India",
    metric: "Targeted Reach",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img2,
    desc: "Optimized digital campaigns driving qualified leads for luxury window and door installations.",
  },
  {
    client: "Nirvana Pain Clinic",
    sector: "Healthcare",
    location: "India",
    metric: "Patient Acquisition",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img3,
    desc: "Comprehensive digital marketing to increase local visibility and patient bookings.",
  },
  {
    client: "Solter",
    sector: "Web3 & Crypto",
    location: "India",
    metric: "Brand Growth",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: img4,
    desc: "Showcasing design portfolios through targeted social media and search engine marketing.",
  },
  {
    client: "Murtik",
    sector: "E-Commerce",
    location: "India",
    metric: "Online Sales",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img5,
    desc: "E-commerce marketing campaigns to drive sales for divine murtis and spiritual products.",
  },
  {
    client: "City Pet Mart USA",
    sector: "Pet Retail",
    location: "USA",
    metric: "Market Expansion",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img6,
    desc: "Cross-border digital marketing strategies to scale pet item retail operations in the US market.",
  },
  {
    client: "Bhumi Safety Nets",
    sector: "Home Safety Services",
    location: "India",
    metric: "Local Dominance",
    year: "2025",
    color: "oklch(0.60 0.16 240)",
    image: img7,
    desc: "Localized search campaigns driving immediate inquiries for safety net installations.",
  },
  {
    client: "Asset Office",
    sector: "Web3 & Crypto",
    location: "India",
    metric: "User Adoption",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto1,
    desc: "High-performance digital marketing campaigns tailored for cryptocurrency projects and user onboarding.",
  },
  {
    client: "Vertex IQ",
    sector: "Web3 & Crypto",
    location: "India",
    metric: "Community Growth",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto2,
    desc: "Strategic community building and engagement strategies for decentralized ecosystems.",
  },
  {
    client: "Alpha Chain Vault",
    sector: "Web3 & Crypto",
    location: "Germany",
    metric: "Security & Trust",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto3,
    desc: "Robust digital infrastructure and marketing for secure institutional crypto asset management.",
  },
  {
    client: "Lumera Markets",
    sector: "Web3 & Crypto",
    location: "Italy",
    metric: "Platform Growth",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto4,
    desc: "Advanced growth campaigns establishing market presence for decentralized trading solutions.",
  },
  {
    client: "Nova Ledger",
    sector: "Web3 & Crypto",
    location: "France",
    metric: "Ecosystem Expansion",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto5,
    desc: "Targeted blockchain visibility strategies scaling user acquisition across European markets.",
  },
  {
    client: "The Capital Space",
    sector: "Web3 & Crypto",
    location: "India",
    metric: "Investor Outreach",
    year: "2026",
    color: "oklch(0.60 0.16 240)",
    image: imgCrypto6,
    desc: "Comprehensive investor relations and digital visibility campaigns for Web3 capital solutions.",
  }
];

function ParallaxColumn({ children, offset }: { children: React.ReactNode; offset: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <motion.div ref={ref} style={{ y: isMobile ? 0 : y }} className="flex flex-col gap-8">
      {children}
    </motion.div>
  );
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <Reveal delay={i * 0.05}>
      <div
        onMouseMove={handleMouseMove}
        className="glow-container relative group bg-[var(--beige-light)] rounded-[2rem] overflow-hidden border border-[var(--ink)]/5 shadow-soft h-[480px] flex flex-col cursor-pointer transition-all duration-300"
      >
        <div className="glow-card-border" />
        <div className="relative h-48 overflow-hidden z-10 flex items-center justify-center bg-white p-6">
          <img
            src={p.image}
            alt={p.client}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 text-xs font-medium bg-[var(--ink)] text-[var(--beige-light)] px-3 py-1 rounded-full uppercase tracking-wider">
            {p.year}
          </div>
        </div>

        <div className="p-8 flex-grow flex flex-col justify-between z-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[var(--ink-soft)] mb-2 flex justify-between items-center">
              <span>{p.sector}</span>
              {/* Added location display here */}
              {p.location && (
                <span className="bg-[var(--ink)]/5 text-[var(--ink)] px-2 py-0.5 rounded-full text-[9px] font-medium tracking-widest">
                  {p.location}
                </span>
              )}
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-[var(--ink)] font-light leading-tight mb-3">
              {p.client}
            </h3>
            <p className="text-sm text-[var(--ink-soft)] leading-relaxed line-clamp-3">{p.desc}</p>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--ink)]/10 pt-4 mt-4">
            <div>
              <div className="text-[10px] uppercase text-[var(--ink-soft)] tracking-wider">
                Metric achieved
              </div>
              <div className="font-display text-lg text-[var(--ink)] font-medium mt-0.5">
                {p.metric}
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-[var(--ink)]/20 flex items-center justify-center text-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--beige-light)] group-hover:rotate-45 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function PortfolioPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -180]);

  const col1 = projects.filter((_, idx) => idx % 3 === 0);
  const col2 = projects.filter((_, idx) => idx % 3 === 1);
  const col3 = projects.filter((_, idx) => idx % 3 === 2);

  return (
    <>
      <section ref={ref} className="relative pt-28 md:pt-44 pb-16 px-6 overflow-hidden">
        {/* Adjusted background text position and size to prevent overlap */}
        <motion.div
          style={{ y }}
          aria-hidden
          className="absolute -top-24 left-0 right-0 text-center font-display text-[18vw] text-[var(--ink)]/[0.02] leading-[0.85] select-none pointer-events-none"
        >
          portfolio
        </motion.div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--ink-soft)] mb-6">
            ◆ Selected work · Brands & Crypto
          </div>
          <h1 className="font-display text-[clamp(2rem,9vw,9rem)] leading-[1.1] text-[var(--ink)] font-light">
            <CinematicTitle text="Digital Systems" />
            <br />
            <span className="">
              <CinematicTitle text="we've engineered." delay={0.25} />
            </span>
          </h1>
          <Reveal delay={0.4}>
            <p className="mt-10 max-w-xl text-lg text-[var(--ink-soft)] leading-relaxed">
              A selection of innovative digital projects and partnerships we've built
              high-performance marketing and infrastructure for.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--beige)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            <ParallaxColumn offset={0}>
              {col1.map((p, i) => (
                <ProjectCard key={i} p={p} i={i * 3} />
              ))}
            </ParallaxColumn>
            <ParallaxColumn offset={0}>
              {col2.map((p, i) => (
                <ProjectCard key={i} p={p} i={i * 3 + 1} />
              ))}
            </ParallaxColumn>
            <ParallaxColumn offset={0}>
              {col3.map((p, i) => (
                <ProjectCard key={i} p={p} i={i * 3 + 2} />
              ))}
            </ParallaxColumn>
          </div>
        </div>
      </section>

      {CASE_STUDIES.length > 0 && (
        <section id="case-studies" className="py-20 px-6 bg-[var(--beige)] border-t border-[var(--ink)]/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--gold)] font-medium mb-3">
              Case studies
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-[var(--ink)] font-light mb-10">
              Client results
            </h2>
            <CaseStudyList items={CASE_STUDIES} />
          </div>
        </section>
      )}
    </>
  );
}
