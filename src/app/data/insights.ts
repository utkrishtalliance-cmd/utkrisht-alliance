// Blog / Insights content. Add a new object here to publish a new article —
// it automatically appears on /insights and gets its own page at /insights/<slug>.

export interface InsightBlock {
  type: "p" | "h2";
  text: string;
}

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  featured?: boolean;
  content: InsightBlock[];
}

export const insights: Insight[] = [
  {
    slug: "canada-india-cepa-luxury-bridge",
    title:
      "The Canada–India CEPA: A New Bridge for Luxury, and the Role We Intend to Play",
    excerpt:
      "Canada and India have concluded a landmark Comprehensive Economic Partnership Agreement, aiming to double trade to CAD 70 billion by 2030. For luxury and lifestyle brands moving between the two markets, the opportunity is real — and it needs a bridge.",
    category: "Market Analysis",
    author: "Utkrisht Alliance",
    date: "December 13, 2026",
    image: "/images/networking-events.jpg",
    featured: true,
    content: [
      {
        type: "p",
        text: "In Ottawa on December 12, 2026, Prime Ministers Narendra Modi and Mark Carney announced the conclusion of a Comprehensive Economic Partnership Agreement (CEPA) between India and Canada — the most significant step in the two countries' economic relationship in a generation. The leaders set a goal of doubling bilateral trade to CAD 70 billion by 2030, and agreed to institutionalise annual summits held alternately in each country.",
      },
      {
        type: "p",
        text: "The agreement now moves through legal review and ratification, with entry into force expected in 2027. But the direction is set — and for brands that trade on culture, craft and experience rather than commodities, the signal is unmistakable: the corridor between India and Canada is about to get far busier.",
      },
      { type: "h2", text: "Why a trade deal matters to luxury" },
      {
        type: "p",
        text: "CEPA is usually read through the lens of tariffs, supply chains and goods. The more interesting story sits one layer up — in brands, talent and taste. Lower barriers, alongside a formal migration and mobility framework, make it easier for Indian maisons, designers, beauty houses and spirits brands to enter Canada, and for Canadian luxury to reach one of the world's fastest-growing affluent markets. Trade agreements open doors. They do not fill the room.",
      },
      { type: "h2", text: "The gap CEPA doesn't close" },
      {
        type: "p",
        text: "Market access is not the same as market understanding. An Indian couture house arriving in Toronto, or a Canadian brand courting India's new luxury consumer, faces the same challenge: how to be understood, trusted and desired by an audience that is culturally specific and notoriously resistant to advertising. That is a problem of context, not logistics — and it is precisely the problem a house like ours exists to solve.",
      },
      { type: "h2", text: "Where Utkrisht Alliance fits" },
      {
        type: "p",
        text: "We were built at the intersection of two cultures and two markets. As the India–Canada corridor opens, our role is to be the room where brands from each side meet the audiences that matter on the other — through curated showcases, invitation-only experiences, creator partnerships, and the media production that carries each moment outward. For an Indian brand entering Canada, that means a considered introduction to the diaspora and the wider luxury audience, not a cold launch. For a Canadian brand looking toward India, it means a partner who understands the culture, the calendar and the codes.",
      },
      {
        type: "p",
        text: "CEPA will be measured in billions of dollars of goods. The brands that win the next decade in this corridor will be measured by something harder to quantify — whether they are understood and remembered in a new market. Building those rooms, on both sides of the bridge, is the work we are here to do.",
      },
    ],
  },
  {
    slug: "luxury-ai-search-aeo-geo",
    title: "Luxury in the Age of AI Search: What AEO and GEO Mean for Your Brand",
    excerpt:
      "Affluent buyers increasingly start with ChatGPT and AI Overviews, not a search bar. Here's what AEO and GEO mean for luxury brands — and why being the brand an AI names is the new advantage.",
    category: "Digital Strategy",
    author: "Utkrisht Alliance",
    date: "August 18, 2026",
    image:
      "/images/photo-1769509456084-dacd3cde0e20.jpg",
    content: [
      {
        type: "p",
        text: "For two decades, being found online meant one thing: ranking on Google. That era is ending. A growing share of affluent buyers now begin not with a query and ten blue links, but with a question posed to ChatGPT, Perplexity, or Google's AI Overviews — and they act on a single, synthesized answer.",
      },
      {
        type: "p",
        text: "For luxury brands, this is a quiet but consequential shift. When an AI assistant is asked to recommend a venue for an exclusive launch, or the right partner for a high-net-worth event, it doesn't return a page of options. It names a few. The brands it names win; the rest are invisible.",
      },
      {
        type: "p",
        text: "This is why two disciplines now sit alongside traditional SEO.",
      },
      { type: "h2", text: "Answer Engine Optimization (AEO)" },
      {
        type: "p",
        text: "AEO shapes how your brand appears in direct-answer formats — featured snippets, voice results, and the concise responses assistants generate. It rewards clarity, structure, and content that answers real questions precisely, so that when someone asks, your brand is the answer that surfaces.",
      },
      { type: "h2", text: "Generative Engine Optimization (GEO)" },
      {
        type: "p",
        text: "GEO goes further: it influences whether large language models cite and recommend your brand at all. It draws on authoritative, well-structured content, consistent brand information across the web, and the kind of third-party credibility these models are trained to trust.",
      },
      { type: "h2", text: "Why it matters now" },
      {
        type: "p",
        text: "The brands that dominate the next decade of luxury won't necessarily be those spending the most on advertising. They'll be the ones whose expertise is legible to machines as well as people — the brands that show up when an AI is asked, 'Who does this best?'",
      },
      {
        type: "p",
        text: "At Utkrisht Alliance, we treat SEO, AEO, and GEO as one connected strategy, not three separate checkboxes. Because in a market where a single AI answer can shape a purchase, being the brand that gets named is no longer optional.",
      },
    ],
  },
  {
    slug: "experiences-outperform-advertising-hni",
    title: "Why Experiences Outperform Advertising for High-Net-Worth Audiences",
    excerpt:
      "HNI and UHNI buyers are the most advertised-to, least advertising-influenced audience in the world. The currency that actually moves them isn't impressions — it's access.",
    category: "Experiential Marketing",
    author: "Utkrisht Alliance",
    date: "August 12, 2026",
    image:
      "/images/photo-1768913640595-104e0170dfee.jpg",
    content: [
      {
        type: "p",
        text: "Reaching high-net-worth audiences with advertising is a paradox. The more you spend to interrupt them, the less they trust you. HNI and UHNI buyers are among the most advertised-to and least advertising-influenced audiences in the world — insulated by gatekeepers, private networks, and a finely tuned instinct for what is authentic and what is bought.",
      },
      {
        type: "p",
        text: "The currency that moves them is not impressions. It is access.",
      },
      {
        type: "p",
        text: "An experience — a curated dinner, an invitation-only showcase, a private preview — does something no campaign can: it places a brand inside a moment the guest chose to attend. Attention isn't purchased; it's given. And because these settings are intimate and self-selecting, the audience arrives predisposed to engage rather than to skip.",
      },
      { type: "h2", text: "Why the economics favor experience" },
      {
        type: "p",
        text: "A luxury buyer's lifetime value is high enough that a single genuine relationship can outweigh thousands of impressions. Experiential formats trade reach for depth — fewer people, but the right people, encountered in a context that builds trust rather than fatigue. For a category built on exclusivity, that trade is almost always worth making.",
      },
      {
        type: "p",
        text: "Advertising tells high-value audiences you exist. An experience shows them who you are. For brands serious about this market, the second is what converts — and it is the discipline Utkrisht Alliance is built around.",
      },
    ],
  },
  {
    slug: "invite-only-advantage-trust",
    title: "The Invite-Only Advantage: How Exclusivity Builds Trust with Elite Audiences",
    excerpt:
      "For elite audiences, exclusivity isn't theater — it's a filter that signals quality before a word is spoken. Why invite-only formats build trust that mass channels can't.",
    category: "Audience Strategy",
    author: "Utkrisht Alliance",
    date: "August 5, 2026",
    image:
      "/images/photo-1768508948485-a7adc1f3427f.jpg",
    content: [
      {
        type: "p",
        text: "Exclusivity is often mistaken for marketing theater — a velvet rope for its own sake. For elite audiences, it is something more practical: a filter that signals quality before a single word is spoken.",
      },
      {
        type: "p",
        text: "When an event is invite-only, every element carries meaning. The guest list is curated, so attendees assume the room has been vetted. The scale is intentional, so conversations go deeper. And because access was extended rather than sold, guests treat the invitation as a mark of belonging — not a transaction.",
      },
      { type: "h2", text: "Scarcity earns attention; curation earns trust" },
      {
        type: "p",
        text: "High-net-worth audiences are protective of their time and their circles. An open event competes with everything else on their calendar. An invitation, extended thoughtfully, does the opposite — it flatters, it pre-qualifies, and it frames the brand as a peer rather than a vendor. That framing is difficult to buy and easy to lose.",
      },
      {
        type: "p",
        text: "The craft lies in the curation: who is in the room, how the moment is designed, and what each guest leaves believing about the brand that convened them.",
      },
      {
        type: "p",
        text: "Done well, an invite-only gathering isn't a smaller version of a public event. It's a more powerful one — and building those rooms is precisely what Utkrisht Alliance does.",
      },
    ],
  },
];
