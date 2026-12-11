import { motion } from "motion/react";
import { Target, Eye, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl mb-8">Who We Are</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Utkrisht Alliance is a Toronto-based media and events house. We
              create and own the rooms where luxury brands meet discerning
              audiences — sophisticated experiences at the intersection of luxury,
              culture, and lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Section */}
      <section className="relative h-[60vh]">
        <ImageWithFallback
          src="/images/photo-1762765685348-4bced247d12c.jpg"
          alt="Corporate event"
          className="w-full h-full object-cover"
        />
      </section>

      {/* The name, the belief */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl mb-14 leading-tight"
            >
              We believe the finest brand moments aren't advertised — they're
              lived, and remembered.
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
              className="text-gray-300 text-lg leading-relaxed"
            >
              We're a young house, and selective by design — senior people on
              every project, hands-on from first brief to final strike. Boutique
              by choice; built for impact.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <Eye size={32} className="text-white" />
                <h2 className="text-3xl">Vision</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                To become the platform where premium brands and discerning
                audiences connect — the rooms where luxury is lived, not
                advertised, and partnerships are built to last.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <Target size={32} className="text-white" />
                <h2 className="text-3xl">Mission</h2>
              </div>
              <ul className="space-y-4 text-gray-300 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Deliver world-class events that exceed expectations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Build meaningful brand exposure for our partners</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">•</span>
                  <span>Create high-value business ecosystems</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl mb-4">What Sets Us Apart</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center p-8 border border-zinc-800"
            >
              <Award size={40} className="mx-auto mb-6 text-white" />
              <h3 className="text-xl mb-4">Toronto & Beyond</h3>
              <p className="text-gray-400">
                Rooted in Toronto, connecting luxury brands with the audiences and markets that matter
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-8 border border-zinc-800"
            >
              <Award size={40} className="mx-auto mb-6 text-white" />
              <h3 className="text-xl mb-4">Owned Properties</h3>
              <p className="text-gray-400">
                Our own curated experiences across fashion, beauty, art, spirits, real estate and lifestyle
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-8 border border-zinc-800"
            >
              <Award size={40} className="mx-auto mb-6 text-white" />
              <h3 className="text-xl mb-4">One House</h3>
              <p className="text-gray-400">
                Strategy, the room, the media and the reach — handled end to end, under one roof
              </p>
            </motion.div>
          </div>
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
                  Founded with a vision to bridge the gap between luxury brands and
                  discerning audiences, Utkrisht Alliance is a new media and events
                  house, built to be a trusted partner in the premium events and
                  media landscape.
                </p>
                <p>
                  Operating from Toronto, we build experiences designed to
                  resonate with the audiences that matter — connecting global
                  luxury with the rooms where it is lived. Our focus spans fashion
                  and couture, beauty, art, spirits, luxury real estate, and the
                  media production that carries each room outward.
                </p>
                <p>
                  What drives us is the belief that exceptional experiences create
                  lasting value. Whether it's connecting a luxury brand with its ideal
                  customers or facilitating high-value business relationships, we approach
                  every project with meticulous attention to detail and a commitment to
                  excellence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership — women-led */}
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
              across the house, from the first brief to the final night.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 max-w-6xl mx-auto">
            {[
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
            ].map((leader, index) => (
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
    </div>
  );
}
