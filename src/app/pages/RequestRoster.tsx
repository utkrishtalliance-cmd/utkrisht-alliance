import { motion } from "motion/react";
import { Users, ArrowRight, Check } from "lucide-react";
import { GoldRule } from "../components/GoldRule";
import { useRef, useState } from "react";
import { WEB3FORMS_ACCESS_KEY, CONTACT_EMAIL } from "../config";
import { SliderCaptcha, type SliderCaptchaHandle } from "../components/SliderCaptcha";

// Dedicated influencer-roster request — kept separate from the general contact
// form so brand/agency roster leads arrive clean and pre-qualified. Delivery
// reuses the same Web3Forms inbox (tagged with a distinct subject) and the same
// hCaptcha + mailto-fallback safety net as Contact.

type RosterForm = {
  name: string;
  email: string;
  company: string;
  role: string;
  phone: string;
  website: string;
  category: string;
  budget: string;
  timeline: string;
  message: string;
};

const EMPTY: RosterForm = {
  name: "",
  email: "",
  company: "",
  role: "",
  phone: "",
  website: "",
  category: "",
  budget: "",
  timeline: "",
  message: "",
};

// Pre-filled mailto so a lead is never lost if the backend is unreachable.
function buildMailtoHref(d: RosterForm) {
  const subject = `Influencer roster request${d.name ? ` — ${d.name}` : ""}`;
  const body = [
    `Name: ${d.name}`,
    `Work email: ${d.email}`,
    `Company / brand: ${d.company}`,
    `Role / title: ${d.role}`,
    `Phone: ${d.phone}`,
    `Website / social: ${d.website}`,
    `Category of interest: ${d.category}`,
    `Budget range: ${d.budget}`,
    `Campaign timeline: ${d.timeline}`,
    "",
    "What they're looking for:",
    d.message,
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function RequestRoster() {
  const [formData, setFormData] = useState<RosterForm>(EMPTY);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "fallback"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaUnavailable, setCaptchaUnavailable] = useState(false);
  const captchaRef = useRef<SliderCaptchaHandle>(null);

  // Honeypot — sent to Web3Forms, which drops submissions where it's filled.
  const botRef = useRef<HTMLInputElement>(null);

  const resetCaptcha = () => {
    setCaptchaToken("");
    captchaRef.current?.reset();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaUnavailable && !captchaToken) {
      setStatus("error");
      setErrorMsg("Please complete the verification below before sending.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const keyConfigured = WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE";

    if (keyConfigured) {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `INFLUENCER ROSTER REQUEST — ${formData.name} — Utkrisht Alliance`,
            from_name: "Utkrisht Alliance Website",
            name: formData.name,
            email: formData.email,
            company: formData.company,
            role: formData.role,
            phone: formData.phone,
            website: formData.website,
            category: formData.category,
            budget: formData.budget,
            timeline: formData.timeline,
            message: formData.message,
            botcheck: botRef.current?.checked ?? false,
          }),
        });
        const data = await response.json();
        if (data.success) {
          setStatus("success");
          setFormData(EMPTY);
          resetCaptcha();
          return;
        }
        // Backend reachable but rejected — fall through to the email fallback.
      } catch {
        // Network error — fall through to the email fallback.
      }
    }

    // No backend configured yet, or delivery failed: open the visitor's email
    // app with the request pre-filled so the lead is never silently lost.
    window.location.href = buildMailtoHref(formData);
    setStatus("fallback");
    resetCaptcha();
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass =
    "w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors";
  const selectClass =
    "w-full px-4 py-3 bg-[#0A0F1A] border border-zinc-700 focus:border-white outline-none transition-colors";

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
            <p className="u-eyebrow mb-4">
              For brands &amp; agencies
            </p>
            <GoldRule center className="mb-6" />
            <h1 className="text-5xl md:text-7xl mb-8">Request the Roster</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              See the creators and influencers we partner with. Tell us about
              your brand and what you have in mind, and we'll send the roster
              that fits — curated to your category, not a mass list.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + what you'll receive */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl mb-8">Tell us about your brand</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClass} />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">
                    Work Email *
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm uppercase tracking-wider mb-2">
                    Company / Brand *
                  </label>
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} required className={inputClass} />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm uppercase tracking-wider mb-2">
                    Role / Title *
                  </label>
                  <input type="text" id="role" name="role" value={formData.role} onChange={handleChange} required className={inputClass} />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>

                <div>
                  <label htmlFor="website" className="block text-sm uppercase tracking-wider mb-2">
                    Website or Social *
                  </label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    required
                    placeholder="yourbrand.com or @yourbrand"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm uppercase tracking-wider mb-2">
                    Category of Interest
                  </label>
                  <select id="category" name="category" value={formData.category} onChange={handleChange} className={selectClass}>
                    <option value="">Select an option</option>
                    <option value="beauty-grooming">Beauty &amp; Grooming</option>
                    <option value="fashion">Fashion &amp; Couture</option>
                    <option value="travel-leisure">Travel &amp; Leisure</option>
                    <option value="watches-jewellery">Watches &amp; Jewellery</option>
                    <option value="luxury-automotive">Luxury Automotive</option>
                    <option value="wellness-longevity">Wellness &amp; Longevity</option>
                    <option value="weddings">Luxury Weddings</option>
                    <option value="live-entertainment">Live Entertainment</option>
                    <option value="food-beverage">Food &amp; Beverage</option>
                    <option value="multiple">Multiple / Not sure</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm uppercase tracking-wider mb-2">
                    Budget Range
                  </label>
                  <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={selectClass}>
                    <option value="">Select an option</option>
                    <option value="under-10k">Under $10,000</option>
                    <option value="10-25k">$10,000 – $25,000</option>
                    <option value="25-50k">$25,000 – $50,000</option>
                    <option value="50k-plus">$50,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-sm uppercase tracking-wider mb-2">
                    Campaign Timeline *
                  </label>
                  <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} required className={selectClass}>
                    <option value="">Select an option</option>
                    <option value="asap">ASAP</option>
                    <option value="1-3-months">1 – 3 months</option>
                    <option value="3-6-months">3 – 6 months</option>
                    <option value="exploring">Just exploring</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2">
                    What are you looking for?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="A little about the campaign, the audience you want to reach, or the kind of creators you have in mind."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Honeypot spam trap — bots fill this, humans never see it.
                    Web3Forms silently rejects any submission where it's set. */}
                <input
                  ref={botRef}
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Slide-to-verify challenge */}
                <SliderCaptcha
                  ref={captchaRef}
                  onVerify={(token) => {
                    setCaptchaToken(token);
                    if (status === "error") setStatus("idle");
                  }}
                  onExpire={() => setCaptchaToken("")}
                  onUnavailable={() => setCaptchaUnavailable(true)}
                  className="min-h-[44px]"
                />

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="u-btn u-btn--primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Sending..." : "Request the Roster"}                </button>

                {status === "success" && (
                  <p className="text-green-400 text-sm text-center">
                    Thank you — your request has been received. We'll send the
                    roster that fits within 24 business hours.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-400 text-sm text-center">{errorMsg}</p>
                )}
                {status === "fallback" && (
                  <p className="text-gray-300 text-sm text-center">
                    Opening your email app with your request ready to send. If it
                    doesn't open, email us directly at{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-[#c7a468]">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </form>
            </motion.div>

            {/* What you'll receive */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#141B2B] rounded-full flex items-center justify-center flex-shrink-0">
                  <Users size={20} className="text-white" />
                </div>
                <h2 className="text-3xl">What you'll receive</h2>
              </div>

              <ul className="space-y-5 text-gray-300 text-lg">
                {[
                  "A roster of creators and influencers matched to your category — not a mass list.",
                  "Audience, platform and content notes for each, so you can brief with confidence.",
                  "Rate guidance and how collaborations are structured with us.",
                  "A single point of contact to shape the campaign from here.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={20} className="text-[#c7a468] mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-zinc-800 pt-8">
                <p className="text-gray-400 leading-relaxed">
                  We review every request personally and respond within 24
                  business hours. Prefer email? Reach us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#c7a468] hover:text-white transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default RequestRoster;
