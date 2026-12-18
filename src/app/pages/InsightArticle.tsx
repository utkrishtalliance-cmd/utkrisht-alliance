import { useParams, Link, Navigate } from "react-router";
import { useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GoldRule } from "../components/GoldRule";
import { insights } from "../data/insights";
import { setArticleMeta, applyPageMeta } from "../seo";

export function InsightArticle() {
  const { slug } = useParams();
  const article = insights.find((a) => a.slug === slug);

  // Feed this article's title/description to the shared SEO logic so the tab
  // title and meta are per-article (not the generic "Insights"). Keyed on slug
  // so it updates when navigating between articles; cleared on unmount.
  useEffect(() => {
    if (!article) return;
    setArticleMeta({
      title: `${article.title} — Utkrisht Alliance`,
      description: article.excerpt,
    });
    applyPageMeta(`/insights/${article.slug}`);
    return () => setArticleMeta(null);
  }, [article]);

  // Unknown slug → send readers back to the Insights index.
  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  // Normalise the human date ("December 13, 2026") to YYYY-MM-DD using local
  // components so the value doesn't shift across the UTC boundary.
  const isoDate = (() => {
    const d = new Date(article.date);
    if (isNaN(d.getTime())) return undefined;
    const p = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  })();

  const articleUrl = `https://www.utkrishtalliance.com/insights/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: articleUrl,
    headline: article.title,
    description: article.excerpt,
    image: `https://www.utkrishtalliance.com${article.image}`,
    articleSection: article.category,
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
    author: {
      "@type": "Organization",
      name: article.author,
      url: "https://www.utkrishtalliance.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "Utkrisht Alliance",
      logo: {
        "@type": "ImageObject",
        url: "https://www.utkrishtalliance.com/favicon-512.png",
      },
    },
  };

  return (
    <div className="min-h-screen pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#c7a468] transition-colors mb-10"
            >
              <ArrowLeft size={16} />
              Back to Insights
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="u-eyebrow text-sm mb-4">
                {article.category}
              </div>
              <GoldRule className="mb-6" />
              <h1 className="text-4xl md:text-6xl leading-tight mb-6">
                {article.title}
              </h1>
              <div className="flex items-center gap-6 text-sm text-gray-400 mb-10">
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{article.date}</span>
                </div>
              </div>
            </motion.div>

            <div className="relative aspect-[16/9] overflow-hidden mb-12">
              <ImageWithFallback
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              {article.content.map((block, i) =>
                block.type === "h2" ? (
                  <h2 key={i} className="text-2xl md:text-3xl mt-12 mb-4">
                    {block.text}
                  </h2>
                ) : (
                  <p
                    key={i}
                    className="text-gray-300 text-lg leading-relaxed mb-6"
                  >
                    {block.text}
                  </p>
                )
              )}
            </div>

            <div className="mt-16 pt-10 border-t border-zinc-800 text-center">
              <GoldRule center className="mb-6" />
              <p className="text-gray-400 mb-6">
                Ready to bring an idea like this to life?
              </p>
              <Link
                to="/partner"
                className="u-btn u-btn--primary"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default InsightArticle;
