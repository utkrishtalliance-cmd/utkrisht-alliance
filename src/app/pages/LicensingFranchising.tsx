import { motion } from "motion/react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Plane,
  Globe2,
  Award,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";

// The one page that carries Utkrisht's South-Asian / NRI / India<->world story.
// Every figure below is third-party market data a partner can verify — no
// invented first-party results. The two-way bridge is stated as intent.

// The opportunity, both ways. Third-party, checkable market data only.
const INTO_INDIA = {
  heading: "Bringing world brands into India",
  lead: "For Canadian and international houses",
  value: "US$12.1B",
  valueLabel: "India's luxury goods market in 2025, growing around 10% a year",
  valueSource: "Euromonitor International, 2025",
  points: [
    "27 global brands entered India in 2024 — nearly double the pre-pandemic average (Cushman & Wakefield)",
    "India's senior-living market is projected at C$14.6B by 2030 (Colliers India)",
    "A young, fast-growing affluent class — and licensing and franchising are the proven routes in",
  ],
};

const OUT_TO_WORLD = {
  heading: "Taking Indian brands to the world",
  lead: "For Indian houses",
  value: "+22%",
  valueLabel:
    "Growth in Indian single malt sales in 2025 — now collecting world awards",
  valueSource: "Confederation of Indian Alcoholic Beverage Companies",
  points: [
    "Indian houses already abroad — couture, beauty, spirits and craft in New York, London and Dubai",
    "Growing global appetite for Indian design, provenance and craftsmanship",
    "We open the partners, the rooms and the licensing path outward",
  ],
};

const MARKET_STATS = [
  {
    value: "1.2M",
    label:
      "South Asian Canadians in the Greater Toronto Area — 19% of the region",
    source: "Statistics Canada, 2021 Census",
  },
  {
    value: "20.6%",
    label:
      "Share of Dubai's international property buyers who were Indian nationals in H1 2026 — the largest single cohort",
    source: "Harbor Real Estate analysis of DXBinteract data, July 2026",
  },
];

const MARKET_NOTES = [
  "Households holding capital in two or more countries",
  "Buying decisions made jointly across generations",
  "A diaspora underserved by mainstream luxury marketing",
  "Deep cultural fluency on both sides of the bridge",
];

const WHAT_WE_DO = [
  "International licensing agreements",
  "Franchise development & expansion",
  "Market entry — into India, and out of it",
  "Brand compliance & quality control",
  "Territory rights & partnership structuring",
];

const SA_EVENTS = [
  {
    title: "NRI Property & Senior-Living Summit",
    detail:
      "Indian and Dubai residences, and later-living homes for family in India — presented to NRI families under one roof.",
    image: "/images/photo-1660486615549-d50a6564e865.jpg",
  },
  {
    title: "South Asian Couture Showcase",
    detail:
      "Bridal and festive occasion-wear, with Indian designers and private appointment suites, ahead of the festive and wedding seasons.",
    image: "/images/photo-1773745060497-4cc1df774c72.jpg",
  },
  {
    title: "Indian Single-Malt Salon",
    detail:
      "The Indian single malts now collecting world awards, poured for collectors and connoisseurs.",
    image: "/images/photo-1768508948485-a7adc1f3427f.jpg",
  },
];

export function LicensingFranchising() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative py-28 md:py-32 bg-[#0A0F1A] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 u-glow-gold opacity-70" />
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-gray-400 hover:text-[#c7a468] transition-colors mb-10"
            >
              <ArrowLeft size={14} />
              All Services
            </Link>
            <p className="text-sm uppercase tracking-[0.2em] text-[#c7a468] mb-6">
              Global Brand Licensing &amp; Franchising
            </p>
            <GoldRule className="mb-6" />
            <h1 className="text-4xl md:text-6xl mb-6">Between India and the world.</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              A two-way bridge for luxury — carrying Indian brands to
              international markets, and bringing world brands into India. Built
              on deep roots in the South Asian and NRI diaspora, the advantage
              that makes the crossing possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The bridge runs both ways */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                icon: Plane,
                title: "Indian brands, world stage",
                body: "We take Indian luxury houses — fashion, jewellery, spirits, beauty and hospitality — to the partners and audiences abroad who are ready for them, through licensing, franchising and the right rooms.",
              },
              {
                icon: Globe2,
                title: "World brands, Indian appetite",
                body: "And we bring established world brands into India and its diaspora markets, with the local understanding, partners and compliance that genuine market entry requires.",
              },
            ].map((lane, index) => (
              <motion.div
                key={lane.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-10 border border-zinc-800"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-zinc-700 rounded-full">
                  <lane.icon size={28} className="text-[#c7a468]" />
                </div>
                <h2 className="text-2xl md:text-3xl mb-4">{lane.title}</h2>
                <p className="text-gray-300 leading-relaxed">{lane.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The opportunity, both ways */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-16"
          >
            <h2 className="text-4xl md:text-6xl mb-4">The opportunity, both ways</h2>
            <p className="text-gray-400 text-lg">
              This is a new platform, so we won't quote reach we haven't earned.
              The market, though, is public — every figure here is sourced and
              independently checkable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[INTO_INDIA, OUT_TO_WORLD].map((lane, index) => (
              <motion.div
                key={lane.heading}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-10 border border-zinc-800 flex flex-col"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#c7a468] mb-3">
                  {lane.lead}
                </p>
                <h3 className="text-2xl md:text-3xl mb-6">{lane.heading}</h3>
                <div className="mb-6">
                  <div className="text-5xl text-[#c7a468] mb-2">{lane.value}</div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {lane.valueLabel}
                  </p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mt-2">
                    {lane.valueSource}
                  </p>
                </div>
                <div className="space-y-3 border-t border-zinc-800 pt-6">
                  {lane.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <Check size={18} className="text-[#c7a468] mt-1 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The bridge audience — sourced data */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl mb-6">The bridge audience</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Our real advantage is a community that already lives on both
                sides of the bridge — rooted here, connected there.
              </p>
              <div className="space-y-3">
                {MARKET_NOTES.map((note) => (
                  <div key={note} className="flex items-start gap-3">
                    <Check size={20} className="text-[#c7a468] mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{note}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-zinc-800 divide-y divide-zinc-800"
            >
              {MARKET_STATS.map((stat) => (
                <div key={stat.value} className="p-8">
                  <div className="text-3xl mb-3 text-[#c7a468]">{stat.value}</div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">
                    {stat.label}
                  </p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {stat.source}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border border-zinc-700 rounded-full">
                <Award size={36} className="text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl mb-6">What we do</h2>
              <ul className="space-y-4">
                {WHAT_WE_DO.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300">
                    <span className="text-[#c7a468] mt-1">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 px-10 py-4 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
              >
                Enquire about licensing &amp; franchising
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative aspect-[4/3] overflow-hidden border border-zinc-800"
            >
              <ImageWithFallback
                src="/images/photo-1723853310542-a9d2d84f5fa2.jpg"
                alt="Global brand licensing and franchising"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* South-Asia-focused experiences */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-16"
          >
            <h2 className="text-4xl md:text-6xl mb-4">
              South Asian experiences
            </h2>
            <p className="text-gray-400 text-lg">
              Founding-season rooms built for the diaspora specifically — the
              gatherings where Indian brands meet the audience that already
              knows them. Dates to be announced.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SA_EVENTS.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border border-zinc-800 overflow-hidden group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-3">{event.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {event.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
              Ready to cross the bridge?
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Whether you're taking an Indian brand to the world, or bringing a
              world brand into India — let's talk.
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
