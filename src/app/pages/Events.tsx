import { motion } from "motion/react";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";
import { Link } from "react-router";
import { SITE } from "../seo";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Toggle for the "Past Events" showcase. Kept OFF until we have events to show
// as a new business. Flip to `true` to bring the section back.
const SHOW_PAST_EVENTS = false;

type UpcomingEvent = {
  title: string;
  /** Last day of the event, ISO `YYYY-MM-DD`. Drives the staleness guard below. */
  endsOn: string;
  date: string;
  location: string;
  capacity?: string;
  description: string;
  /** Short, evergreen one-liner for the "Our Flagship Events" grid (no date). */
  flagship?: string;
  image: string;
  /** Optional object-position class when a centre crop loses the subject. */
  imagePosition?: string;
  status: string;
};

// NOTE — The 6ix Dram serves alcohol: it needs an AGCO Industry Promotional
// permit filed at least 30 days ahead (allow up to 3 weeks' review), Smart Serve
// certified staff, and — for any brand without an LCBO listing — a market
// research structure to source product legally.
//
// Venues are listed as "to be announced" until contracts are signed — naming a
// room we haven't booked is the kind of detail an HNI audience checks.
//
// NOTE — Utkrisht Éclat involves cosmetic sampling: samples are for adult guests,
// no therapeutic or medical claims are made or permitted, and brands remain
// responsible for Health Canada cosmetic/NHP compliance (see the Beauty & Grooming
// segment page).
const ALL_UPCOMING: UpcomingEvent[] = [
  {
    title: "The 6ix Dram",
    endsOn: "2027-10-21",
    date: "Thursday, October 21, 2027",
    location: "Downtown Toronto — venue to be announced",
    capacity: "Festival tasting · ticketed (general admission + Collector's Table)",
    description:
      "A festival-scale whisky tasting — single malts and small-batch spirits from celebrated distilleries, poured across the floor. General admission for enthusiasts, and a Collector's Table tier for the rare pours and time with the makers. Part of our founding season.",
    flagship: "Rare single malts and small-batch spirits, a festival tasting",
    image: "/images/photo-1768508948485-a7adc1f3427f.jpg",
    status: "Save the Date",
  },
  {
    title: "Utkrisht Éclat",
    endsOn: "2027-02-24",
    date: "Wednesday, February 24, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "Creators & enthusiasts · ticketed, press & trade by invitation",
    description:
      "A multi-brand beauty showcase — skincare, cosmetics, fragrance, grooming and wellness brands presenting side by side to beauty and lifestyle creators and enthusiasts, with press and trade attending by invitation. Hands-on discovery, live demonstrations and content moments made for sharing. Part of our founding season.",
    flagship: "Multi-brand beauty and grooming, discovered with creators",
    image: "/images/beauty-grooming.jpg",
    status: "Save the Date",
  },
  {
    title: "Utkrisht Voyage",
    endsOn: "2027-06-05",
    date: "Saturday, June 5, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "Discerning travellers & creators · by invitation",
    description:
      "A curated luxury travel and leisure showcase — resorts, hotels, cruise and private aviation, and bespoke travel houses presenting to a room of discerning high-net-worth travellers and lifestyle creators. Destination lounges, private consultations, and the journeys worth planning for. Part of our founding season.",
    flagship: "Luxury travel and leisure houses, the journeys worth planning",
    image: "/images/travel-leisure.jpg",
    status: "Save the Date",
  },
  {
    title: "Utkrisht Real Estate & Senior Living Summit",
    endsOn: "2027-04-29",
    date: "Thursday, April 29, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "400–600 delegates · by registration",
    description:
      "Three tracks in one room: international luxury residential, branded residences, and later-living residences.",
    flagship: "Luxury property and later-living residences, each year",
    image: "/images/photo-1660486615549-d50a6564e865.jpg",
    status: "Save the Date",
  },
  {
    title: "Utkrisht Salon des Arts",
    endsOn: "2027-11-18",
    date: "Thursday, November 18, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "100–120 guests · by invitation",
    description:
      "An evening for fine art, design and architecture — a curated hang of painters and makers alongside the collectors and design-led homes that acquire them. Timed to Toronto's autumn art season.",
    flagship: "Fine art, design and architecture, in the autumn art season",
    image: "/images/arts-architecture.jpg",
    status: "Save the Date",
  },
  {
    title: "Utkrisht Couture",
    endsOn: "2027-05-15",
    date: "Saturday, May 15, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "350–500 guests · ticketed, front row & suites by invitation",
    description:
      "A bridal and occasion-wear showcase with private appointment suites and designer-led presentations — ticketed seats, with the front row and appointment suites by invitation — giving commissions ample time ahead of the winter wedding and event season.",
    flagship: "Designer-led bridal and occasion wear, ahead of the wedding season",
    image: "/images/photo-1773745060497-4cc1df774c72.jpg",
    status: "Save the Date",
  },
  {
    title: "Jalsa — The Founding Gala",
    endsOn: "2027-12-11",
    date: "Saturday, December 11, 2027",
    location: "Toronto, Ontario — venue to be announced",
    capacity: "300–450 guests · black tie, by invitation & table reservation",
    description:
      "The founding season's finale — a black-tie Jalsa bringing together the founding partners, guests and talent of the first year. Excellence, Jalsa, impact, under one roof.",
    flagship: "The black-tie finale of the season, under one roof",
    image: "/images/founding-gala.jpg",
    status: "Save the Date",
  },
];

// 2028 season preview — a forward look to build anticipation. These are planned
// properties with target months only: no fixed dates or venues are published
// until contracts are signed (see the disclaimer rendered under the section).
// Keep the order chronological by month.
type SeasonPreviewEvent = {
  title: string;
  window: string;
  blurb: string;
  /** Tag a property introduced for the 2028 season. */
  isNew?: boolean;
};

const SEASON_2028: SeasonPreviewEvent[] = [
  {
    title: "Utkrisht Éclat",
    window: "February 2028",
    blurb: "The beauty and grooming showcase returns, with creators and discovery at its heart.",
  },
  {
    title: "Utkrisht Horology & High Jewellery Salon",
    window: "March 2028",
    blurb: "A new intimate salon for fine watchmaking and high jewellery, by private appointment.",
    isNew: true,
  },
  {
    title: "Real Estate & Senior Living Summit",
    window: "April 2028",
    blurb: "Luxury residential, branded residences and later-living, together in one room.",
  },
  {
    title: "Utkrisht Couture",
    window: "May 2028",
    blurb: "Designer-led bridal and occasion wear, ahead of the wedding season.",
  },
  {
    title: "Utkrisht Voyage",
    window: "June 2028",
    blurb: "Luxury travel and leisure houses, and the journeys worth planning for.",
  },
  {
    title: "Utkrisht Marques",
    window: "September 2028",
    blurb: "A new showcase for luxury automotive — the arrival, the craft, the marque.",
    isNew: true,
  },
  {
    title: "The 6ix Dram",
    window: "October 2028",
    blurb: "The festival-scale tasting of rare single malts and small-batch spirits returns.",
  },
  {
    title: "Utkrisht Salon des Arts",
    window: "November 2028",
    blurb: "Fine art, design and architecture, timed to the autumn art season.",
  },
  {
    title: "Jalsa",
    window: "December 2028",
    blurb: "The black-tie gala that closes the year. Excellence, Jalsa, impact.",
  },
];

export function Events() {
  // Staleness guard: an event disappears from "Upcoming" the day after it ends,
  // so a lapsed date can never sit here advertising itself as open.
  const today = new Date().toISOString().slice(0, 10);
  const upcomingEvents = ALL_UPCOMING.filter((e) => e.endsOn >= today).sort(
    (a, b) => a.endsOn.localeCompare(b.endsOn)
  );

  // Owned event properties for the "Our Flagship Events" grid. Driven by the same
  // ALL_UPCOMING source (any event with a `flagship` blurb), sorted by date, so the
  // grid can never drift out of sync with the calendar again.
  const flagshipProperties = ALL_UPCOMING.filter((e) => e.flagship).sort(
    (a, b) => a.endsOn.localeCompare(b.endsOn)
  );

  // schema.org Event structured data — helps the founding-season events surface
  // in search. Venues are "to be announced", so location is the host city.
  const eventsJsonLd = upcomingEvents.map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.endsOn,
    endDate: e.endsOn,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: e.description,
    image: [SITE.url + e.image],
    url: SITE.url + "/events",
    location: {
      "@type": "Place",
      name: e.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Toronto",
        addressRegion: "ON",
        addressCountry: "CA",
      },
    },
    organizer: { "@type": "Organization", name: SITE.name, url: SITE.url },
  }));

  const pastEvents = [
    {
      title: "Luxury Lifestyle Gala 2025",
      date: "December 2025",
      highlights: "250+ attendees, 30+ luxury brands, $2M+ in deals",
      image: "/images/photo-1773745060497-4cc1df774c72.jpg",
    },
    {
      title: "Fashion Forward Showcase 2025",
      date: "October 2025",
      highlights: "15 designers, 500+ fashion enthusiasts, media coverage",
      image: "/images/photo-1769509456084-dacd3cde0e20.jpg",
    },
    {
      title: "Real Estate Excellence Awards",
      date: "September 2025",
      highlights: "200+ industry leaders, 25 awards, networking gala",
      image: "/images/photo-1762765685348-4bced247d12c.jpg",
    },
    {
      title: "VIP Networking Soirée",
      date: "July 2025",
      highlights: "100 HNI attendees, exclusive venue, curated experiences",
      image: "/images/photo-1764068866740-506ba4cf64e4.jpg",
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      {/* Hero */}
      <section className="relative py-28 md:py-32 bg-[#0A0F1A] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 u-glow-gold opacity-80" />
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p variants={rise} className="u-eyebrow md:text-sm mb-8">
              Founding Season · 2027
            </motion.p>
            <motion.h1 variants={rise} className="text-5xl md:text-7xl mb-8">
              Events
            </motion.h1>
            <motion.div variants={rise} className="mb-8 flex justify-center">
              <GoldRule immediate delay={0.4} />
            </motion.div>
            <motion.p variants={rise} className="text-xl text-gray-300 leading-relaxed">
              Seven owned properties for our founding season — each a recurring room
              built around a discerning audience, beginning this February.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <GoldRule className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Upcoming Events</h2>
            <p className="text-gray-400 text-lg">
              Join us at our flagship events designed to create exceptional value
            </p>
          </motion.div>

          {upcomingEvents.length === 0 && (
            <p className="text-gray-400 text-lg">
              Our next season is being finalised.{" "}
              <Link to="/contact" className="underline hover:text-[#c7a468]">
                Register your interest
              </Link>{" "}
              and we'll let you know as soon as dates are confirmed.
            </p>
          )}

          <div className="space-y-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className={`w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 ${event.imagePosition ?? ""}`}
                  />
                  <div className="absolute top-4 right-4 bg-white text-black px-4 py-2 text-sm uppercase tracking-wider">
                    {event.status}
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl mb-4">{event.title}</h3>
                  <p className="text-gray-300 mb-6">{event.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-gray-400">
                      <Calendar size={20} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <MapPin size={20} />
                      <span>{event.location}</span>
                    </div>
                    {event.capacity && (
                      <div className="flex items-center gap-3 text-gray-400">
                        <Users size={20} />
                        <span>{event.capacity}</span>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    className="u-btn u-btn--primary"
                  >
                    Register Interest                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events — shelved until we have events to showcase as a new
          business. Flip SHOW_PAST_EVENTS (top of file) to true to restore it. */}
      {SHOW_PAST_EVENTS && (
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-6xl mb-4">Past Events</h2>
            <p className="text-gray-400 text-lg">
              A showcase of our successful events and their impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A] via-[#0A0F1A]/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-sm text-gray-400 mb-2">{event.date}</p>
                  <h3 className="text-2xl mb-3">{event.title}</h3>
                  <p className="text-gray-300 text-sm">{event.highlights}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Flagship Properties */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-6xl mb-4">Our Flagship Events</h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Utkrisht Alliance creates and owns its event properties — each built
              around a distinct audience and a fixed point in the year
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {flagshipProperties.map((property, index) => (
              <motion.div
                key={property.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 border border-zinc-800 hover:border-[#c7a468] transition-colors"
              >
                <h3 className="text-xl mb-3">{property.title}</h3>
                <p className="text-gray-400 text-sm">{property.flagship}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2028 Season Preview */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <GoldRule center className="mb-6" />
            <p className="text-[#c7a468] text-sm tracking-[0.2em] uppercase mb-4">
              Looking Ahead
            </p>
            <h2 className="text-4xl md:text-6xl mb-4">The 2028 Season</h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              The founding season continues, and grows. A first look at the 2028
              calendar, with new properties joining the roster.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {SEASON_2028.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="p-6 border border-zinc-800 hover:border-[#c7a468] transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[#c7a468] text-xs tracking-wider uppercase">
                    {event.window}
                  </span>
                  {event.isNew && (
                    <span className="text-[10px] tracking-wider uppercase border border-[#c7a468] text-[#c7a468] px-2 py-0.5">
                      New for 2028
                    </span>
                  )}
                </div>
                <h3 className="text-lg mb-2">{event.title}</h3>
                <p className="text-gray-400 text-sm">{event.blurb}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-gray-500 text-xs text-center max-w-2xl mx-auto mt-10">
            Indicative 2028 calendar. Months are a guide, and all dates remain
            provisional and subject to change until venue contracts are confirmed.
            A quarterly invitation-only networking salon series runs alongside the
            season.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <GoldRule center className="mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6">
              Be Part of Something Extraordinary
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Whether as an attendee, exhibitor, or sponsor, discover how you can
              participate in our events
            </p>
            <Link
              to="/partner"
              className="u-btn u-btn--primary"
            >
              Explore Opportunities            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Events;
