import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import BlurText from "@/components/BlurText";
import { buildWhatsAppUrl, type PortfolioConfig } from "@/types/portfolio";
import { WhatsAppIcon } from "./BrandIcons";
import { LanyardIdCard } from "./LanyardIdCard";

interface HeroProps {
  config: PortfolioConfig;
  onOpenCommandPalette: () => void;
}

export function Hero({ config, onOpenCommandPalette }: HeroProps) {
  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hi Pankaj! I saw your portfolio and would like to chat about a UI/UX or Graphic Design project."
  );

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl overflow-x-clip px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8"
    >
      {/* Subtle Ambient Purple Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#8B20F9]/15 blur-[130px]"
      />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Positioning & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#231F36] bg-[#110F1D]/90 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span className="font-mono text-xs font-medium text-[#F4F4F5]">
              Open for Freelance &amp; Full-Time Roles · Remote, India
            </span>
          </div>

          {/* React Bits BlurText Headline */}
          <div className="mt-6">
            <BlurText
              text="Pankaj Meena — UI/UX & Graphic Designer crafting intuitive digital products and sharp brand visuals."
              trigger="load"
              animateBy="words"
              direction="top"
              delay={45}
              stepDuration={0.32}
              blur={8}
              distance={24}
              className="text-3xl leading-[1.15] font-bold tracking-tight text-[#F4F4F5] sm:text-4xl lg:text-[2.85rem]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Based in Udaipur, India and partnering with teams worldwide. Merging graphic design
            clarity—typography, color, and hierarchy—with user-centered product flows and scalable
            Figma systems.
          </p>

          {/* Dual Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={config.contraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B20F9] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,32,249,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#A855F7] hover:shadow-[0_14px_34px_-6px_rgba(168,85,247,0.8)]"
            >
              <span>Hire on Contra</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#231F36] bg-[#110F1D]/90 px-5 py-3 text-sm font-semibold text-[#F4F4F5] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#8B20F9]/50 hover:bg-[#181429]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#22C55E]" />
              <span>WhatsApp Me</span>
            </a>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-[#231F36]/80 bg-[#080710]/70 px-3.5 py-3 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5] sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
              <span>K · Quick Menu</span>
            </button>
          </div>

          {/* Subtle Secondary Link */}
          <div className="mt-6">
            <a
              href="#work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#A855F7]"
            >
              <span>View LinkedIn Projects</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#8B20F9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Hanging Lanyard ID Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="midnight-grid relative flex w-full max-w-md justify-center rounded-3xl border border-[#231F36]/80 bg-[#110F1D]/45 px-4 pb-8 pt-2">
            <LanyardIdCard config={config} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
