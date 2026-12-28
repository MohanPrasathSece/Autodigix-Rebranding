import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import { CaseStudyList } from "../components/CaseStudyList";
import { SERVICE_PAGES, getServicePage, type ServicePage } from "../data/servicePages";
import { CASE_STUDIES } from "../data/caseStudies";
import {
  SITE_URL,
  ORG_ID,
  AREA_SERVED,
  ADDRESS_TEXT,
  BUSINESS,
  faqPageSchema,
  breadcrumbSchema,
  ldScript,
} from "../lib/schema";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    if (!page) return { meta: [{ title: "Service Not Found | AutoDigiX" }] };
    const url = `${SITE_URL}/services/${page.slug}`;
    return {
      meta: [
        { title: page.seoTitle },
        { name: "description", content: page.metaDescription },
        { name: "keywords", content: page.serviceType.join(", ") + ", AutoDigiX, Hyderabad" },
        { property: "og:title", content: page.seoTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:url", content: url },
        { name: "twitter:title", content: page.seoTitle },
        { name: "twitter:description", content: page.metaDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        ldScript({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: page.h1,
          serviceType: page.serviceType,
          description: page.answer,
          url,
          provider: { "@type": "Organization", "@id": ORG_ID, name: BUSINESS.name, url: SITE_URL },
          areaServed: AREA_SERVED,
          availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: `${SITE_URL}/contact`,
            servicePhone: BUSINESS.phone,
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${page.name} services`,
            itemListElement: page.includes.map((name) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name },
            })),
          },
        }),
        ldScript(faqPageSchema(page.faqs, url)),
        ldScript(
          breadcrumbSchema([
            { name: "Home", url: `${SITE_URL}/` },
            { name: "Services", url: `${SITE_URL}/services` },
            { name: page.name, url },
          ]),
        ),
      ],
    };
  },
  component: ServiceDetailPage,
});

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-6 py-14 md:py-20 border-t border-[var(--ink)]/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--gold)] font-medium mb-3">
          {eyebrow}
        </div>
        <h2 className="font-display text-3xl md:text-5xl text-[var(--ink)] font-light leading-[1.15] mb-8">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function ServiceDetailPage() {
  const { page } = Route.useLoaderData() as { page: ServicePage };
  const caseStudies = CASE_STUDIES.filter((c) => c.services.includes(page.slug));
  const others = SERVICE_PAGES.filter((s) => s.slug !== page.slug);

  return (
    <>
      {/* Hero with the direct answer */}
      <section className="relative pt-36 md:pt-40 pb-14 px-6">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--ink-soft)]">
              <li>
                <Link to="/" className="hover:text-[var(--ink)]">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li>
                <Link to="/services" className="hover:text-[var(--ink)]">
                  Services
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li aria-current="page" className="text-[var(--ink)]">
                {page.name}
              </li>
            </ol>
          </nav>
          <div className="text-[10px] uppercase tracking-[0.35em] text-[var(--ink-soft)] mb-6">
            ◆ {page.eyebrow}
          </div>
          <h1 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[1.1] text-[var(--ink)] font-light max-w-4xl">
            {page.h1}
          </h1>
          <p className="mt-8 max-w-3xl text-lg md:text-xl text-[var(--ink-soft)] leading-relaxed">
            {page.answer}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="/contact">Discuss your project</MagneticButton>
            <a
              href="#faq"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-medium tracking-wide border border-[var(--ink)]/40 text-[var(--ink)] hover:bg-[var(--beige-light)] transition"
            >
              Read the FAQs
            </a>
          </div>
        </div>
      </section>

      {/* Quick answers */}
      <section className="px-6 pb-16">
        <dl className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-[var(--beige-light)] border border-[var(--ink)]/10 p-7">
            <dt className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] font-medium mb-3">
              What it is
            </dt>
            <dd className="text-[var(--ink)] leading-relaxed">{page.whatItIs}</dd>
          </div>
          <div className="rounded-3xl bg-[var(--beige-light)] border border-[var(--ink)]/10 p-7">
            <dt className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] font-medium mb-3">
              Who it's for
            </dt>
            <dd>
              <ul className="space-y-2.5">
                {page.whoItsFor.map((w) => (
                  <li key={w} className="flex gap-2.5 text-sm text-[var(--ink)] leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--gold)] shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="rounded-3xl bg-[var(--ink)] text-[var(--beige-light)] p-7">
            <dt className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold-soft)] font-medium mb-3">
              How long it takes
            </dt>
            <dd className="leading-relaxed opacity-90">{page.timeline}</dd>
          </div>
        </dl>
      </section>

      <Section eyebrow="Process" title="How it works with AutoDigiX">
        <ol className="grid md:grid-cols-2 gap-5">
          {page.steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-3xl border border-[var(--ink)]/10 bg-[var(--beige-light)] p-7"
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] mb-3">
                Step {i + 1}
              </div>
              <h3 className="font-display text-2xl text-[var(--ink)] font-light mb-2">{s.title}</h3>
              <p className="text-[var(--ink-soft)] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="What's included" title={`What our ${page.name} service covers`}>
        <ul className="grid sm:grid-cols-2 gap-4">
          {page.includes.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[var(--ink)] leading-relaxed">
              <Check className="w-5 h-5 mt-0.5 text-[var(--gold)] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {caseStudies.length > 0 && (
        <Section eyebrow="Results" title="Client results">
          <CaseStudyList items={caseStudies} />
        </Section>
      )}

      <Section id="faq" eyebrow="FAQ" title={`${page.name}: frequently asked questions`}>
        <div className="divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
          {page.faqs.map((f) => (
            <div key={f.question} className="py-7">
              <h3 className="font-display text-xl md:text-2xl text-[var(--ink)] font-light mb-3">
                {f.question}
              </h3>
              <p className="text-[var(--ink-soft)] leading-relaxed max-w-3xl">{f.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Keep reading" title="Related guides and services">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] mb-4">
              Guides
            </h3>
            <ul className="space-y-3">
              {page.related.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--gold)] transition"
                  >
                    {r.text} <ArrowUpRight className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] mb-4">
              Other services
            </h3>
            <ul className="space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: o.slug }}
                    className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--gold)] transition"
                  >
                    {o.name} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--gold)] transition"
                >
                  All services <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-sm text-[var(--ink-soft)]">
          AutoDigiX, {ADDRESS_TEXT} ·{" "}
          <a href={BUSINESS.phoneHref} className="underline underline-offset-4">
            {BUSINESS.phoneDisplay}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${BUSINESS.email}`} className="underline underline-offset-4">
            {BUSINESS.email}
          </a>
        </p>
      </Section>
    </>
  );
}
