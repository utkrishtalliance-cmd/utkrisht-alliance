import { Link } from "react-router";
import { Instagram, Facebook, Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { SHOW_PHONE, SHOW_NETWORKING } from "../featureFlags";

// Lucide 0.487 has no Pinterest or TikTok glyph, so these are inline brand SVGs.
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-2 -2 28 28" fill="currentColor" aria-hidden="true" className="block">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function PinterestIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-2 -2 28 28" fill="currentColor" aria-hidden="true" className="block">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A0F1A] border-t border-zinc-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img
              src="/utkrisht-logo-wide.png"
              alt="Utkrisht Alliance"
              className="h-14 md:h-16 w-auto mb-5"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              A premier media & events company connecting luxury brands with high-value audiences worldwide.
            </p>
            <dl className="mt-6 rounded-xl border border-[#c7a468]/25 bg-[#141B2B]/60 p-4 space-y-1.5 text-xs leading-relaxed">
              <div>
                <dt className="inline text-[#c7a468]">Excellence</dt>
                <dd className="inline text-gray-400"> — “Utkrisht,” Sanskrit for the finest.</dd>
              </div>
              <div>
                <dt className="inline text-[#c7a468]">Jalsa</dt>
                <dd className="inline text-gray-400"> — the celebration, and the room we create.</dd>
              </div>
              <div>
                <dt className="inline text-[#c7a468]">Impact</dt>
                <dd className="inline text-gray-400"> — the mark it leaves, long after.</dd>
              </div>
            </dl>
            <div className="flex flex-nowrap items-center gap-4 mt-6">
              <a
                href="https://www.instagram.com/utkrishtalliance/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on Instagram"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <Instagram size={20} className="block" />
              </a>
              <a
                href="https://www.facebook.com/utkrishtalliance"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on Facebook"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <Facebook size={20} className="block" />
              </a>
              <a
                href="https://www.tiktok.com/@utkrishtalliance"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on TikTok"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <TikTokIcon size={20} />
              </a>
              <a
                href="https://www.pinterest.com/utkrishtalliance/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on Pinterest"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <PinterestIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/utkrisht-alliance/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on LinkedIn"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <Linkedin size={20} className="block" />
              </a>
              <a
                href="https://www.youtube.com/@UtkrishtAlliance"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utkrisht Alliance on YouTube"
                className="text-gray-400 hover:text-[#c7a468] transition-colors"
              >
                <Youtube size={20} className="block" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                About Us
              </Link>
              <Link to="/approach" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Approach
              </Link>
              <Link to="/services" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Services
              </Link>
              <Link to="/events" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Events
              </Link>
              <Link to="/partner" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Partner With Us
              </Link>
              <Link to="/request-roster" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Request Influencer Roster
              </Link>
              <Link to="/insights" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Insights
              </Link>
              <Link to="/creators" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Creators
              </Link>
              <Link to="/careers" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Careers
              </Link>
            </div>
          </div>

          {/* Signature Experiences */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Signature Experiences</h4>
            <div className="flex flex-col gap-3">
              <Link to="/brand-showcases" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Brand Showcases
              </Link>
              <Link to="/fashion-shows" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Fashion Shows
              </Link>
              <Link to="/beauty-grooming" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Beauty &amp; Grooming
              </Link>
              <Link to="/arts-architecture" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Arts &amp; Architecture
              </Link>
              <Link to="/luxury-real-estate" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Luxury Real Estate
              </Link>
              <Link to="/whisky-spirits" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Whisky &amp; Spirits Salons
              </Link>
              <Link to="/travel-leisure" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Travel &amp; Leisure
              </Link>
              <Link to="/watches-jewellery" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Watches &amp; Jewellery
              </Link>
              <Link to="/luxury-automotive" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Luxury Automotive
              </Link>
              <Link to="/wellness-longevity" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Wellness &amp; Longevity
              </Link>
              <Link to="/weddings" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Luxury Weddings
              </Link>
              <Link to="/live-entertainment" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                Live Entertainment &amp; Shows
              </Link>
              {SHOW_NETWORKING && (
                <Link to="/networking-events" className="text-gray-400 hover:text-[#c7a468] text-sm transition-colors">
                  Invite-Only Networking
                </Link>
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>
                  Toronto, Ontario, Canada
                  <span className="block text-gray-500 text-xs mt-1">
                    Operating globally across North America, Europe &amp; Asia
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>
                  <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">
                    Registered Office
                  </span>
                  717 Mohawk Road<br />
                  Ancaster, ON L9G 2X1<br />
                  Canada
                </span>
              </div>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <span className="flex flex-col">
                  <a href="mailto:info@utkrishtalliance.com" className="hover:text-[#c7a468] transition-colors">
                    info@utkrishtalliance.com
                  </a>
                  <a href="mailto:partnerships@utkrishtalliance.com" className="hover:text-[#c7a468] transition-colors">
                    partnerships@utkrishtalliance.com
                  </a>
                </span>
              </div>
              {SHOW_PHONE && (
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <Phone size={16} className="mt-1 flex-shrink-0" />
                  <span>
                    <a href="tel:+18777700321" className="hover:text-[#c7a468] transition-colors">
                      1-877-770-0321
                    </a>
                    <span className="block text-gray-500 text-xs mt-1">
                      Mon–Fri, 9:00 AM – 6:00 PM EST
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Utkrisht Alliance. All rights reserved.</p>
          <span className="hidden sm:inline text-zinc-700">·</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-[#c7a468] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#c7a468] transition-colors">
              Terms
            </Link>
            <Link to="/brand" className="hover:text-[#c7a468] transition-colors">
              Brand
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}