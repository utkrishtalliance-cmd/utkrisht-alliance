import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discover",
    body: "We start by understanding the brand, the ambition and the audience — who you want in the room, and what you want them to leave believing.",
  },
  {
    step: "02",
    title: "Design",
    body: "Strategy and creative, together — the idea, the concept and the plan. Positioning, theming and the shape of the experience, before anything is built.",
  },
  {
    step: "03",
    title: "Produce",
    body: "We build it and stage it end to end — venue, production, hospitality and the thousand details, from first brief to final strike. This is the Jalsa.",
  },
  {
    step: "04",
    title: "Amplify",
    body: "The moment doesn't end at the door. Media, PR, content and advertising carry the story outward — the Impact that keeps working long after.",
  },
];

export function Approach() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#c7a468] mb-6">
              Our Approach
            </p>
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
            <span className="mx-auto mb-6 block h-px w-14 bg-[#c7a468]" />
            <h2 className="text-3xl md:text-5xl mb-6">One team, one standard</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Because advertising, PR, creative and experiential sit under one
              roof, the same team carries a project from first idea to final
              amplification — no handoffs between agencies, no standard lost in
              translation. Senior people, on every project, by choice.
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
