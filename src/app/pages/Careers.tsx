import { motion } from "motion/react";
import { Palette, Camera, Megaphone, Lightbulb, ArrowRight } from "lucide-react";
import { GoldRule } from "../components/GoldRule";

const APPLY_EMAIL = "info@utkrishtalliance.com";

const ROLES = [
  {
    icon: Palette,
    title: "Design",
    body: "Brand, graphic and visual design — decks, social graphics, event collateral, and the look of everything we make.",
  },
  {
    icon: Camera,
    title: "Media & Production",
    body: "Photography, video and content — capturing events, cutting aftermovies, and feeding the channels.",
  },
  {
    icon: Megaphone,
    title: "Advertising",
    body: "Campaigns across channels — concepts, copy, media planning, and the numbers behind them.",
  },
  {
    icon: Lightbulb,
    title: "Creative",
    body: "Concepting and creative direction — moodboards, big ideas, and the thinking that shapes a room.",
  },
];

export function Careers() {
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
              Careers
            </p>
            <GoldRule className="mb-6" />
            <h1 className="text-5xl md:text-7xl mb-8">Build it with us</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We're a young house in our founding season — which means real work,
              real responsibility, and a front-row seat as the brand takes shape.
              We're building a small, senior-minded team and a circle of interns
              and early-career talent who want to make things, not just watch
              them get made.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Where we're looking */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-16"
          >
            <GoldRule className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Where we're looking</h2>
            <p className="text-gray-400 text-lg">
              Internships and early-career roles across the work we do. If you're
              starting out and hungry to learn on real founding-season projects,
              we want to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {ROLES.map((role, index) => {
              const Icon = role.icon;
              return (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 border border-zinc-800 hover:border-[#c7a468] transition-colors flex gap-5"
                >
                  <Icon size={28} className="text-[#c7a468] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl mb-3">{role.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{role.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-400 mt-10 max-w-3xl"
          >
            Don't see your exact fit? If you're strong in events, PR, social or
            strategy, make the case — we're building the whole house.
          </motion.p>
        </div>
      </section>

      {/* How to apply */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6">How to apply</h2>
            <p className="text-gray-300 text-lg mb-12 leading-relaxed">
              Send a short note on what you'd love to work on, your portfolio or
              reel, and your CV. Tell us which area fits you — or pitch us one we
              haven't listed.
            </p>
            <a
              href={`mailto:${APPLY_EMAIL}?subject=Careers%20%E2%80%94%20application`}
              className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
            >
              Apply
              <ArrowRight size={16} />
            </a>
            <p className="text-gray-500 text-sm mt-8">{APPLY_EMAIL}</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
