import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { GoldRule } from "../components/GoldRule";
import { useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { WEB3FORMS_ACCESS_KEY, CONTACT_EMAIL } from "../config";
import { SliderCaptcha, type SliderCaptchaHandle } from "../components/SliderCaptcha";
import { SHOW_PHONE, SHOW_NETWORKING } from "../featureFlags";
import { trackEvent } from "../analytics";

// Builds a pre-filled mailto: link so a lead is never lost, even when the
// delivery backend isn't configured yet or a submission fails.
function buildMailtoHref(d: {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
}) {
  const subject = `Website inquiry${d.name ? ` — ${d.name}` : ""}`;
  const body = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Company: ${d.company}`,
    `Area of interest: ${d.interest}`,
    "",
    "Message:",
    d.message,
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

// Values the Partner page deep-links with, so a sponsor lands on a form that
// already knows why they came.
const VALID_INTERESTS = [
  "founding-partnership",
  "exhibiting",
  "arts-architecture",
  "fashion-shows",
  "luxury-real-estate",
  "networking-events",
  "brand-showcases",
  "whisky-spirits",
  "beauty-grooming",
  "travel-leisure",
  "watches-jewellery",
  "luxury-automotive",
  "wellness-longevity",
  "weddings",
  "live-entertainment",
  "influencer-roster",
  "brand-strategy-consulting",
  "experiential-events",
  "exhibitions-trade-platforms",
  "media-production",
  "pr-partnerships",
  "website-development",
  "social-media-marketing",
  "brand-licensing-franchising",
  "advertisement",
  "other",
];

// Interests that get a distinct, triage-friendly subject prefix in the inbox.
// Anything not listed falls back to the generic "New inquiry" subject.
const SUBJECT_PREFIX: Record<string, string> = {
  "founding-partnership": "PARTNERSHIP",
  exhibiting: "PARTNERSHIP",
  "arts-architecture": "ARTS & ARCHITECTURE",
  "fashion-shows": "FASHION SHOWS",
  "luxury-real-estate": "LUXURY REAL ESTATE",
  "networking-events": "NETWORKING EVENTS",
  "brand-showcases": "BRAND SHOWCASES",
  "whisky-spirits": "WHISKY & SPIRITS",
  "beauty-grooming": "BEAUTY & GROOMING",
  "travel-leisure": "TRAVEL & LEISURE",
  "watches-jewellery": "WATCHES & JEWELLERY",
  "luxury-automotive": "LUXURY AUTOMOTIVE",
  "wellness-longevity": "WELLNESS & LONGEVITY",
  "weddings": "LUXURY WEDDINGS",
  "live-entertainment": "LIVE ENTERTAINMENT",
  "influencer-roster": "INFLUENCER ROSTER",
};

// Interests that land the visitor on a form with a message already started, so
// a brand requesting the roster doesn't face an empty box.
const DEFAULT_MESSAGES: Record<string, string> = {
  "influencer-roster":
    "We'd like to request your influencer and creator roster. A little about our brand and what we're looking to do: ",
};

export function Contact() {
  const [searchParams] = useSearchParams();
  const requestedInterest = searchParams.get("interest") ?? "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: VALID_INTERESTS.includes(requestedInterest)
      ? requestedInterest
      : "",
    message: DEFAULT_MESSAGES[requestedInterest] ?? "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "fallback"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Slide-to-verify state. `captchaToken` is set to a sentinel once the visitor
  // completes the slider; `captchaUnavailable` is retained for parity but never
  // flips (the slider has no external script that can fail).
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaUnavailable, setCaptchaUnavailable] = useState(false);
  const captchaRef = useRef<SliderCaptchaHandle>(null);

  // Honeypot — read at submit and sent to Web3Forms, which drops any submission
  // where this hidden field is filled. This is the real, server-side bot check.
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
            subject: SUBJECT_PREFIX[formData.interest]
              ? `${SUBJECT_PREFIX[formData.interest]} — ${formData.name} — Utkrisht Alliance`
              : `New inquiry from ${formData.name} — Utkrisht Alliance`,
            from_name: "Utkrisht Alliance Website",
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            interest: formData.interest,
            message: formData.message,
            botcheck: botRef.current?.checked ?? false,
          }),
        });
        const data = await response.json();
        if (data.success) {
          setStatus("success");
          trackEvent("contact_form_submit", {
            interest: formData.interest || "unspecified",
            method: "web3forms",
          });
          setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            interest: "",
            message: "",
          });
          resetCaptcha();
          return;
        }
        // Backend reachable but rejected — fall through to the email fallback.
      } catch {
        // Network error — fall through to the email fallback.
      }
    }

    // No backend configured yet, or delivery failed: open the visitor's email
    // app with the inquiry pre-filled so the lead is never silently lost.
    trackEvent("contact_form_submit", {
      interest: formData.interest || "unspecified",
      method: "mailto",
    });
    window.location.href = buildMailtoHref(formData);
    setStatus("fallback");
    resetCaptcha();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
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
            <h1 className="text-5xl md:text-7xl mb-8">Get In Touch</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Tell us about your brand, or your event — and we'll come back with a
              considered approach, not a templated pitch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl mb-8">Tell us about your project</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm uppercase tracking-wider mb-2">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm uppercase tracking-wider mb-2">
                    Area of Interest *
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0A0F1A] border border-zinc-700 focus:border-white outline-none transition-colors"
                  >
                    <option value="">Select an option</option>
                    <option value="founding-partnership">Founding Partnership / Sponsorship</option>
                    <option value="exhibiting">Exhibiting</option>
                    <option value="arts-architecture">Arts &amp; Architecture</option>
                    <option value="fashion-shows">Fashion Shows</option>
                    <option value="luxury-real-estate">Luxury Real Estate Exhibitions</option>
                    {SHOW_NETWORKING && (
                      <option value="networking-events">Invite-Only Networking Events</option>
                    )}
                    <option value="brand-showcases">Brand Showcases</option>
                    <option value="whisky-spirits">Whisky &amp; Spirits Festival</option>
                    <option value="beauty-grooming">Beauty &amp; Grooming</option>
                    <option value="travel-leisure">Travel &amp; Leisure</option>
                    <option value="watches-jewellery">Watches &amp; Jewellery</option>
                    <option value="luxury-automotive">Luxury Automotive</option>
                    <option value="wellness-longevity">Wellness &amp; Longevity</option>
                    <option value="weddings">Luxury Weddings</option>
                    <option value="live-entertainment">Live Entertainment &amp; Shows</option>
                    <option value="influencer-roster">Influencer Roster (for brands)</option>
                    <option value="brand-strategy-consulting">Brand Strategy &amp; Consulting</option>
                    <option value="experiential-events">Experiential Events</option>
                    <option value="exhibitions-trade-platforms">Exhibitions &amp; Trade Platforms</option>
                    <option value="media-production">Media &amp; Production</option>
                    <option value="pr-partnerships">PR &amp; Partnerships</option>
                    <option value="website-development">Website Development</option>
                    <option value="social-media-marketing">Social Media Marketing</option>
                    <option value="brand-licensing-franchising">Global Brand Licensing / Franchising</option>
                    <option value="advertisement">Advertisement</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-transparent border border-zinc-700 focus:border-white outline-none transition-colors resize-none"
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
                  className="u-btn u-btn--primary u-btn--no-chevron w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Sending..." : "Begin the Conversation"}
                  <Send size={16} />
                </button>

                {status === "success" && (
                  <p className="text-green-400 text-sm text-center">
                    Thank you — your message has been sent. We'll respond within
                    24 business hours.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-400 text-sm text-center">{errorMsg}</p>
                )}
                {status === "fallback" && (
                  <p className="text-gray-300 text-sm text-center">
                    Opening your email app with your message ready to send. If it
                    doesn't open, email us directly at{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="underline hover:text-[#c7a468]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl mb-8">Contact Information</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#141B2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Headquarters</h3>
                      <p className="text-gray-400">
                        Toronto, Ontario<br />
                        Canada
                      </p>
                      <p className="text-gray-500 text-sm mt-2">
                        Operating globally across North America, Europe, and Asia
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#141B2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Registered Office</h3>
                      <p className="text-gray-400">
                        717 Mohawk Road<br />
                        Ancaster, ON L9G 2X1<br />
                        Canada
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#141B2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Email</h3>
                      <a
                        href="mailto:info@utkrishtalliance.com"
                        className="text-gray-400 hover:text-[#c7a468] transition-colors"
                      >
                        info@utkrishtalliance.com
                      </a>
                      <br />
                      <a
                        href="mailto:partnerships@utkrishtalliance.com"
                        className="text-gray-400 hover:text-[#c7a468] transition-colors"
                      >
                        partnerships@utkrishtalliance.com
                      </a>
                    </div>
                  </div>

                  {SHOW_PHONE && (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#141B2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Phone</h3>
                      <a
                        href="tel:+18777700321"
                        className="text-gray-400 hover:text-[#c7a468] transition-colors"
                      >
                        1-877-770-0321
                      </a>
                      <p className="text-gray-500 text-sm mt-2">
                        Monday - Friday: 9:00 AM - 6:00 PM EST
                      </p>
                    </div>
                  </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
