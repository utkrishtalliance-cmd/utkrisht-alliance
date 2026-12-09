import {
  TrendingUp,
  Sparkles,
  Briefcase,
  Rocket,
  Building2,
  Camera,
  Users,
  Globe2,
  Share2,
  Award,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export interface ServiceContent {
  slug: string;
  icon: LucideIcon;
  title: string;
  /** Short one-liner, used on the Services hub card. */
  tagline: string;
  /** 1–2 sentence overview for the detail-page hero. */
  intro: string;
  features: string[];
  image: string;
}

export const SERVICES: ServiceContent[] = [
  {
    slug: "brand-strategy",
    icon: TrendingUp,
    title: "Brand Strategy & Consulting",
    tagline: "Strategic guidance to position your brand in the luxury market",
    intro:
      "Before the campaign or the event comes the thinking. We help luxury brands decide where to play, how to stand apart, and which audiences are worth pursuing.",
    features: [
      "Market entry strategy for new regions",
      "Brand positioning & differentiation",
      "Luxury audience targeting & insights",
      "Competitive analysis & benchmarking",
    ],
    image: "/images/photo-1758633854736-8973bcd84dd1.jpg",
  },
  {
    slug: "experiential-events",
    icon: Sparkles,
    title: "Experiential Events",
    tagline: "Unforgettable experiences that captivate and engage",
    intro:
      "The moments people remember aren't advertised to them — they're lived. We design and produce experiences that place a brand inside a room its audience chose to be in.",
    features: [
      "High-fashion runway shows",
      "Live entertainment & performances",
      "Private VIP networking events",
      "Cultural & celebration experiences",
    ],
    image: "/images/photo-1579254216656-3c0c16a3bdd6.jpg",
  },
  {
    slug: "corporate-events",
    icon: Briefcase,
    title: "Corporate & Bespoke Events",
    tagline:
      "End-to-end production of corporate and private events, to a single exacting standard",
    intro:
      "From conferences and award galas to private celebrations, we produce events end to end — to a single exacting standard, from first brief to final strike.",
    features: [
      "Conferences, summits & award galas",
      "Private celebrations & milestone events",
      "Venue, catering & hospitality management",
      "On-site production, from brief to final strike",
    ],
    image: "/images/founding-gala.jpg",
  },
  {
    slug: "brand-activations",
    icon: Rocket,
    title: "Brand Activations & Product Launches",
    tagline:
      "Launch moments designed to make a new product the thing everyone is talking about",
    intro:
      "A launch is the chance to make a product the thing everyone in the room is talking about. We build the concept, the environment and the moment around it.",
    features: [
      "Creative concept & theming for the launch moment",
      "Immersive pop-ups, installations & branded environments",
      "Product reveals, live demos & first-look experiences",
      "Curated guest list and on-brand hospitality",
      "Launch-day production, capture & social rollout",
    ],
    image: "/images/photo-1505373877841-8d25f7d46678.jpg",
  },
  {
    slug: "exhibitions",
    icon: Building2,
    title: "Exhibitions & Trade Platforms",
    tagline: "Professional showcases that drive business results",
    intro:
      "Showcases built to drive business, not just footfall — expositions, buyer-matchmaking showcases and B2B platforms where the right people meet.",
    features: [
      "Luxury real estate expositions",
      "Qualified-buyer & lead generation",
      "Industry-specific trade shows",
      "B2B matchmaking platforms",
    ],
    image: "/images/photo-1762028892701-692dc360db08.jpg",
  },
  {
    slug: "media-production",
    icon: Camera,
    title: "Media & Production",
    tagline: "Premium content that elevates your brand story",
    intro:
      "Premium content that carries a brand's story beyond the room — ad films, photography, aftermovies and the digital content that keeps the moment working.",
    features: [
      "Commercial ad films & campaigns",
      "High-end brand photography",
      "Event coverage & aftermovies",
      "Digital content creation",
    ],
    image: "/images/photo-1634812930988-141ddf8ecab3.jpg",
  },
  {
    slug: "pr-partnerships",
    icon: Users,
    title: "PR & Partnerships",
    tagline: "Strategic relationships that amplify your reach",
    intro:
      "Earned attention and the right alliances. We build the relationships — media, influencers, sponsors and partners — that amplify a brand's reach.",
    features: [
      "Influencer collaborations & management",
      "Sponsorship strategy & activation",
      "Strategic brand alliances",
      "Media relations & press coverage",
    ],
    image: "/images/photo-1696861270495-7f35c35c3273.jpg",
  },
  {
    slug: "website-development",
    icon: Globe2,
    title: "Website Development",
    tagline: "Cutting-edge digital experiences for luxury brands",
    intro:
      "The digital front door for a luxury brand — custom design, commerce and booking, built fast and found first across search and AI.",
    features: [
      "Custom luxury website design",
      "E-commerce & booking platforms",
      "Mobile-responsive development",
      "Performance optimization",
      "Search, answer & generative engine optimization (SEO, AEO, GEO)",
    ],
    image: "/images/photo-1642602519174-0318c786f6d8.jpg",
  },
  {
    slug: "social-media",
    icon: Share2,
    title: "Social Media Marketing",
    tagline: "Engaging digital campaigns that drive brand awareness",
    intro:
      "Digital campaigns that build awareness and community — strategy, content, paid media and the analytics to prove it worked.",
    features: [
      "Content strategy & creation",
      "Paid advertising campaigns",
      "Community management & engagement",
      "Analytics & performance tracking",
    ],
    image: "/images/photo-1769596722541-40dedee6789d.jpg",
  },
  {
    slug: "licensing-franchising",
    icon: Award,
    title: "Global Brand Licensing / Franchising",
    tagline: "Expand your brand's reach through strategic licensing and franchising",
    intro:
      "Grow a brand into new markets through structured licensing and franchising — agreements, territory rights, compliance and the partnerships that make expansion work.",
    features: [
      "International licensing agreements",
      "Franchise development & expansion",
      "Brand compliance & quality control",
      "Territory rights & partnership structuring",
    ],
    image: "/images/photo-1723853310542-a9d2d84f5fa2.jpg",
  },
  {
    slug: "advertising",
    icon: Megaphone,
    title: "Advertisement",
    tagline: "360° advertising solutions across every channel and format",
    intro:
      "360° advertising across every channel and format — digital, out-of-home, broadcast, print, and the search, display and video that ties it together.",
    features: [
      "Digital & programmatic advertising",
      "Out-of-home & billboard campaigns",
      "Print, broadcast & radio media",
      "Influencer & sponsored content",
      "Event & experiential advertising",
      "Search, display & video ads",
    ],
    image: "/images/photo-1760180139823-527522243bae.jpg",
  },
];

export function serviceBySlug(slug?: string): ServiceContent | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
