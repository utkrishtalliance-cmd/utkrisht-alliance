import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { trackEvent } from "../analytics";

const LEADERS = [
  {
    eyebrow: "Our Founder",
    initials: "ST",
    photo: "/images/team-sunanda.webp",
    name: "Sunanda Talwar",
    title: "Founder & CEO",
    lead: "A designer's eye, a host's instinct, and an uncompromising standard.",
    bio: "Sunanda built Utkrisht Alliance around a simple conviction: the finest brand moments are designed, not advertised. An Arts graduate of the University of Delhi with a designer's eye and a lasting love of interiors, she moves easily between New Delhi, where she grew up, and Canada, where she has built her life for over a decade — and brings both into the rooms the house creates. She has a rare gift for occasion, turning even the smallest gathering into something spectacular and alive. That instinct runs through everything Utkrisht makes: spaces where heritage and contemporary luxury meet, considered to the last detail and held to the standard the brand is named for — from the first brief to the final night.",
  },
  {
    initials: "PT",
    photo: "/images/team-prachi.webp",
    name: "Prachi Talwar",
    title: "Head of Brands & Partnerships",
    bio: "Prachi leads brand strategy, client development and partnerships at Utkrisht Alliance. She holds bachelor's and master's degrees in Information Systems from the University of Missouri, and built her corporate career in business intelligence and analytics across the United States and Canada — pairing a head for numbers with a natural ability to connect with people. A content creator herself, she understands both what brands set out to achieve and how creators earn the trust of their audiences, and brings both perspectives to winning new clients and building partnerships around clear business goals.",
  },
  {
    initials: "RT",
    photo: "/images/team-ria.webp",
    name: "Ria Talwar",
    title: "Head of Marketing",
    bio: "Ria leads marketing at Utkrisht Alliance — the brand's voice, presence and reach. A computer science graduate of the University of Saskatchewan, she pairs that analytical training with a genuine passion for fashion and design. Marketing is her strongest suit: she knows how to grow an audience and turn attention into lasting presence, and she brings that instinct to every campaign that carries the house's name.",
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
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="max-w-3xl"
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

      {/* Leadership — alternating editorial rows */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
          {/* Section intro — women-led folded in, no divider band */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-20"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-5">
              The people
            </p>
            <h2 className="text-4xl md:text-5xl mb-6">The house behind the name</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Utkrisht Alliance is founded and run by women, backed by a network
              of producers, creatives and partners — senior people on every
              project, from the first brief to the final night.
            </p>
          </motion.div>

          {/* Leaders — same row rhythm for everyone, image side alternates.
              4:5 rectangular portrait frame; empty `photo` shows the monogram. */}
          <div className="space-y-20 lg:space-y-28">
            {LEADERS.map((leader, index) => {
              const imageRight = index % 2 === 0;
              return (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
                >
                  <div className={imageRight ? "" : "md:order-last"}>
                    {leader.eyebrow && (
                      <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-5">
                        {leader.eyebrow}
                      </p>
                    )}
                    <h3
                      className={
                        leader.lead
                          ? "text-4xl md:text-5xl mb-2"
                          : "text-3xl md:text-4xl mb-2"
                      }
                    >
                      {leader.name}
                    </h3>
                    <p className="font-display italic text-lg md:text-xl text-[#c7a468] mb-6">
                      {leader.title}
                    </p>
                    {leader.lead && (
                      <p className="text-gray-200 text-xl leading-relaxed mb-6">
                        {leader.lead}
                      </p>
                    )}
                    <p className="text-gray-400 leading-relaxed">{leader.bio}</p>
                  </div>

                  <div
                    className={
                      imageRight ? "md:order-last" : "md:order-first"
                    }
                  >
                    <div className="relative aspect-[4/5] border border-[#c7a468]/30 bg-[#141B2B] overflow-hidden flex items-center justify-center">
                      {leader.photo ? (
                        <ImageWithFallback
                          src={leader.photo}
                          alt={leader.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span className="font-display text-7xl text-[#c7a468]">
                          {leader.initials}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {/* We're hiring */}
      <section className="py-20 bg-[#141B2B] border-y border-[#c7a468]/25">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-4">
              We're expanding
            </p>
            <h2 className="text-3xl md:text-5xl mb-5">
              Come build the house with us
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              We're growing, and looking for exceptional people to grow with us —
              across events, brand, creative and production. If that sounds like
              you, we'd love to hear from you.
            </p>
            <a
              href="mailto:careers@utkrishtalliance.com?subject=Joining%20Utkrisht%20Alliance"
              onClick={() => trackEvent("hiring_cta_click")}
              className="px-12 py-5 bg-[#c7a468] text-black hover:bg-white transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              We're hiring — get in touch
              <ArrowRight size={16} />
            </a>
          </motion.div>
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
