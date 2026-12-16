import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Globe, Users, Building2, Briefcase } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";
import { SHOW_NETWORKING } from "../featureFlags";

// Shared "expensive" easing + rise, used to stagger the hero in on load.
const EASE = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// Toggle for the hero's "Explore Our Work" button. Kept OFF until we have real
// work to showcase as a new business. Flip to `true` to restore the original
// two-button hero (Explore Our Work primary + Partner With Us secondary).
const SHOW_EXPLORE_WORK = false;

export function Home() {
  const services = [
    "Owned Experiences",
    "Luxury Events",
    "Exhibitions",
    "Media & Film",
    "Brand Partnerships",
  ];

  const experiences: {
    title: string;
    description: string;
    image: string;
    to?: string;
  }[] = [
    {
      title: "Brand Showcases",
      description: "Immersive experiences that elevate brands",
      image: "/images/photo-1769509456084-dacd3cde0e20.jpg",
      to: "/brand-showcases",
    },
    {
      title: "Fashion Shows",
      description: "Curated runway experiences for luxury brands",
      image: "/images/photo-1768913640595-104e0170dfee.jpg",
      to: "/fashion-shows",
    },
    {
      title: "Beauty & Grooming",
      description: "Curated showcases for beauty, grooming and fragrance houses",
      image: "/images/beauty-grooming.jpg",
      to: "/beauty-grooming",
    },
    {
      title: "Arts & Architecture",
      description: "Curated showcases spanning fine art, design, and luxury living spaces",
      image: "/images/arts-architecture.jpg",
      to: "/arts-architecture",
    },
    {
      title: "Luxury Real Estate Exhibitions",
      description: "Premium property showcases that connect developers with buyers",
      image: "/images/photo-1660486615549-d50a6564e865.jpg",
      to: "/luxury-real-estate",
    },
    {
      title: "Whisky & Spirits Salons",
      description: "Curated tastings of rare single malts and small-batch spirits",
      image: "/images/whisky-salon.jpg",
      to: "/whisky-spirits",
    },
    {
      title: "Travel & Leisure",
      description: "Luxury travel, resorts, hospitality and fine-dining houses",
      image: "/images/travel-leisure.jpg",
      to: "/travel-leisure",
    },
    {
      title: "Watches & Jewellery",
      description: "Fine watchmaking and jewellery maisons, met in private viewings",
      image: "/images/watches-jewellery.jpg",
      to: "/watches-jewellery",
    },
    {
      title: "Luxury Automotive",
      description: "Marques, supercars and heritage classics, experienced up close",
      image: "/images/luxury-automotive.jpg",
      to: "/luxury-automotive",
    },
    {
      title: "Wellness & Longevity",
      description: "Luxury spas, longevity and wellbeing houses, experienced in person",
      image: "/images/wellness-longevity.jpg",
      to: "/wellness-longevity",
    },
    {
      title: "Luxury Weddings",
      description: "The finest wedding houses — venues, planners, décor and catering",
      image: "/images/weddings.jpg",
      to: "/weddings",
    },
    {
      title: "Live Entertainment & Shows",
      description: "Music, comedy and stage productions for a discerning audience",
      image: "/images/live-entertainment.jpg",
      to: "/live-entertainment",
    },
    {
      title: "Invite-Only Networking Events",
      description: "Exclusive connections for high-value audiences",
      image: "/images/networking-events.jpg",
      to: "/networking-events",
    },
  ].filter((e) => SHOW_NETWORKING || e.to !== "/networking-events");

  const features = [
    {
      icon: Building2,
      title: "Owned Experiences",
      description:
        "We create and own our event properties — rooms brands partner into, not advertising they rent.",
    },
    {
      icon: Users,
      title: "Curated Audiences",
      description:
        "Every room is built around who's in it — by registration and review, not mass reach.",
    },
    {
      icon: Globe,
      title: "Toronto & Beyond",
      description:
        "Rooted in Toronto, built to connect luxury brands with the audiences and markets that matter.",
    },
    {
      icon: Briefcase,
      title: "End-to-End Execution",
      description:
        "Strategy, the room, the media and the reach — one house, first brief to final strike.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero — editorial maison: type is the statement, no stock photo */}
      <section className="relative min-h-screen flex justify-center [align-items:safe_center] overflow-hidden pt-32 pb-16">
        {/* soft gold light cast behind the headline (grain is site-wide) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 u-glow-gold" />

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
          className="container mx-auto px-6 z-20 text-center"
        >
          <motion.p
            variants={rise}
            className="text-xs md:text-sm tracking-[0.4em] uppercase text-[#c7a468] mb-10"
          >
            Founding Season · 2027
          </motion.p>

          <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tight mb-10">
            <motion.span variants={rise} className="block">
              Curating the Rooms
            </motion.span>
            <motion.span
              variants={rise}
              className="block italic text-[#e6d0a1]"
            >
              Where Luxury Lives
            </motion.span>
          </h1>

          <motion.div variants={rise} className="mb-10 flex justify-center">
            <GoldRule immediate delay={0.55} />
          </motion.div>

          <motion.p
            variants={rise}
            className="text-lg md:text-xl text-gray-300/90 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            A media &amp; events house that builds and owns its rooms — the
            curated experiences where luxury brands meet the discerning,
            high-value audiences advertising can't reach. Toronto-made, where
            excellence meets <span className="italic text-[#e6d0a1]">jalsa</span>.
          </motion.p>

          <motion.div
            variants={rise}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {SHOW_EXPLORE_WORK ? (
              <>
                <Link
                  to="/media"
                  className="group px-9 py-4 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2"
                >
                  Explore Our Work
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  to="/partner"
                  className="px-9 py-4 border border-white/80 text-white hover:bg-[#c7a468] hover:border-[#c7a468] hover:text-black transition-colors text-sm uppercase tracking-[0.15em] inline-flex items-center justify-center"
                >
                  Partner With Us
                </Link>
              </>
            ) : (
              <Link
                to="/partner"
                className="group px-9 py-4 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2"
              >
                Partner With Us
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Services Strip */}
      <section className="py-8 border-y border-zinc-800 overflow-hidden">
        <div className="flex gap-8 animate-scroll">
          {[...services, ...services].map((service, index) => (
            <div
              key={index}
              className="text-gray-400 uppercase tracking-wider text-sm whitespace-nowrap"
            >
              {service} •
            </div>
          ))}
        </div>
      </section>

      {/* Signature Experiences */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Signature Experiences</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our owned event properties — each a curated room built around an
              audience luxury brands want to reach
            </p>
            <Link
              to="/signature-experiences"
              className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-[#c7a468] hover:text-[#e6d0a1] transition-colors"
            >
              View all Signature Experiences
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden aspect-[4/3] cursor-pointer w-full md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]"
              >
                <ImageWithFallback
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A] via-[#0A0F1A]/40 to-transparent transition-all duration-500 group-hover:via-[#0A0F1A]/60" />
                {/* gold frame draws on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-4 border border-[#c7a468]/0 transition-colors duration-500 group-hover:border-[#c7a468]/60"
                />
                {exp.to && (
                  <Link
                    to={exp.to}
                    aria-label={`${exp.title} — learn more`}
                    className="absolute inset-0 z-10"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 p-8 transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="font-display text-2xl md:text-3xl mb-2">{exp.title}</h3>
                  <p className="text-gray-300 text-sm">{exp.description}</p>
                  {exp.to && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-[#c7a468] opacity-0 -translate-y-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                      Explore
                      <ArrowRight size={12} />
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Not limited to the above — bespoke enquiry */}
          <div className="max-w-2xl mx-auto text-center mt-16">
            <h3 className="text-2xl md:text-3xl mb-3">Don't see your Jalsa?</h3>
            <p className="text-gray-400 mb-6">
              These are where we begin, not the limit of what we create. If you
              have an event or celebration in mind that isn't listed here, tell
              us — we would be glad to help you bring it to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-[#c7a468] border-b border-[#c7a468]/50 pb-1 hover:border-[#c7a468] transition-colors"
            >
              Tell us your idea
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Beauty brands — influencer roster callout */}
      <section className="py-16 bg-[#141B2B] border-y border-[#c7a468]/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto text-center md:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#c7a468] mb-3">
                For Brands
              </p>
              <h2 className="text-2xl md:text-4xl mb-3">Our influencer &amp; creator roster</h2>
              <p className="text-gray-400 max-w-xl">
                Request the roster of influencers and creators we partner with
                across our activations and events.
              </p>
            </div>
            <Link
              to="/request-roster"
              className="flex-shrink-0 px-8 py-4 bg-[#c7a468] text-black hover:bg-white transition-colors text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Request the Roster
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Partner With */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Who We Partner With</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We work with luxury and lifestyle brands whose audiences are
              discerning, high-value, and hard to reach through advertising alone
              — global houses entering new markets, and ambitious brands reaching
              the audiences that matter.
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              "Luxury Brands",
              "Fashion Houses",
              "Beauty & Grooming",
              "Artists & Galleries",
              "Design & Architecture",
              "Real Estate & Developers",
              "Spirits & Distilleries",
              "Private Members' Clubs",
              "Hospitality",
              "Hotels & Resorts",
              "Luxury Tourism",
              "Airlines & Aviation",
              "Cruise Lines",
              "HNI / UHNI Audiences",
            ].map((v) => (
              <span
                key={v}
                className="px-5 py-2 border border-zinc-700 rounded-full text-sm text-gray-300 uppercase tracking-wider"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why Utkrisht Alliance */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Why Utkrisht Alliance</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-zinc-700 rounded-full">
                  <feature.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">How We Work</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A disciplined path from first conversation to measurable impact.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { n: "01", t: "Discovery", d: "We learn your brand, your goals, and the audience you want in the room." },
              { n: "02", t: "Strategy", d: "We design the concept, format, and guest experience around that intent." },
              { n: "03", t: "Execution", d: "We produce every detail end to end — media, moments, and logistics." },
              { n: "04", t: "Impact", d: "We measure what mattered and turn it into lasting relationships." },
            ].map((s, index) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-[#c7a468] text-sm tracking-[0.3em] mb-3">{s.n}</div>
                <h3 className="text-xl mb-2">{s.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.d}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-gray-300 hover:text-[#c7a468] transition-colors border-b border-zinc-600 hover:border-[#c7a468] pb-1"
            >
              See how we work
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Founding Season — closing invitation */}
      <section className="py-28 bg-[#0A0F1A]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <GoldRule center className="mb-6" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#c7a468]">
              Founding Season · 2027
            </span>
            <h2 className="text-4xl md:text-6xl mt-4 mb-6">Get in at the founding</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              We're a new house, and we're building deliberately. Our founding
              season is a limited first chapter — a small series of curated
              events, beginning this February, and a select circle of founding
              partners.
            </p>
            <p className="text-gray-400 leading-relaxed mb-12">
              It's the ground floor, and the best seat we'll ever offer. If you want
              your brand in these rooms from the very first, this is the moment.
            </p>
            <Link
              to="/partner"
              className="px-12 py-5 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
            >
              Become a Founding Partner
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
