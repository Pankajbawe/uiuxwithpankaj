import { useEffect, useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Briefcase, Clock, Globe, Plus, Sparkles } from "lucide-react";
import Dock, { type DockItemData } from "@/components/Dock";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import SpotlightCard from "@/components/SpotlightCard";
import {
  AdobeXdLogo,
  CanvaLogo,
  ChatGptLogo,
  Css3Logo,
  FigmaLogo,
  Html5Logo,
  IllustratorLogo,
  NotionLogo,
  PhotoshopLogo,
  VsCodeLogo,
} from "./BrandIcons";

type SkillTab = "All" | "UI/UX" | "Graphic Design" | "Web & AI";
type TimezoneKey = "IST" | "UK" | "US";

interface ToolDef {
  id: string;
  name: string;
  category: Exclude<SkillTab, "All">;
  icon: ReactNode;
}

const TOOLS: ToolDef[] = [
  { id: "figma", name: "Figma", category: "UI/UX", icon: <FigmaLogo className="h-5 w-5" /> },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: "Graphic Design",
    icon: <PhotoshopLogo className="h-5 w-5" />,
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    category: "Graphic Design",
    icon: <IllustratorLogo className="h-5 w-5" />,
  },
  { id: "xd", name: "Adobe XD", category: "UI/UX", icon: <AdobeXdLogo className="h-5 w-5" /> },
  { id: "canva", name: "Canva", category: "Graphic Design", icon: <CanvaLogo className="h-5 w-5" /> },
  { id: "html5", name: "HTML5", category: "Web & AI", icon: <Html5Logo className="h-5 w-5" /> },
  { id: "css3", name: "CSS3", category: "Web & AI", icon: <Css3Logo className="h-5 w-5" /> },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "Web & AI",
    icon: <ChatGptLogo className="h-5 w-5 text-[#10A37F]" />,
  },
  {
    id: "ai-workflows",
    name: "AI Workflows",
    category: "Web & AI",
    icon: <Sparkles className="h-5 w-5 text-[#A855F7]" />,
  },
];

const SKILL_TABS: SkillTab[] = ["All", "UI/UX", "Graphic Design", "Web & AI"];

const TIMEZONES: Record<
  TimezoneKey,
  { label: string; zone: string; city: string; overlapNote: string }
> = {
  IST: {
    label: "IST",
    zone: "Asia/Kolkata",
    city: "Udaipur, India",
    overlapNote: "Home Studio · UTC+5:30",
  },
  UK: {
    label: "UK",
    zone: "Europe/London",
    city: "London, UK",
    overlapNote: "4.5h live workday overlap",
  },
  US: {
    label: "US",
    zone: "America/New_York",
    city: "New York, EST",
    overlapNote: "Morning handoff & async sync",
  },
};

const DRIVER_DETAILS: Record<string, string> = {
  Figma: "UI Systems, Wireframes & Prototypes",
  "Adobe Photoshop": "Photo Retouching & Campaign Visuals",
  "Adobe Illustrator": "Vector Marks, Icons & Brand Identity",
  Canva: "Rapid Social & Marketing Decks",
  Notion: "Design Specs, Briefs & Client Docs",
  "VS Code": "HTML5, CSS3 & UI Handoff",
};

export function BentoGridSection() {
  const [activeTab, setActiveTab] = useState<SkillTab>("All");
  const [selectedDriver, setSelectedDriver] = useState<string>("Figma");
  const [tz, setTz] = useState<TimezoneKey>("IST");
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const filteredTools = useMemo(() => {
    if (activeTab === "All") return TOOLS;
    return TOOLS.filter((t) => t.category === activeTab);
  }, [activeTab]);

  const logoItems = useMemo<LogoItem[]>(
    () =>
      filteredTools.map((tool) => ({
        title: tool.name,
        ariaLabel: tool.name,
        node: (
          <div className="flex items-center gap-2.5 rounded-xl border border-[#231F36] bg-[#080710]/85 px-3.5 py-2 text-xs font-medium text-[#F4F4F5] shadow-sm transition-colors hover:border-[#8B20F9]/50">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center">{tool.icon}</span>
            <span className="whitespace-nowrap">{tool.name}</span>
          </div>
        ),
      })),
    [filteredTools]
  );

  const dockItems = useMemo<DockItemData[]>(
    () => [
      {
        label: "Figma",
        active: selectedDriver === "Figma",
        icon: <FigmaLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("Figma"),
      },
      {
        label: "Adobe Photoshop",
        active: selectedDriver === "Adobe Photoshop",
        icon: <PhotoshopLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("Adobe Photoshop"),
      },
      {
        label: "Adobe Illustrator",
        active: selectedDriver === "Adobe Illustrator",
        icon: <IllustratorLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("Adobe Illustrator"),
      },
      {
        label: "Canva",
        active: selectedDriver === "Canva",
        icon: <CanvaLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("Canva"),
      },
      {
        label: "Notion",
        active: selectedDriver === "Notion",
        icon: <NotionLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("Notion"),
      },
      {
        label: "VS Code",
        active: selectedDriver === "VS Code",
        icon: <VsCodeLogo className="h-6 w-6" />,
        onClick: () => setSelectedDriver("VS Code"),
      },
    ],
    [selectedDriver]
  );

  const activeZone = TIMEZONES[tz];
  const formattedTime = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: activeZone.zone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
    } catch {
      return "--:--:--";
    }
  }, [now, activeZone.zone]);

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: activeZone.zone,
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(now);
    } catch {
      return "";
    }
  }, [now, activeZone.zone]);

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-t border-[#231F36] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl"
      >
        <span className="font-mono text-xs font-medium tracking-wider text-[#A855F7] uppercase">
          About, Skills &amp; Daily Drivers
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
          Crafted with structure, speed, and visual clarity.
        </h2>
      </motion.div>

      {/* Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
        {/* 1. Current Role Card */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.7}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="rounded-2xl p-6 backdrop-blur-md md:col-span-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B20F9]/30 bg-[#8B20F9]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#A855F7]">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Current Focus
            </span>
            <span className="font-mono text-xs text-[#A1A1AA]">Feb 2024 – Present</span>
          </div>

          <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F4F4F5]">
            Self-Employed UI/UX &amp; Graphic Designer
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Delivering product interfaces, interactive Figma prototypes, and brand visuals for
            digital startups and independent businesses. Previously Graphic Designer at{" "}
            <span className="font-semibold text-[#F4F4F5]">Jaipur Rugs</span>, crafting integrated
            brand and marketing campaigns.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["User Flows", "Design Systems", "Brand Visuals", "Prototyping"].map((chip) => (
              <span
                key={chip}
                className="rounded-lg border border-[#231F36] bg-[#080710]/70 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
              >
                {chip}
              </span>
            ))}
          </div>
        </SpotlightCard>

        {/* 2. Skills & Tools Marquee Card (LogoLoop + Filter Tabs) */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.7}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="flex flex-col justify-between rounded-2xl p-6 backdrop-blur-md md:col-span-6 lg:col-span-7"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#A855F7] uppercase">
                Skills &amp; Toolchain
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#F4F4F5]">
                Design, Code &amp; AI Stack
              </h3>
            </div>

            {/* Filterable Tabs */}
            <div
              role="tablist"
              aria-label="Filter tools by discipline"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[#231F36] bg-[#080710]/80 p-1"
            >
              {SKILL_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`relative cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      active ? "text-white" : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="bento-tool-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#8B20F9]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* React Bits LogoLoop Infinite Marquee */}
          <div className="mt-6 overflow-hidden rounded-xl border border-[#231F36]/70 bg-[#080710]/50 py-4">
            <LogoLoop
              key={activeTab}
              logos={logoItems}
              speed={48}
              direction="left"
              gap={14}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutWidth={0.12}
              ariaLabel="Design and development tools"
            />
          </div>

          <p className="mt-4 font-mono text-[11px] text-[#A1A1AA]">
            Hover marquee to pause · {filteredTools.length} active tools in{" "}
            <span className="text-[#A855F7]">{activeTab}</span>
          </p>
        </SpotlightCard>

        {/* 3. Daily Drivers Dock Card (React Bits Dock) */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.7}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="flex flex-col justify-between !overflow-visible rounded-2xl p-6 backdrop-blur-md hover:z-20 focus-within:z-20 md:col-span-3 lg:col-span-5"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#A855F7] uppercase">
                Daily Drivers
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#F4F4F5]">Workspace Dock</h3>
            </div>
            <span className="rounded-md border border-[#231F36] bg-[#080710]/80 px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
              macOS Style
            </span>
          </div>

          {/* Dock Stage */}
          <div className="relative mt-4 flex h-28 w-full items-end justify-center">
            <Dock
              items={dockItems}
              position="bottom"
              theme="dark"
              baseItemSize={42}
              magnification={58}
              distance={140}
              panelHeight={58}
              gap={8}
              roundness={0.55}
              accentColor="#8B20F9"
              showIndicators
              showLabels
              style={{
                bottom: "4px",
                background: "rgba(8, 7, 16, 0.82)",
                boxShadow:
                  "inset 0 0 0 1px rgba(139, 32, 249, 0.28), 0 16px 32px -12px rgba(0,0,0,0.8)",
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#231F36] pt-3 text-xs">
            <span className="shrink-0 font-medium text-[#F4F4F5]">{selectedDriver}</span>
            <span className="truncate font-mono text-[11px] text-[#A1A1AA]">
              {DRIVER_DETAILS[selectedDriver]}
            </span>
          </div>
        </SpotlightCard>

        {/* 4. Live Local Time Card */}
        <SpotlightCard
          theme="dark"
          spotlightColor="#8B20F9"
          intensity={0.18}
          borderGlow={0.7}
          style={
            {
              "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
              "--spotlight-card-border": "#231F36",
            } as React.CSSProperties
          }
          className="flex flex-col justify-between rounded-2xl p-6 backdrop-blur-md md:col-span-3 lg:col-span-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-[#A855F7] uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Live Local Time
            </span>

            {/* Timezone Overlap Toggle */}
            <div className="inline-flex rounded-lg border border-[#231F36] bg-[#080710]/85 p-0.5">
              {(Object.keys(TIMEZONES) as TimezoneKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTz(key)}
                  className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                    tz === key
                      ? "bg-[#8B20F9] text-white"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="my-4">
            <div className="font-mono text-2xl font-bold tracking-tight text-[#F4F4F5] tabular-nums sm:text-3xl">
              {formattedTime}
            </div>
            <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
              {activeZone.city} · {formattedDate}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#231F36] bg-[#080710]/70 px-3 py-2 font-mono text-[11px] text-[#A1A1AA]">
            <Globe className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" aria-hidden="true" />
            <span>{activeZone.overlapNote}</span>
          </div>
        </SpotlightCard>

        {/* 5. Extra Empty / Flexible Bento Slot (Customizable) */}
        <div className="flex flex-col justify-between rounded-2xl border border-dashed border-[#231F36] bg-[#110F1D]/45 p-6 transition-colors hover:border-[#8B20F9]/50 md:col-span-6 lg:col-span-3">
          {/* =================================================================
              CUSTOMIZABLE BENTO SLOT ("Featured Highlight / Add Later")
              Replace this block anytime with a key metric, client quote,
              or interactive Figma/Behance reel preview.
              ================================================================= */}
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#231F36] bg-[#080710]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
              Featured Highlight
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-dashed border-[#8B20F9]/40 bg-[#8B20F9]/10 text-[#A855F7]">
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <div className="my-5">
            <p className="text-sm font-semibold text-[#F4F4F5]">Customizable Bento Slot</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
              Ready for a future metric, client testimonial, Behance view counter, or short
              showreel loop.
            </p>
          </div>

          <div className="rounded-xl border border-[#231F36]/70 bg-[#080710]/50 px-3 py-2 font-mono text-[10px] text-[#A1A1AA]/80">
            {/* Edit in src/components/BentoGridSection.tsx */}
            slot: &quot;featured-highlight&quot;
          </div>
        </div>
      </div>
    </section>
  );
}
