import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Plus } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";
import { SERVICES } from "../data/servicesData";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// The three practices follow the brand line: Excellence · Jalsa · Impact.
const PRACTICES = [
  {
    key: "excellence",
    title: "Excellence",
    blurb:
      "The thinking and the craft — strategy, positioning, and the expansion of a brand into new markets.",
    slugs: ["brand-strategy", "licensing-franchising"],
  },
  {
    key: "jalsa",
    title: "Jalsa",
    blurb:
      "The room itself — experiences, launches and events, produced end to end.",
    slugs: [
      "experiential-events",
      "corporate-events",
      "brand-activations",
      "exhibitions",
    ],
  },
  {
    key: "impact",
    title: "Impact",
    blurb:
      "Reach and results — the media, press, advertising and digital that carry the work outward.",
    slugs: [
      "media-production",
      "pr-partnerships",
      "advertising",
      "social-media",
      "website-development",
    ],
  },
];

const FAQS = [
  {
    q: "Can we combine services — PR, social, events and advertising?",
    a: "Yes — that's the point. Utkrisht is a single integrated house, so one team runs strategy, creative, events and media together, instead of four agencies you have to coordinate.",
  },
  {
    q: "Do you work with brands outside Canada?",
    a: "We're Canada-based and operate globally. Wherever your audience is, we build the strategy, the room and the campaign around it.",
  },
  {
    q: "We're launching, or entering a new market — can you help?",
    a: "Yes. Brand strategy and market-entry are where we start, and our licensing and franchising practice helps brands expand into new markets — in either direction.",
  },
  {
    q: "How do we get started?",
    a: "Tell us about your brand and what you're trying to achieve through our contact page. We'll come back with a considered approach, not a templated pitch.",
  },
  {
    q: "What should we include in an enquiry?",
    a: "Your brand, your objective, rough timing and budget range, and the markets you care about. The more context, the sharper our first response.",
  },
];

const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

export function Services() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero */}
      <section className="relative py-28 md:py-32 bg-[#0A0F1A] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 u-glow-gold opacity-80" />
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={rise} className="mb-8 flex justify-center">
              <GoldRule immediate delay={0.3} />
            </motion.div>
            <motion.h1 variants={rise} className="text-5xl md:text-7xl mb-8">
              Our Services
            </motion.h1>
            <motion.p variants={rise} className="text-xl text-gray-300 leading-relaxed">
              One integrated house across advertising, PR, creative production
              and experiential — organised the way we work:{" "}
              <span className="text-[#c7a468]">Excellence</span>,{" "}
              <span className="text-[#c7a468]">Jalsa</span> and{" "}
              <span className="text-[#c7a468]">Impact</span>.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services grouped by practice */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {PRACTICES.map((practice) => (
            <div key={practice.key} className="mb-24 last:mb-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-10 flex items-baseline gap-5"
              >
                <GoldRule className="translate-y-[-0.4rem] shrink-0" />
                <div>
                  <h2 className="text-4xl md:text-5xl mb-3">{practice.title}</h2>
                  <p className="text-gray-400 max-w-2xl">{practice.blurb}</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {practice.slugs.map((slug, index) => {
                  const service = bySlug[slug];
                  if (!service) return null;
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={service.slug}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.08 }}
                    >
                      <Link
                        to={`/services/${service.slug}`}
                        className="group block h-full border border-zinc-800 hover:border-[#c7a468] transition-colors"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[800ms] ease-out"
                          />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <Icon size={22} className="text-[#c7a468] flex-shrink-0" />
                            <h3 className="text-xl">{service.title}</h3>
                          </div>
                          <p className="text-gray-400 text-sm leading-relaxed mb-5">
                            {service.tagline}
                          </p>
                          <span className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-gray-300 group-hover:text-[#c7a468] transition-colors">
                            Explore
                            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Frequently asked</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The questions brands ask before they get in touch
            </p>
          </motion.div>

          <div className="border-t border-zinc-800">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group border-b border-zinc-800"
              >
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-6 text-lg hover:text-[#c7a468] transition-colors [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <Plus
                    size={20}
                    className="flex-shrink-0 text-[#c7a468] transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="text-gray-400 leading-relaxed pb-6 max-w-3xl">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6">
              Ready to Elevate Your Brand?
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your goals
            </p>
            <Link
              to="/contact"
              className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
            >
              Get In Touch
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
