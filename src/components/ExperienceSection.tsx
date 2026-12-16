import { motion } from "framer-motion";
import { Award, CheckCircle2, Plus } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "self-employed-design",
    company: "Self-Employed",
    role: "UI/UX & Graphic Designer",
    period: "Feb 2024 – Present",
    current: true,
    highlights: [
      "Designing digital product interfaces, wireframes, and interactive Figma prototypes alongside cohesive brand visuals.",
      "Managing end-to-end client discovery, feedback iterations, and timely multi-project delivery.",
    ],
  },
  {
    id: "jaipur-rugs",
    company: "Jaipur Rugs, Jaipur",
    role: "Graphic Designer",
    period: "Feb 2023 – Feb 2024",
    highlights: [
      "Produced integrated design solutions and brand-relevant graphics across marketing, product, and digital channels.",
      "Applied visual hierarchy, typography, and color theory while maintaining strict brand consistency.",
    ],
  },
  {
    id: "self-employed-web",
    company: "Self-Employed, Udaipur",
    role: "Web Developer",
    period: "Sep 2023 – Jan 2024",
    highlights: [
      "Built responsive, navigable websites in HTML and CSS, strengthening front-end feasibility awareness for UI/UX design.",
      "Resolved layout and usability bottlenecks across desktop and mobile viewports.",
    ],
  },
];

const CREDENTIALS = [
  {
    title: "Google UX Design Certificate",
    issuer: "Google",
    detail: "User Research, Wireframing, Prototyping, Figma",
    badge: "In Progress",
  },
  {
    title: "Branding & Design Role Simulation",
    issuer: "Forage Academy",
    detail: "Brand positioning, visual identity & campaign deliverables",
  },
  {
    title: "Project Manager Role Simulation",
    issuer: "Siemens Mobility",
    detail: "Milestone planning, requirements analysis & stakeholder clarity",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-[#231F36] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="font-mono text-xs font-medium tracking-wider text-[#A855F7] uppercase">
          Experience &amp; Credentials
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
          Background &amp; Certifications
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Experience Timeline with #8B20F9 nodes */}
        <div className="lg:col-span-7">
          <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-[#8B20F9] before:via-[#231F36] before:to-transparent">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-9"
              >
                {/* #8B20F9 Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[4.5px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#080710] ${
                    exp.current
                      ? "bg-[#8B20F9] shadow-[0_0_16px_rgba(139,32,249,0.9)]"
                      : "bg-[#8B20F9]/75"
                  }`}
                />

                <SpotlightCard
                  theme="dark"
                  spotlightColor="#8B20F9"
                  intensity={0.14}
                  borderGlow={0.65}
                  style={
                    {
                      "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
                      "--spotlight-card-border": "#231F36",
                    } as React.CSSProperties
                  }
                  className="rounded-2xl p-5 backdrop-blur-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#F4F4F5]">{exp.role}</h3>
                      <p className="text-sm font-medium text-[#A855F7]">{exp.company}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#231F36] bg-[#080710]/80 px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                      {exp.current && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                      )}
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {exp.highlights.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8B20F9]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Credentials + Empty Editable Block */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <SpotlightCard
            theme="dark"
            spotlightColor="#8B20F9"
            intensity={0.15}
            borderGlow={0.65}
            style={
              {
                "--spotlight-card-surface": "rgba(17, 15, 29, 0.85)",
                "--spotlight-card-border": "#231F36",
              } as React.CSSProperties
            }
            className="rounded-2xl p-6 backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#F4F4F5]">Credentials &amp; Training</h3>
            </div>

            <div className="mt-5 space-y-4">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="rounded-xl border border-[#231F36] bg-[#080710]/65 p-4 transition-colors hover:border-[#8B20F9]/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8B20F9]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#F4F4F5]">{cred.title}</p>
                        <p className="font-mono text-xs text-[#A855F7]">{cred.issuer}</p>
                      </div>
                    </div>
                    {cred.badge && (
                      <span className="shrink-0 rounded-full border border-[#8B20F9]/35 bg-[#8B20F9]/15 px-2 py-0.5 font-mono text-[10px] text-[#A855F7]">
                        {cred.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 pl-6.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {cred.detail}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Clean Empty / Editable Column Slot */}
          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-dashed border-[#231F36] bg-[#110F1D]/45 p-6 transition-colors hover:border-[#8B20F9]/50">
            {/* =================================================================
                EDITABLE CREDENTIALS / HIGHLIGHTS SLOT
                Add future awards, client testimonials, or Behance highlights.
                ================================================================= */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-wider text-[#A855F7] uppercase">
                Highlights &amp; Testimonials
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-dashed border-[#8B20F9]/40 bg-[#8B20F9]/10 text-[#A855F7]">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="my-4">
              <p className="text-sm font-semibold text-[#F4F4F5]">
                Editable Slot · Awards / Client Quotes / Behance
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                Drop a client testimonial, Dribbble/Behance feature badge, or recognition milestone
                here anytime.
              </p>
            </div>

            <div className="rounded-xl border border-[#231F36]/70 bg-[#080710]/50 px-3 py-2 font-mono text-[10px] text-[#A1A1AA]/80">
              {/* Edit in src/components/ExperienceSection.tsx */}
              slot: &quot;credentials-extra&quot;
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
