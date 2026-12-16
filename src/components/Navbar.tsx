import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Download, Menu, X } from "lucide-react";
import { buildWhatsAppUrl, resolveAssetUrl, type PortfolioConfig } from "@/types/portfolio";
import { WhatsAppIcon } from "./BrandIcons";

interface NavbarProps {
  config: PortfolioConfig;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
];

export function Navbar({ config, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const cvHref = resolveAssetUrl(config.cvPdfUrl);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hi Pankaj! I saw your portfolio and would like to discuss a design project or role."
  );

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && e.target instanceof Node && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className="flex h-15 items-center justify-between rounded-2xl border border-[#231F36] bg-[#110F1D]/80 px-4 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-5"
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-[#F4F4F5]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B20F9]/40 bg-[#8B20F9]/15 font-mono text-xs font-semibold text-[#A855F7] transition-colors group-hover:border-[#8B20F9] group-hover:bg-[#8B20F9] group-hover:text-white">
            PM
          </span>
          <span className="hidden sm:inline">Pankaj Meena</span>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.04] hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={cvHref}
            download="Pankaj_Meena_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.04] hover:text-[#F4F4F5]"
          >
            Resume
            <Download className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
          </a>
        </div>

        {/* Right Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette (Cmd+K or Ctrl+K)"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#080710]/70 px-2.5 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
          >
            <Command className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#110F1D] px-3.5 py-2 text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:bg-[#181429]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#22C55E]" />
            <span>WhatsApp</span>
          </a>

          <a
            href={config.contraUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B20F9] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(139,32,249,0.65)] transition-all hover:bg-[#A855F7] hover:shadow-[0_10px_28px_-4px_rgba(168,85,247,0.75)]"
          >
            <span>Hire on Contra</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandPalette();
            }}
            aria-label="Open Command Palette"
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#231F36] bg-[#080710]/70 px-2.5 font-mono text-xs text-[#A1A1AA]"
          >
            <Command className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#231F36] bg-[#080710]/70 text-[#F4F4F5]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-[#231F36] bg-[#110F1D]/95 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-6 md:hidden lg:inset-x-8"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F4F4F5] hover:bg-white/[0.04]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={cvHref}
                download="Pankaj_Meena_CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#F4F4F5] hover:bg-white/[0.04]"
              >
                <span>Resume (PDF)</span>
                <Download className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#231F36] pt-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#231F36] bg-[#080710]/70 px-3 py-2.5 text-xs font-semibold text-[#F4F4F5]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#22C55E]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={config.contraUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#8B20F9] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <span>Hire on Contra</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
