import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ImagePlus, Layers, Plus } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { resolveAssetUrl, type PortfolioConfig } from "@/types/portfolio";
import { FigmaLogo, LinkedInLogo } from "./BrandIcons";

interface WorkSectionProps {
  config: PortfolioConfig;
}

export function WorkSection({ config }: WorkSectionProps) {
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-t border-[#231F36] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-[#A855F7] uppercase">
            Selected Work · LinkedIn Projects
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
            Featured UI/UX Case Studies
          </h2>
        </div>

        <a
          href={config.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#231F36] bg-[#110F1D]/85 px-3.5 py-2 text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:text-[#A855F7]"
        >
          <LinkedInLogo className="h-4 w-4 text-[#38BDF8]" />
          <span>All Projects on LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </motion.div>

      {/* 2 Spacious Case Study Cards */}
      <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
        {/* ==================== PROJECT 1: ShopPilot ==================== */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.75}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.9)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="group flex flex-col justify-between rounded-2xl p-5 backdrop-blur-md sm:p-6"
        >
          <div>
            {/* Single-Screen PNG Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#231F36] bg-[#080710]">
              {!img1Error && config.project1Image ? (
                <img
                  src={resolveAssetUrl(config.project1Image)}
                  alt="ShopPilot — E-Commerce Seller Dashboard (Everyday Studio)"
                  onError={() => setImg1Error(true)}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <ImagePlus className="h-8 w-8 text-[#8B20F9]" aria-hidden="true" />
                  <span className="mt-2 font-mono text-xs text-[#A1A1AA]">
                    Drop PNG at {config.project1Image}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-full border border-[#231F36] bg-[#080710]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F4F4F5] backdrop-blur-md">
                  01 · Everyday Studio
                </span>
              </div>
            </div>

            {/* Tool Logos & Tags */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#231F36] bg-[#080710]/80 px-2.5 py-1 text-xs font-medium text-[#F4F4F5]">
                <FigmaLogo className="h-3.5 w-3.5" />
                <span>Figma</span>
              </span>
              {["1440px Dashboard", "KPI & Analytics", "Reusable Components"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#231F36] bg-[#080710]/60 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F4F4F5]">
              ShopPilot — E-Commerce Seller Dashboard (Everyday Studio)
            </h3>

            {/* Problem -> Solution Bullets */}
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                <span>
                  <strong className="font-semibold text-[#F4F4F5]">Problem:</strong> Store owners
                  needed a single 1440px Figma workspace for quick daily decisions without hunting
                  through fragmented order and stock views.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B20F9]" />
                <span>
                  <strong className="font-semibold text-[#F4F4F5]">Solution:</strong> Unified KPI
                  cards, revenue analytics charts, top-selling products, low-stock alerts, and a
                  filterable recent orders table with clean visual hierarchy and reusable Figma
                  components.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#231F36] pt-4">
            <span className="font-mono text-xs text-[#A1A1AA]">LinkedIn Featured Project</span>
            <a
              href={config.project1LinkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B20F9] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              <LinkedInLogo className="h-3.5 w-3.5" />
              <span>View on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </SpotlightCard>

        {/* ==================== PROJECT 2: IndiGo Flight Status & Delay Tracker ==================== */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.75}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.9)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="group flex flex-col justify-between rounded-2xl p-5 backdrop-blur-md sm:p-6"
        >
          <div>
            {/* Composite Mobile Screens Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#231F36] bg-[#0B0917]">
              {!img2Error && config.project2Image ? (
                <img
                  src={resolveAssetUrl(config.project2Image)}
                  alt="IndiGo — Flight Status & Delay Tracker Mobile UX screens"
                  onError={() => setImg2Error(true)}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="midnight-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B20F9]/40 bg-[#8B20F9]/15 text-[#A855F7]">
                    <Layers className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#F4F4F5]">
                    Project 2 Screenshot Container
                  </p>
                  <p className="mt-1 max-w-xs font-mono text-[11px] text-[#A1A1AA]">
                    Drop PNG in /public/images/ and set{" "}
                    <span className="text-[#A855F7]">PORTFOLIO_CONFIG.project2Image</span>
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-full border border-[#231F36] bg-[#080710]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F4F4F5] backdrop-blur-md">
                  02 · Mobile UX Prototype
                </span>
              </div>
            </div>

            {/* Tool Logos & Tags */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#231F36] bg-[#080710]/80 px-2.5 py-1 text-xs font-medium text-[#F4F4F5]">
                <FigmaLogo className="h-3.5 w-3.5" />
                <span>Figma</span>
              </span>
              {["Mobile UI", "Edge & Error States", "Prototyping"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#231F36] bg-[#080710]/60 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title & Bullets for Project 2 */}
            <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F4F4F5]">
              IndiGo — Flight Status &amp; Delay Tracker (Mobile UX)
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                <span>
                  <strong className="font-semibold text-[#F4F4F5]">Problem:</strong> Flight status
                  flows often leave travelers confused between scheduled vs. live delay estimates
                  and unclear flight-number input errors.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B20F9]" />
                <span>
                  <strong className="font-semibold text-[#F4F4F5]">Solution:</strong> Designed an
                  iOS prototype covering{" "}
                  <code className="font-mono text-xs text-[#A855F7]">6E</code> flight/route search
                  with inline validation, an at-a-glance journey card (
                  <code className="font-mono text-xs text-[#A855F7]">DEL → BOM</code>), and distinct
                  delayed, on-time, and unconfirmed status screens.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#231F36] pt-4">
            <span className="font-mono text-xs text-[#A1A1AA]">LinkedIn Featured Project</span>
            <a
              href={config.project2LinkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8B20F9] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              <LinkedInLogo className="h-3.5 w-3.5" />
              <span>View on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </SpotlightCard>
      </div>

      {/* ==================== EMPTY SLOT FOR FUTURE PROJECT ==================== */}
      <div className="mt-7 rounded-2xl border border-dashed border-[#231F36] bg-[#110F1D]/45 p-6 transition-colors hover:border-[#8B20F9]/50 sm:p-8">
        {/* ===================================================================
            FUTURE PROJECT SLOT
            Duplicate one of the SpotlightCard case study blocks above and
            drop your next LinkedIn / Behance case study PNG + details here.
            =================================================================== */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#8B20F9]/45 bg-[#8B20F9]/10 text-[#A855F7]">
              <Plus className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A855F7]">
                Project Slot 03 · Ready to Expand
              </span>
              <h3 className="mt-0.5 text-base font-bold text-[#F4F4F5]">
                Future LinkedIn Case Study
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Clean reserved slot for your next UI/UX dashboard, mobile app, or branding project.
              </p>
            </div>
          </div>

          <a
            href={config.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#080710]/80 px-4 py-2.5 text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:text-[#A855F7]"
          >
            <span>Explore Behance Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
