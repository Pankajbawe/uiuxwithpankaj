import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Download } from "lucide-react";
import { buildWhatsAppUrl, resolveAssetUrl, type PortfolioConfig } from "@/types/portfolio";
import {
  BehanceLogo,
  ContraMark,
  InstagramLogo,
  LinkedInLogo,
  WhatsAppIcon,
} from "./BrandIcons";

interface FooterSectionProps {
  config: PortfolioConfig;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function FooterSection({ config, onCopyEmail, emailCopied }: FooterSectionProps) {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hi Pankaj! I'd love to discuss a design project or opportunity with you."
  );

  return (
    <>
      <footer className="mx-auto max-w-6xl border-t border-[#231F36] px-4 pt-16 pb-24 sm:px-6 sm:pb-20 lg:px-8">
        {/* Closing Conversion CTA Banner Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#231F36] bg-[#110F1D]/90 p-7 shadow-[0_24px_60px_-20px_rgba(139,32,249,0.28)] backdrop-blur-xl sm:p-10">
          {/* Subtle Purple Top Border Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#8B20F9] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#8B20F9]/20 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="font-mono text-xs font-medium tracking-wider text-[#A855F7] uppercase">
                Let&apos;s Collaborate
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
                Have a project or role in mind? Let&apos;s talk.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Available for freelance product sprints, design systems, brand identity work, and
                remote full-time UI/UX roles from Udaipur, India.
              </p>
            </div>

            {/* Conversion Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={config.contraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B20F9] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(139,32,249,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#A855F7]"
              >
                <span>Hire on Contra</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#231F36] bg-[#080710]/80 px-4 py-3 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:bg-[#181429]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#22C55E]" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={resolveAssetUrl(config.cvPdfUrl)}
                download="Pankaj_Meena_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#231F36] bg-[#080710]/80 px-4 py-3 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:bg-[#181429]"
              >
                <Download className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#231F36] bg-[#080710]/80 px-4 py-3 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/50 hover:bg-[#181429]"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    <span className="text-[#22C55E]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#231F36]/80 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
            <span>&copy; 2026 Pankaj Meena</span>
            <span className="text-[#231F36]">•</span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
              <span>Udaipur, IST: {istTime || "--:--:--"}</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={config.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#110F1D]/80 px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
            >
              <LinkedInLogo className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={config.contraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#110F1D]/80 px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
            >
              <ContraMark className="h-3.5 w-3.5 text-[#A855F7]" />
              <span>Contra</span>
            </a>

            <a
              href={config.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#110F1D]/80 px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
            >
              <BehanceLogo className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>Behance</span>
            </a>

            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#231F36] bg-[#110F1D]/80 px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
            >
              <InstagramLogo className="h-3.5 w-3.5 text-[#F472B6]" />
              <span>@uiuxwithpankaj</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Minimal Floating WhatsApp Quick-Chat Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pankaj Meena on WhatsApp"
        title="Chat on WhatsApp"
        className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#231F36] bg-[#110F1D]/95 p-3.5 text-sm font-semibold text-[#F4F4F5] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.85),0_0_0_1px_rgba(34,197,94,0.25)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#22C55E]/60 hover:shadow-[0_16px_36px_-8px_rgba(34,197,94,0.35)] md:px-4 md:py-3"
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <WhatsAppIcon className="h-5 w-5 text-[#22C55E]" />
        </span>
        <span className="hidden text-xs font-semibold md:inline">WhatsApp</span>
      </a>
    </>
  );
}
