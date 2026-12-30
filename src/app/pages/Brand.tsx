import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Download, Check, Copy, X } from "lucide-react";
import { GoldRule } from "../components/GoldRule";

// Brand kit for designers, press and partners. Files live in /public/brand and
// the source copies (with a README) in /brand at the repo root. The guideline
// values below (clear space, minimum sizes, CMYK) are working defaults: confirm
// them with the founders before they are treated as final brand law.

const B = "/brand/";

type Asset = {
  name: string;
  file: string;
  tile: string; // tailwind bg for the preview tile
  format: string;
  size: string;
  use: string;
  tall?: boolean;
};

const LOGOS: Asset[] = [
  {
    name: "Horizontal, gold tagline (transparent)",
    file: "utkrisht-logo-horizontal-gold-transparent.png",
    tile: "bg-white",
    format: "PNG, transparent",
    size: "1760 × 576",
    use: "The full lock-up with a gold tagline, so it reads on both light and dark backgrounds. Use this as the default transparent logo.",
  },
  {
    name: "Horizontal, gold (refresh)",
    file: "utkrisht-logo-horizontal-gold-light.png",
    tile: "bg-white",
    format: "PNG, white background",
    size: "427 × 140",
    use: "Refreshed gold lock-up for light backgrounds. A compact web-resolution version; ask for the high-res or transparent file for print.",
  },
  {
    name: "Horizontal, transparent",
    file: "utkrisht-logo-horizontal-transparent.png",
    tile: "bg-[#0A0F1A]",
    format: "PNG, transparent",
    size: "1760 × 576",
    use: "Dark backgrounds only. The tagline is white, so it disappears on light — use the gold-tagline version above for light backgrounds.",
  },
  {
    name: "Horizontal, navy",
    file: "utkrisht-logo-horizontal-navy.png",
    tile: "bg-[#0A0F1A]",
    format: "PNG, navy background",
    size: "782 × 256",
    use: "Ready-made on brand navy: web, email signatures, slide decks.",
  },
  {
    name: "Horizontal, black",
    file: "utkrisht-logo-horizontal-black.jpg",
    tile: "bg-black",
    format: "JPG, black background",
    size: "1760 × 576",
    use: "Highest-resolution horizontal. Video end cards, print on black.",
  },
  {
    name: "Horizontal, light",
    file: "utkrisht-logo-horizontal-white-bg.jpg",
    tile: "bg-white",
    format: "JPG, white background",
    size: "1776 × 576",
    use: "Light backgrounds. The tagline is outlined and faint, so avoid small sizes.",
  },
  {
    name: "Stacked, square",
    file: "utkrisht-logo-stacked-navy.jpg",
    tile: "bg-[#0A0F1A]",
    format: "JPG, navy background",
    size: "1024 × 1024",
    use: "Social avatars, profile pictures, app icons, sponsor grids.",
    tall: true,
  },
];

const EMBLEM: Asset = {
  name: "Emblem",
  file: "utkrisht-emblem-transparent.png",
  tile: "bg-white",
  format: "PNG, transparent",
  size: "390 × 370",
  use: "The gold leaf mark on its own. Works on light and dark. Favicons, stamps, watermarks.",
};

const MOTION: Asset = {
  name: "Animated orb, still",
  file: "utkrisht-logo-orb-vertical.webp",
  tile: "bg-black",
  format: "WebP, vertical",
  size: "921 × 2000",
  use: "Story and reel intros, event screens, LED walls.",
};

const COLOURS = [
  { name: "Midnight Navy", hex: "#0A0F1A", rgb: "10, 15, 26", cmyk: "62, 42, 0, 90", note: "Primary background", dark: true },
  { name: "Alliance Gold", hex: "#C7A468", rgb: "199, 164, 104", cmyk: "0, 18, 48, 22", note: "Accent, links, buttons" },
  { name: "Gold highlight", hex: "#F5C570", rgb: "245, 197, 112", cmyk: "0, 20, 54, 4", note: "Logo gradient, light end" },
  { name: "Gold shade", hex: "#C49142", rgb: "196, 145, 66", cmyk: "0, 26, 66, 23", note: "Logo gradient, dark end" },
  { name: "White", hex: "#FFFFFF", rgb: "255, 255, 255", cmyk: "0, 0, 0, 0", note: "Tagline and body on dark", border: true },
  { name: "Slate grey", hex: "#9CA3AF", rgb: "156, 163, 175", cmyk: "11, 7, 0, 31", note: "Secondary text on dark" },
];

const MISUSE: { label: string; style: React.CSSProperties; tile?: string }[] = [
  { label: "Don't stretch or squash", style: { transform: "scaleX(1.5)" } },
  { label: "Don't recolour", style: { filter: "hue-rotate(150deg) saturate(1.6)" } },
  { label: "Don't rotate or tilt", style: { transform: "rotate(-12deg)" } },
  { label: "Don't add shadows or effects", style: { filter: "drop-shadow(6px 6px 3px rgba(255,0,0,0.8)) blur(0.6px)" } },
  { label: "Don't use on low contrast", style: { opacity: 0.45 }, tile: "bg-[#c7a468]" },
  { label: "Don't crowd the logo", style: {}, tile: "bg-[#0A0F1A]" },
];

function CopyChip({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#c7a468] transition-colors"
      aria-label={`Copy ${value}`}
    >
      <span className="font-mono text-sm">{value}</span>
      {done ? <Check size={13} className="text-[#c7a468]" /> : <Copy size={13} className="opacity-50" />}
    </button>
  );
}

function AssetCard({ a, tall }: { a: Asset; tall?: boolean }) {
  return (
    <div className="border border-zinc-800 bg-[#0d1320] flex flex-col">
      <div
        className={`${a.tile} ${tall || a.tall ? "h-72" : "h-44"} flex items-center justify-center p-6 ${
          a.tile === "bg-white" ? "" : "border-b border-zinc-800"
        }`}
      >
        <img src={B + a.file} alt={`Utkrisht Alliance logo: ${a.name}`} className="max-h-full max-w-full object-contain" />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg text-white mb-1">{a.name}</h3>
        <p className="text-xs uppercase tracking-wider text-[#c7a468] mb-3">
          {a.format} · {a.size}
        </p>
        <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">{a.use}</p>
        <a
          href={B + a.file}
          download
          className="inline-flex items-center justify-center gap-2 border border-[#c7a468] text-[#c7a468] px-4 py-2 text-sm uppercase tracking-wider transition-colors hover:bg-[#c7a468] hover:text-black"
        >
          <Download size={14} /> Download
        </a>
      </div>
    </div>
  );
}

const H2 = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div className="mb-10">
    <GoldRule className="mb-5" />
    <h2 className="text-3xl md:text-4xl text-white mb-3">{children}</h2>
    {sub && <p className="text-gray-400 max-w-2xl leading-relaxed">{sub}</p>}
  </div>
);

export function Brand() {
  return (
    <div className="min-h-screen pt-24">
      <section className="relative py-28 md:py-32 bg-[#0A0F1A] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 u-glow-gold opacity-70" />
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="u-eyebrow mb-5">Brand Kit</p>
            <GoldRule center className="mb-6" />
            <h1 className="text-5xl md:text-7xl mb-6">Brand Assets</h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Logos, colours, type and usage rules for designers, press and partners. Please use these
              files as supplied rather than redrawing or recolouring the mark.
            </p>
            <a
              href={B + "utkrisht-alliance-brand-kit.zip"}
              download
              className="inline-flex items-center gap-2 bg-[#c7a468] text-black px-7 py-3 text-sm uppercase tracking-wider transition-colors hover:bg-white"
            >
              <Download size={16} /> Download the full kit (.zip)
            </a>
          </motion.div>
        </div>
      </section>

      {/* LOGOS */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <H2 sub="Pick the version that matches the background you are placing it on. Each file is a ready-made lock-up of the leaf emblem, wordmark and tagline.">
            Logo
          </H2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOGOS.map((a) => (
              <AssetCard key={a.file} a={a} />
            ))}
            <AssetCard a={EMBLEM} />
            <AssetCard a={MOTION} tall />
          </div>
        </div>
      </section>

      {/* BRAND FILM */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <H2 sub="A short vertical film for reel and story intros, event screens and social. Fourteen seconds, 1080 × 1920, with sound.">
            Brand film
          </H2>
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[320px] border border-[#c7a468]/40 bg-black overflow-hidden">
              <video
                src="/brand/utkrisht-brand-film.mp4"
                poster="/brand/utkrisht-brand-film-poster.jpg"
                controls
                playsInline
                preload="none"
                className="block w-full h-auto"
              />
            </div>
            <a
              href="/brand/utkrisht-brand-film.mp4"
              download
              className="mt-6 inline-flex items-center gap-2 border border-[#c7a468] text-[#c7a468] px-4 py-2 text-sm uppercase tracking-wider transition-colors hover:bg-[#c7a468] hover:text-black"
            >
              <Download size={14} /> Download the film
            </a>
          </div>
        </div>
      </section>

      {/* CLEAR SPACE + SIZE */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <H2 sub="Give the logo room. These are working guidelines for layouts.">
            Clear space &amp; minimum size
          </H2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <div className="relative border border-dashed border-[#c7a468]/60 p-[44px]">
                <img src={B + "utkrisht-logo-horizontal-transparent.png"} alt="" className="w-[340px] max-w-full" />
                <span className="absolute -top-3 left-4 bg-[#0A0F1A] px-2 text-xs text-[#c7a468]">x</span>
                <span className="absolute top-1/2 -left-3 -translate-y-1/2 bg-[#0A0F1A] px-1 text-xs text-[#c7a468]">x</span>
              </div>
            </div>
            <ul className="space-y-5 text-gray-300 leading-relaxed">
              <li>
                <span className="text-white">Clear space:</span> keep an empty margin of at least{" "}
                <span className="text-[#c7a468]">x</span> on every side, where x is the height of the capital
                “U” in <em>Utkrisht</em>. No text, edges or other logos inside it.
              </li>
              <li>
                <span className="text-white">Minimum size, horizontal logo:</span> 140 px wide on screen,
                35 mm in print. Below that the tagline stops being legible, so use the emblem alone.
              </li>
              <li>
                <span className="text-white">Minimum size, emblem:</span> 24 px on screen, 8 mm in print.
              </li>
              <li>
                <span className="text-white">Backgrounds:</span> use the dark versions on navy, black or
                dark photography, and the light version on white. Never place the logo on gold or a
                busy image.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* COLOUR */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <H2 sub="Click any value to copy it. CMYK values are straight conversions for reference: proof them on your press before a print run.">
            Colour
          </H2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLOURS.map((c) => (
              <div key={c.hex} className="border border-zinc-800 bg-[#0d1320]">
                <div
                  className={`h-28 ${c.border || c.dark ? "border-b border-zinc-700" : ""}`}
                  style={{ backgroundColor: c.hex }}
                />
                <div className="p-5 space-y-2">
                  <h3 className="text-lg text-white">{c.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">{c.note}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    HEX <CopyChip value={c.hex} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    RGB <CopyChip value={c.rgb} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    CMYK <CopyChip value={c.cmyk} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-6 h-16 border border-zinc-800"
            style={{ background: "linear-gradient(90deg,#C49142 0%,#F5C570 50%,#C49142 100%)" }}
            role="img"
            aria-label="Gold gradient: #C49142 to #F5C570"
          />
          <p className="text-xs text-gray-500 mt-2">
            Logo gold gradient: #C49142 → #F5C570 → #C49142. Use the supplied files for the metallic effect;
            use flat Alliance Gold (#C7A468) for text and UI.
          </p>
        </div>
      </section>

      {/* TYPE */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <H2 sub="The website uses these two typefaces. The logo wordmark is custom lettering: never retype it, always use the supplied files.">
            Typography
          </H2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-zinc-800 p-8">
              <p className="text-xs uppercase tracking-wider text-[#c7a468] mb-4">Display · headlines</p>
              <p className="text-6xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
                Aa
              </p>
              <p className="text-2xl text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>
                Bodoni Moda
              </p>
              <p className="text-sm text-gray-400 mb-5">Elegant high-contrast serif for headlines and pull quotes.</p>
              <a
                href="https://fonts.google.com/specimen/Bodoni+Moda"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#c7a468] hover:text-white transition-colors"
              >
                Get it on Google Fonts →
              </a>
            </div>
            <div className="border border-zinc-800 p-8">
              <p className="text-xs uppercase tracking-wider text-[#c7a468] mb-4">Text · body and UI</p>
              <p className="text-6xl text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>
                Aa
              </p>
              <p className="text-2xl text-white mb-2" style={{ fontFamily: "var(--font-sans)" }}>
                PT Sans
              </p>
              <p className="text-sm text-gray-400 mb-5">Clean humanist sans for body copy, captions and buttons.</p>
              <a
                href="https://fonts.google.com/specimen/PT+Sans"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#c7a468] hover:text-white transition-colors"
              >
                Get it on Google Fonts →
              </a>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-5">
            Fallbacks: Didot, Georgia (display); Arial, Helvetica (text). Both families are free for commercial use.
          </p>
        </div>
      </section>

      {/* MISUSE */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <H2 sub="Common mistakes to avoid.">Logo misuse</H2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MISUSE.map((m) => (
              <div key={m.label} className="border border-zinc-800">
                <div className={`relative h-40 overflow-hidden flex items-center justify-center ${m.tile ?? "bg-[#0A0F1A]"}`}>
                  {m.label === "Don't crowd the logo" ? (
                    <div className="relative">
                      <img src={B + "utkrisht-logo-horizontal-transparent.png"} alt="" className="w-44" />
                      <span className="absolute -top-2 -left-2 text-[10px] text-white bg-zinc-700 px-1">Sale!</span>
                      <span className="absolute -bottom-2 right-0 text-[10px] text-white bg-zinc-700 px-1">Win</span>
                    </div>
                  ) : (
                    <img
                      src={B + "utkrisht-logo-horizontal-transparent.png"}
                      alt=""
                      className="w-44"
                      style={m.style}
                    />
                  )}
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
                    <X size={14} className="text-white" />
                  </span>
                </div>
                <p className="p-4 text-sm text-gray-300">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NAME + COPY */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="container mx-auto px-6">
          <H2 sub="How to write about us.">Name, tagline &amp; boilerplate</H2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-zinc-800 p-8 space-y-5 text-gray-300 leading-relaxed">
              <p>
                <span className="text-white">Name:</span> Utkrisht Alliance. Two words, both capitalised. On
                second reference, “Utkrisht”.
              </p>
              <p>
                <span className="text-white">Tagline:</span> Excellence. Jalsa. Impact.
              </p>
              <p>
                <span className="text-white">Website:</span> utkrishtalliance.com
              </p>
            </div>
            <div className="border border-zinc-800 p-8 space-y-6 text-gray-300 leading-relaxed">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#c7a468] mb-2">Short</p>
                <p>
                  A premier media &amp; events company connecting luxury brands with high-value audiences
                  worldwide.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#c7a468] mb-2">Long</p>
                <p>
                  Utkrisht Alliance is a Toronto-based luxury media &amp; events house. We create and own the
                  rooms where luxury brands meet discerning, high-value audiences, across Canada and the wider
                  world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="text-3xl text-white mb-4">Need something else?</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Vector files, other formats or approval on a co-branded use: get in touch and we will send what
            you need.
          </p>
          <Link
            to="/contact"
            className="u-btn u-btn--outline"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Brand;
