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
    </div>
  );
}
