import { motion } from "motion/react";
import { Building2, Award, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";
import { GoldRule } from "../components/GoldRule";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// This page sells a first season. It makes no claims about our own past
// performance, because we don't have any yet — the pitch is an honest one:
// a single integrated house, and a curated room. Keep it that way, and keep it
// short: the detail belongs in the enquiry conversation, not on the page.

const PARTNER_NOTES = [
  "One partner across Excellence, Jalsa and Impact — strategy, the room and the reach",
  "Discerning, high-value audiences that are hard to reach through advertising alone",
  "Curated rooms, built around who is in them — not mass reach",
  "A founding season with genuinely limited positions",
];

// Founding positions are genuinely limited — the scarcity is a contractual fact,
// not a marketing device. Keep this list honest.
const FOUNDING_BENEFITS = [
  "Named as a Founding Partner in perpetuity",
  "Category exclusivity for the first season",
  "A keynote, fireside or hosting role",
  "Dedicated activation space and hospitality suite",
  "Pre- and post-event editorial coverage",
  "Opt-in lead capture at your stand",
  "First right of refusal in your category in future seasons",
];

// What we will actually do — each is a commitment we can keep on a first event.
const COMMITMENTS = [
  {
    title: "A curated room",
    description:
      "Attendance is by registration and review, not open sale — you'll know who's in the room before you commit.",
  },
  {
    title: "Consent-based leads",
    description:
      "We don't sell or share attendee lists. You receive the contacts of people who opt in at your stand — the only leads worth having.",
  },
  {
    title: "An honest post-event report",
    description:
      "Verified attendance and your own lead volume, reported as measured — including where numbers fall short.",
  },
];

export function Partner() {
  return (
    <div className="min-h-screen pt-24">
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
            <motion.p variants={rise} className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#c7a468] mb-8">
              Founding Season · 2027
            </motion.p>
            <motion.h1 variants={rise} className="text-5xl md:text-7xl mb-8">
              Partner With Us
            </motion.h1>
            <motion.div variants={rise} className="mb-8 flex justify-center">
              <GoldRule immediate delay={0.4} />
            </motion.div>
            <motion.p variants={rise} className="text-xl text-gray-300 leading-relaxed">
              An integrated luxury house — Excellence in the strategy, Jalsa in
              the room, Impact in the reach, under one roof. We begin this
              February, and founding partners come in before the first room.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Why partner now */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border border-zinc-700 rounded-full">
              <Building2 size={36} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl mb-6">Why partner now</h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              This is a new platform, so we won't show you performance figures we
              haven't earned. What we offer founding partners is a single,
              integrated house — and a curated room that's hard to reach through
              advertising alone.
            </p>
            <div className="space-y-3 text-left max-w-2xl mx-auto">
              {PARTNER_NOTES.map((note) => (
                <div key={note} className="flex items-start gap-3">
                  <Check size={20} className="text-white mt-1 flex-shrink-0" />
                  <span className="text-gray-300">{note}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founding Partners — one offer, not a tier table */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border border-zinc-700 rounded-full">
              <Award size={36} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl mb-4">Founding Partners</h2>
            <p className="text-gray-400 text-lg">
              No more than twelve will ever be named — only in this first season.
              Founding terms close once the cohort is full, or on January 31,
              2027, whichever comes first.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto border border-white bg-[#141B2B] p-10"
          >
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {FOUNDING_BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <Check size={16} className="text-white mt-1 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
            <Link
              to="/contact?interest=founding-partnership"
              className="mt-10 pt-6 border-t border-zinc-700 inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-[#c7a468] transition-colors"
            >
              Request details
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What we commit to */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">What we commit to</h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Three things we can promise on a first event, and will be held to.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {COMMITMENTS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 border border-zinc-800 hover:border-[#c7a468] transition-colors"
              >
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6">Become a 2027 partner</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Tell us which event and category interests you, and we'll send full
              details and availability within one business day. Brands can also
              request our influencer and creator roster.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Link
                to="/contact?interest=founding-partnership"
                className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                Partnership enquiry
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact?interest=exhibiting"
                className="px-12 py-5 border border-white text-white hover:bg-[#c7a468] hover:border-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center"
              >
                Exhibitor enquiry
              </Link>
              <Link
                to="/request-roster"
                className="px-12 py-5 border border-white text-white hover:bg-[#c7a468] hover:border-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center"
              >
                Request influencer roster
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
