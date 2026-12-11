import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const LEADERS = [
  {
    initials: "ST",
    name: "Sunanda Talwar",
    title: "Founder & CEO",
    bio: "Sunanda is the founder of Utkrisht Alliance and the vision behind the house. She set out to build a different kind of luxury platform — one where culture, craft and commerce meet in the same room — and she holds the standard the brand is named for. From the properties the Alliance owns to the partners it chooses, the direction runs through her. She leads strategy, sets the bar for every room the house creates, and stays close to the work from first brief to final night.",
  },
  {
    initials: "PT",
    name: "Prachi Talwar",
    title: "Head of Brands & Partnerships",
    bio: "Prachi leads brands and partnerships, and is the first person most of our partners meet. Brands, agencies, creators and venues reach the Alliance through her. She builds the relationships that fill each room — pairing the right partners with the right moment — and carries them from first conversation to signed collaboration. Relationship-first and hands-on, she makes sure every partner is looked after and every placement is the right fit.",
  },
  {
    initials: "RT",
    name: "Ria Talwar",
    title: "Head of Marketing",
    bio: "Ria leads marketing — the brand's voice, presence and reach. She runs social media and advertising across the house's channels, shaping how each experience is seen, shared and remembered. From campaign to content to the stories that follow a night, she makes sure the work travels far beyond the room, and keeps the brand consistent, current and unmistakably Utkrisht across every platform.",
  },
];

export function About() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-4">
              A women-led luxury house · Toronto
            </p>
            <h1 className="text-5xl md:text-7xl mb-8">Who We Are</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Utkrisht Alliance creates and owns the rooms where luxury brands
              meet discerning audiences — at the intersection of luxury, culture
              and lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl mb-8">Our Story</h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Utkrisht Alliance was founded to close the gap between luxury
                  brands and the audiences that matter — a young media and events
                  house, built to be a trusted partner in the premium space. The
                  name says it plainly: an alliance — brands, creators, producers
                  and partners, brought together in one room.
                </p>
                <p>
                  We create and own the rooms where global luxury is lived —
                  across fashion and couture, beauty, art, spirits, luxury real
                  estate and the media production that carries each night outward.
                  We believe the finest brand moments aren't advertised; they're
                  lived, and remembered.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image divider */}
      <section className="relative h-[50vh]">
        <ImageWithFallback
          src="/images/photo-1762765685348-4bced247d12c.jpg"
          alt="An Utkrisht Alliance room"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Leadership */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-4">
              Women-led
            </p>
            <h2 className="text-4xl md:text-6xl mb-6">Leadership</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Utkrisht Alliance is founded, built and run by women — hands-on
              across the house, and backed by a network of producers, creatives
              and partners, from the first brief to the final night.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 max-w-6xl mx-auto">
            {LEADERS.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Portrait placeholder (gold monogram) — swap this block for
                    <ImageWithFallback src="/images/team-sunanda.jpg" alt={leader.name}
                    className="w-40 h-40 mx-auto mb-6 rounded-full object-cover border border-[#c7a468]/40" />
                    when the real photos arrive. */}
                <div className="w-40 h-40 mx-auto mb-6 rounded-full border border-[#c7a468]/40 bg-[#141B2B] flex items-center justify-center">
                  <span className="font-display text-5xl text-[#c7a468]">
                    {leader.initials}
                  </span>
                </div>
                <h3 className="text-2xl text-center mb-1">{leader.name}</h3>
                <p className="text-sm uppercase tracking-wider text-[#c7a468] text-center mb-5">
                  {leader.title}
                </p>
                <p className="text-gray-400 leading-relaxed">{leader.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl mb-14 text-center"
            >
              What we stand for
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
              {[
                {
                  word: "Excellence",
                  gloss:
                    "“Utkrisht” — Sanskrit for the finest, the elevated. The standard we hold.",
                },
                {
                  word: "Jalsa",
                  gloss:
                    "A celebration, a gathering. The room we create, and the feeling in it.",
                },
                {
                  word: "Impact",
                  gloss:
                    "The mark it leaves — carried outward, long after the night ends.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.word}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border-t border-zinc-800 pt-6"
                >
                  <h3 className="text-2xl mb-3 text-[#c7a468]">{item.word}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.gloss}</p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-300 text-lg leading-relaxed text-center max-w-3xl mx-auto"
            >
              We're a young house and selective by design — senior people on every
              project, and the whole of it under one roof: strategy, the room, the
              media and the reach. Boutique by choice; built for impact.
            </motion.p>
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
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Let's build something worth remembering.
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Tell us about your brand, or your event — and we'll come back with a
              considered approach, not a templated pitch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/partner"
                className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                Partner with us
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="px-12 py-5 border border-white text-white hover:bg-[#c7a468] hover:border-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
