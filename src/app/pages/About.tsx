import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const FOUNDER = {
  initials: "ST",
  name: "Sunanda Talwar",
  title: "Founder & CEO",
  lead:
    "A founder at home in two cultures — building where they meet.",
  bio: "Born and raised in New Delhi and based in Canada for over a decade, Sunanda founded Utkrisht Alliance to bring together the two worlds she knows best: culture and fashion. An Arts graduate of the University of Delhi with a designer's eye and a lasting love of interiors, she pairs creative instinct with a genuinely international perspective. She has a rare gift for occasion — turning even the smallest gathering into something spectacular and alive. That instinct shapes everything the house creates: rooms where heritage and contemporary luxury meet, considered to the last detail and held to the standard the brand is named for, from the first brief to the final night.",
};

const PARTNERS = [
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
    bio: "Ria leads marketing at Utkrisht Alliance — the brand's voice, presence and reach. A computer science graduate of the University of Saskatchewan, she found her passion in fashion and design and built it into her own venture: an e-commerce Indian couture label she owns and runs. That blend of analytical training and creative entrepreneurship makes marketing her strongest suit — she knows how to grow an audience and turn attention into lasting presence, and she brings that instinct to every campaign that carries the house's name.",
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

      {/* Leadership — founder feature + partners */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          {/* Founder feature */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-5">
                Our Founder
              </p>
              <h2 className="text-4xl md:text-5xl mb-2">{FOUNDER.name}</h2>
              <p className="font-display italic text-xl text-[#c7a468] mb-8">
                {FOUNDER.title}
              </p>
              <p className="text-gray-200 text-xl leading-relaxed mb-6">
                {FOUNDER.lead}
              </p>
              <p className="text-gray-400 leading-relaxed">{FOUNDER.bio}</p>
            </motion.div>

            {/* Founder portrait (4:5 frame). */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="md:order-last"
            >
              <div className="relative aspect-[4/5] border border-[#c7a468]/30 overflow-hidden">
                <ImageWithFallback
                  src="/images/team-sunanda.webp"
                  alt={FOUNDER.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>

          {/* Women-led divider */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto text-center mb-16"
          >
            <div className="flex items-center justify-center gap-6 mb-4">
              <span className="h-px w-12 bg-zinc-700" />
              <span className="font-display text-2xl uppercase tracking-[0.25em]">
                Women-led
              </span>
              <span className="h-px w-12 bg-zinc-700" />
            </div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Founded, built and run by women — backed by a network of producers,
              creatives and partners, from the first brief to the final night.
            </p>
          </motion.div>

          {/* Partners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
            {PARTNERS.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* 4:5 portrait frame. Add a `photo: "/images/team-<name>.webp"`
                    to a partner to show their headshot; empty shows the monogram. */}
                <div className="relative aspect-[4/5] border border-[#c7a468]/30 bg-[#141B2B] overflow-hidden flex items-center justify-center mb-6">
                  {partner.photo ? (
                    <ImageWithFallback
                      src={partner.photo}
                      alt={partner.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="font-display text-7xl text-[#c7a468]">
                      {partner.initials}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl mb-1">{partner.name}</h3>
                <p className="font-display italic text-lg text-[#c7a468] mb-4">
                  {partner.title}
                </p>
                <p className="text-gray-400 leading-relaxed">{partner.bio}</p>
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
