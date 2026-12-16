import { Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { SHOW_MEDIA_PAGE } from "../featureFlags";

type NavChild = { to: string; label: string };
type NavItem = { to?: string; label: string; alignRight?: boolean; children?: NavChild[] };

// Grouped nav: a handful of top-level items, with the long tails folded into
// dropdowns so the header stays light. Overview pages sit as the first child
// ("About Us", "All Services", "All Experiences") rather than making the parent
// both a link and a menu.
const NAV: NavItem[] = [
  { to: "/", label: "Home" },
  {
    label: "About",
    children: [
      { to: "/about", label: "About Us" },
      { to: "/approach", label: "Approach" },
      { to: "/insights", label: "Insights" },
      { to: "/careers", label: "Careers" },
      ...(SHOW_MEDIA_PAGE ? [{ to: "/media", label: "Media" }] : []),
    ],
  },
  {
    label: "Services",
    children: [
      { to: "/services", label: "All Services" },
      { to: "/services/experiential-events", label: "Experiential Events" },
      { to: "/services/media-production", label: "Media & Production" },
      { to: "/services/pr-partnerships", label: "PR & Partnerships" },
      { to: "/services/licensing-franchising", label: "Licensing & Franchising" },
      { to: "/services/advertising", label: "Advertising" },
    ],
  },
  {
    label: "Experiences",
    alignRight: true,
    children: [
      { to: "/signature-experiences", label: "All Experiences" },
      { to: "/brand-showcases", label: "Brand Showcases" },
      { to: "/fashion-shows", label: "Fashion Shows" },
      { to: "/beauty-grooming", label: "Beauty & Grooming" },
      { to: "/arts-architecture", label: "Arts & Architecture" },
      { to: "/luxury-real-estate", label: "Luxury Real Estate" },
      { to: "/whisky-spirits", label: "Whisky & Spirits" },
      { to: "/travel-leisure", label: "Travel & Leisure" },
      { to: "/watches-jewellery", label: "Watches & Jewellery" },
      { to: "/luxury-automotive", label: "Luxury Automotive" },
      { to: "/wellness-longevity", label: "Wellness & Longevity" },
      { to: "/weddings", label: "Luxury Weddings" },
      { to: "/live-entertainment", label: "Live Entertainment & Shows" },
    ],
  },
  { to: "/events", label: "Events" },
  { to: "/creators", label: "Creators" },
  { to: "/contact", label: "Contact" },
];

// Highlighted calls to action, shown after the main links.
const CTAS: NavChild[] = [
  { to: "/partner", label: "Partner With Us" },
  { to: "/request-roster", label: "Influencer Roster" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const linkClass = (active: boolean) =>
    `link-underline whitespace-nowrap text-sm uppercase tracking-wider transition-colors hover:text-[#c7a468] ${
      active ? "text-[#c7a468]" : "text-gray-400"
    }`;

  const isActive = (to?: string) => !!to && location.pathname === to;
  const groupActive = (item: NavItem) =>
    !!item.children?.some((c) => location.pathname === c.to);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 ${
        isOpen ? "" : "transition-all duration-300"
      } ${
        isOpen
          ? "bg-[#0A0F1A] py-5 bottom-0 overflow-y-auto"
          : scrolled
            ? "bg-[#0A0F1A]/90 backdrop-blur-lg py-3"
            : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between gap-6">
          <Link to="/" aria-label="Utkrisht Alliance — home" className="inline-flex items-center shrink-0">
            <img
              src="/utkrisht-logo-wide.png"
              alt="Utkrisht Alliance"
              className="h-9 md:h-11 lg:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-7">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button
                    className={`inline-flex items-center gap-1 ${linkClass(groupActive(item))}`}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className="transition-transform group-hover:rotate-180"
                    />
                  </button>
                  {/* pt-3 bridges the gap so the menu doesn't close between button and panel */}
                  <div
                    className={`absolute top-full ${
                      item.alignRight ? "right-0" : "left-0"
                    } pt-3 hidden group-hover:block group-focus-within:block`}
                  >
                    <div className="min-w-[14rem] bg-[#0A0F1A] border border-zinc-800 py-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className={`block whitespace-nowrap px-5 py-2.5 text-sm uppercase tracking-wider transition-colors hover:text-[#c7a468] hover:bg-white/5 ${
                            isActive(child.to) ? "text-[#c7a468]" : "text-gray-400"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.to} to={item.to!} className={linkClass(isActive(item.to))}>
                  {item.label}
                </Link>
              )
            )}
            {CTAS.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="whitespace-nowrap text-xs xl:text-sm uppercase tracking-wide xl:tracking-wider border border-[#c7a468] text-[#c7a468] px-3 xl:px-4 py-2 transition-colors hover:bg-[#c7a468] hover:text-black"
              >
                {c.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden text-white text-sm uppercase tracking-wider border border-white/40 px-4 py-2 transition-colors hover:border-[#c7a468] hover:text-[#c7a468]"
            aria-expanded={isOpen}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              // Instant exit: the nav background turns transparent on close,
              // so an animated exit would overlap the hero text.
              exit={{ opacity: 0, height: 0, transition: { duration: 0 } }}
              className="xl:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-5 pt-6 pb-4">
                {NAV.map((item) =>
                  item.children ? (
                    <div key={item.label}>
                      <p className="text-xs uppercase tracking-[0.25em] text-[#c7a468] mb-3">
                        {item.label}
                      </p>
                      <div className="flex flex-col gap-3 pl-4 border-l border-zinc-800">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className={linkClass(isActive(child.to))}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link key={item.to} to={item.to!} className={linkClass(isActive(item.to))}>
                      {item.label}
                    </Link>
                  )
                )}
                {CTAS.map((c, i) => (
                  <Link
                    key={c.to}
                    to={c.to}
                    className={`${i === 0 ? "mt-2 " : ""}border border-[#c7a468] text-[#c7a468] px-4 py-3 text-sm uppercase tracking-wider text-center transition-colors hover:bg-[#c7a468] hover:text-black`}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
