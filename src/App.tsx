import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";
import ClickSpark from "@/components/ClickSpark";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
import { BentoGridSection } from "@/components/BentoGridSection";
import { WorkSection } from "@/components/WorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FooterSection } from "@/components/FooterSection";
import type { PortfolioConfig } from "@/types/portfolio";

/**
 * ============================================================================
 * PORTFOLIO_CONFIG — Edit your personal assets, links, and contact details here.
 * Drop images into /public/images/ and your CV PDF into /public/files/.
 * ============================================================================
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profilePhoto: "/images/pankaj-photo.jpg",
  whatsappNumber: "919460465712", // Country code + number without '+' (e.g., 919460465712)
  email: "pankajmeena.in7@gmail.com",
  contraUrl: "https://contra.com/pankaj_bawe451",
  linkedinUrl: "https://linkedin.com/in/pankajminaa",
  behanceUrl: "https://www.behance.net/pankajmeena44",
  instagramUrl: "https://instagram.com/uiuxwithpankaj",
  cvPdfUrl: "/files/Pankaj_Meena_CV.pdf",
  project1Image: "/images/shoppilot.png",
  project1LinkedinUrl:
    "https://www.linkedin.com/in/pankajminaa/details/projects/edit/forms/1707323957/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B2lKlGbYdQhGGqVPsC5BNPQ%3D%3D",
  project2Image: "/images/indigo-flight.png",
  project2LinkedinUrl:
    "https://www.linkedin.com/in/pankajminaa/details/projects/edit/forms/2027932770/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B2lKlGbYdQhGGqVPsC5BNPQ%3D%3D",
};

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = PORTFOLIO_CONFIG.email;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }

    setEmailCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
    }, 2400);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette + G-chord & C shortcuts
  const chordRef = useRef<string | null>(null);
  const chordTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearChord = () => {
      chordRef.current = null;
      if (chordTimerRef.current) {
        window.clearTimeout(chordTimerRef.current);
        chordTimerRef.current = null;
      }
    };

    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target.isContentEditable
      );
    };

    const scrollToSection = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;

      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        clearChord();
        setCommandOpen((prev) => !prev);
        return;
      }

      if (commandOpen || e.metaKey || e.ctrlKey || e.altKey || isEditableTarget(e.target)) {
        return;
      }

      const key = e.key.toLowerCase();
      if (chordRef.current === "g") {
        clearChord();
        if (key === "h") {
          e.preventDefault();
          scrollToSection("home");
        } else if (key === "a") {
          e.preventDefault();
          scrollToSection("about");
        } else if (key === "w") {
          e.preventDefault();
          scrollToSection("work");
        } else if (key === "e") {
          e.preventDefault();
          scrollToSection("experience");
        }
        return;
      }

      if (!e.shiftKey && key === "g") {
        chordRef.current = "g";
        if (chordTimerRef.current) window.clearTimeout(chordTimerRef.current);
        chordTimerRef.current = window.setTimeout(clearChord, 800);
        return;
      }

      if (!e.shiftKey && key === "c") {
        e.preventDefault();
        void handleCopyEmail();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearChord();
    };
  }, [commandOpen, handleCopyEmail]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={["#8B20F9", "#A855F7", "#F4F4F5"]}
        sparkSize={11}
        sparkRadius={24}
        sparkCount={8}
        duration={420}
        className="min-h-dvh"
      >
        <div className="relative min-h-dvh bg-[#080710] text-[#F4F4F5]">
          {/* Skip link for keyboard accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#8B20F9] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar
            config={PORTFOLIO_CONFIG}
            onOpenCommandPalette={() => setCommandOpen(true)}
          />

          <main id="main-content">
            <Hero
              config={PORTFOLIO_CONFIG}
              onOpenCommandPalette={() => setCommandOpen(true)}
            />
            <BentoGridSection />
            <WorkSection config={PORTFOLIO_CONFIG} />
            <ExperienceSection />
          </main>

          <FooterSection
            config={PORTFOLIO_CONFIG}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />

          <CommandPalette
            isOpen={commandOpen}
            onClose={() => setCommandOpen(false)}
            config={PORTFOLIO_CONFIG}
            onCopyEmail={handleCopyEmail}
          />

          {/* Copy Email Toast Notification */}
          <AnimatePresence>
            {emailCopied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-[#8B20F9]/45 bg-[#110F1D]/95 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] shadow-[0_18px_40px_-10px_rgba(139,32,249,0.45)] backdrop-blur-xl sm:bottom-6"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-[#22C55E]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span>Copied! {PORTFOLIO_CONFIG.email}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}

export default App;
