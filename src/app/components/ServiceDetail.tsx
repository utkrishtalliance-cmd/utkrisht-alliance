import { motion } from "motion/react";
import { Link, Navigate, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GoldRule } from "./GoldRule";
import { SERVICES, serviceBySlug } from "../data/servicesData";

export function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;
  const others = SERVICES.filter((s) => s.slug !== service.slug);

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
            className="max-w-3xl"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-gray-400 hover:text-[#c7a468] transition-colors mb-10"
            >
              <ArrowLeft size={14} />
              All Services
            </Link>
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 border border-zinc-700 rounded-full">
              <Icon size={36} className="text-white" />
            </div>
            <GoldRule className="mb-6" />
            <h1 className="text-4xl md:text-6xl mb-6">{service.title}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">{service.intro}</p>
          </motion.div>
        </div>
      </section>

      {/* Image + What's included */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden border border-zinc-800"
            >
              <ImageWithFallback
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-3xl md:text-4xl mb-6">What's included</h2>
              <ul className="space-y-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <span className="text-[#c7a468] mt-1">✦</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 px-10 py-4 bg-white text-black hover:bg-[#c7a468] transition-colors text-sm uppercase tracking-wider inline-flex items-center gap-2"
              >
                Discuss this service
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="py-24 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <GoldRule center className="mb-6" />
          <h2 className="text-3xl md:text-4xl mb-12 text-center">More of what we do</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {others.map((s) => {
              const OIcon = s.icon;
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group p-6 border border-zinc-800 hover:border-[#c7a468] transition-colors flex flex-col items-center text-center gap-3"
                >
                  <OIcon
                    size={24}
                    className="text-gray-400 group-hover:text-[#c7a468] transition-colors"
                  />
                  <span className="text-sm text-gray-300">{s.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
