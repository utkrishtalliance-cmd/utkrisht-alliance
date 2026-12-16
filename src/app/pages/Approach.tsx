import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { GoldRule } from "../components/GoldRule";

const STEPS = [
  {
    step: "01",
    title: "Discovery",
    body: "We learn your brand, your goals, and the audience you want in the room — who you want there, and what you want them to leave believing.",
  },
  {
    step: "02",
    title: "Strategy",
    body: "We design the concept, format and guest experience around that intent — positioning, theming and the shape of the moment, before anything is built.",
  },
  {
    step: "03",
    title: "Execution",
    body: "We produce every detail end to end — venue, production, hospitality, media and logistics, from first brief to final strike. This is the Jalsa.",
  },
  {
    step: "04",
    title: "Impact",
    body: "The moment doesn't end at the door. We measure what mattered and carry the story outward through media and PR — turning a night into lasting relationships.",
  },
];

export function Approach() {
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
            <p className="text-sm uppercase tracking-[0.2em] text-[#c7a468] mb-6">
              Our Approach
            </p>
            <GoldRule className="mb-6" />
            <h1 className="text-5xl md:text-7xl mb-8">How we work</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Every project moves through the same four moments — the method
              behind Excellence, Jalsa and Impact. It's how a new idea becomes a
              room full of the right people, and a story that outlives the night.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The method */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
            {STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-t border-zinc-800 pt-8"
              >
                <div className="text-5xl mb-5 text-[#c7a468]">{item.step}</div>
                <h2 className="text-2xl md:text-3xl mb-4">{item.title}</h2>
                <p className="text-gray-400 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-3xl md:text-5xl mb-6">One team, one standard</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Because Excellence, Jalsa and Impact sit under one roof, the same
              team carries a project from first idea to final amplification — no
              handoffs between agencies, no standard lost in translation. Senior
              people, on every project, by choice.
            </p>
          </motion.div>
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
            <h2 className="text-4xl md:text-5xl mb-6">Have something in mind?</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Tell us about your brand or your event, and we'll show you how we'd
              approach it.
            </p>
            <Link
              to="/contact"
              className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
            >
              Begin the Conversation
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
