import { motion } from "motion/react";
import {
  Sparkles,
  Shirt,
  Droplet,
  Palette,
  Building2,
  Wine,
  Globe,
  Gem,
  Car,
  HeartPulse,
  Flower2,
  Music,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";
import { SHOW_NETWORKING } from "../featureFlags";

// Detailed overview of the Signature Experiences — one editorial row per vertical,
// each linking through to its full segment page. Order matches the home-page grid.
export function SignatureExperiences() {
  const experiences = [
    {
      icon: Sparkles,
      title: "Brand Showcases",
      description:
        "Immersive brand showcases and activations, staged as an experience a discerning audience chooses to walk into — and remembers afterward.",
      features: [
        "Immersive activations and set design",
        "Brand storytelling, told with restraint",
        "Private reveals and previews",
        "Hosted experiences and hospitality",
      ],
      image: "/images/photo-1769509456084-dacd3cde0e20.jpg",
      to: "/brand-showcases",
    },
    {
      icon: Shirt,
      title: "Fashion Shows",
      description:
        "Curated runway showcases for couture houses, emerging designers, and the jewellery and lifestyle labels that dress a discerning audience.",
      features: [
        "A single-house, uncrowded runway segment",
        "Editorial and social coverage of your collection",
        "Consent-based introductions to buyers and press",
      ],
      image: "/images/photo-1768913640595-104e0170dfee.jpg",
      to: "/fashion-shows",
    },
    {
      icon: Droplet,
      title: "Beauty & Grooming",
      description:
        "Curated showcases for beauty, grooming, fragrance and wellness houses — met in the hand, demonstrated, and remembered.",
      features: [
        "Skincare, cosmetics and complexion",
        "Men's grooming and barbering",
        "Fragrance and perfumery",
        "Wellness and spa beauty",
      ],
      image: "/images/beauty-grooming.jpg",
      to: "/beauty-grooming",
    },
    {
      icon: Palette,
      title: "Arts & Architecture",
      description:
        "A curated stage for fine art, design and luxury living — placed before collectors and the design-led homes that acquire it.",
      features: [
        "Painters, fine artists and galleries",
        "Interior, product and architectural design",
        "Luxury-home and design-led brands",
      ],
      image: "/images/arts-architecture.jpg",
      to: "/arts-architecture",
    },
    {
      icon: Building2,
      title: "Luxury Real Estate",
      description:
        "Curated property expositions presenting exceptional residences to qualified high-net-worth buyers — education-first, never a hard sell.",
      features: [
        "Developers across Canada and international markets",
        "Education-first showings and private viewings",
        "Qualified, consent-based introductions",
      ],
      image: "/images/photo-1660486615549-d50a6564e865.jpg",
      to: "/luxury-real-estate",
    },
    {
      icon: Wine,
      title: "Whisky & Spirits Salons",
      description:
        "Intimate curated salons of rare single malts and small-batch spirits — a story told at the right pace, for collectors and connoisseurs.",
      features: [
        "Rare, aged and small-batch expressions",
        "Guided, seated tastings",
        "Distillery and brand storytelling",
      ],
      image: "/images/whisky-salon.jpg",
      to: "/whisky-spirits",
    },
    {
      icon: Globe,
      title: "Travel & Leisure",
      description:
        "Curated showcases for luxury travel, hospitality and gastronomy houses — resorts, hotels, cruise and private aviation, bespoke travel, and the chefs who make a destination worth the table.",
      features: [
        "Resorts, private retreats and branded residences",
        "Cruise, yacht charter and private aviation",
        "Fine dining, gastronomy and destination restaurants",
      ],
      image: "/images/travel-leisure.jpg",
      to: "/travel-leisure",
    },
    {
      icon: Gem,
      title: "Watches & Jewellery",
      description:
        "Fine watchmaking and jewellery maisons — timepieces and high jewellery, presented in private viewings and appointments to collectors and creators.",
      features: [
        "Haute horlogerie and complications",
        "Fine and high jewellery, worn and tried",
        "Diamonds, rare stones and heritage maisons",
      ],
      image: "/images/watches-jewellery.jpg",
      to: "/watches-jewellery",
    },
    {
      icon: Car,
      title: "Luxury Automotive",
      description:
        "Luxury and performance marques — reveals, static displays and drive experiences, presented as craft to buyers and creators.",
      features: [
        "Luxury marques, supercars and performance",
        "Heritage, classics and restorations",
        "Electric and next-generation mobility",
      ],
      image: "/images/luxury-automotive.jpg",
      to: "/luxury-automotive",
    },
    {
      icon: HeartPulse,
      title: "Wellness & Longevity",
      description:
        "Luxury wellness, longevity and aesthetic houses — spas, clinics and movement brands, experienced and demonstrated before a discerning room.",
      features: [
        "Spas, retreats and wellness resorts",
        "Longevity and aesthetic medicine",
        "Fitness, nutrition and mindfulness",
      ],
      image: "/images/wellness-longevity.jpg",
      to: "/wellness-longevity",
    },
    {
      icon: Flower2,
      title: "Luxury Weddings",
      description:
        "The finest wedding houses in one room — venues, planners, designers, florists and caterers, presented to couples and families planning a celebration without compromise.",
      features: [
        "Venues, estates and destination weddings",
        "Planning, styling, décor and florals",
        "Catering, cakes and fine dining",
      ],
      image: "/images/weddings.jpg",
      to: "/weddings",
    },
    {
      icon: Music,
      title: "Live Entertainment & Shows",
      description:
        "Curated live entertainment — music, comedy and stage productions for a discerning audience, with a platform for talent and the brands who host the night.",
      features: [
        "Music and live performance",
        "Comedy, variety and stage productions",
        "Headline acts, hosts and sponsorship",
      ],
      image: "/images/live-entertainment.jpg",
      to: "/live-entertainment",
    },
    {
      icon: Users,
      title: "Invite-Only Networking",
      description:
        "Private, invitation-only evenings for a vetted circle of high-net-worth guests — discreet, considered, and built around who is in the room.",
      features: [
        "A guest list by registration and review",
        "Discreet brand presence and hosting",
        "Consent-based introductions, both sides opted in",
      ],
      image: "/images/networking-events.jpg",
      to: "/networking-events",
    },
  ].filter((e) => SHOW_NETWORKING || e.to !== "/networking-events");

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
            className="max-w-4xl mx-auto text-center"
          >
            <GoldRule center className="mb-6" />
            <h1 className="text-5xl md:text-7xl mb-8">Signature Experiences</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              The event properties we curate and own — each built around a
              distinct audience, and each an invitation to be featured in our
              founding season.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experiences */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border border-zinc-700 rounded-full">
                    <exp.icon size={36} className="text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl mb-4">{exp.title}</h2>
                  <p className="text-gray-300 text-lg mb-6">{exp.description}</p>
                  <ul className="space-y-3 mb-8">
                    {exp.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-400">
                        <span className="text-[#c7a468] mt-1">✦</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={exp.to}
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-wider border-b border-zinc-600 pb-1 hover:text-[#c7a468] hover:border-[#c7a468] transition-colors"
                  >
                    Explore {exp.title}
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Link to={exp.to} className="block group">
                    <div className="relative aspect-[4/3] overflow-hidden border border-zinc-800">
                      <ImageWithFallback
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Not limited to the above — bespoke enquiry */}
      <section className="py-16 bg-[#141B2B] border-y border-[#c7a468]/30">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-3">
              Beyond the above
            </p>
            <h2 className="text-2xl md:text-4xl mb-4">Don't see your Jalsa?</h2>
            <p className="text-gray-400 mb-8">
              The experiences above are where we begin, not the limit of what we
              create. If you have an event or celebration in mind that isn't
              listed here, tell us — we would be glad to help you bring it to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 border border-[#c7a468] text-[#c7a468] hover:bg-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-wider"
            >
              Tell us your idea
              <ArrowRight size={16} />
            </Link>
          </motion.div>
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
            <h2 className="text-4xl md:text-5xl mb-6">
              Be part of the founding season
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Founding-season places across our experiences are limited and
              offered by review. Tell us where your brand belongs, and we will be
              in touch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/partner"
                className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                Partner With Us
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="px-12 py-5 border border-white text-white hover:bg-[#c7a468] hover:border-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
