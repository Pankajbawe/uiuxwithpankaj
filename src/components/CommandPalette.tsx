import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Home,
  LayoutGrid,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, resolveAssetUrl, type PortfolioConfig } from "@/types/portfolio";
import { BehanceLogo, LinkedInLogo, WhatsAppIcon } from "./BrandIcons";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions" | "Socials";
  icon: ReactNode;
  shortcut?: string;
  perform: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  config,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hi Pankaj! Reaching out from your portfolio."
  );

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (id: string) => {
      skipRestoreFocusRef.current = true;
      onClose();
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-home",
        label: "Jump to Home & ID Card",
        hint: "Hero overview and interactive lanyard badge",
        group: "Navigate",
        icon: <Home className="h-4 w-4 text-[#A855F7]" />,
        shortcut: "G H",
        perform: () => scrollTo("home"),
      },
      {
        id: "nav-about",
        label: "Jump to About, Skills & Daily Drivers",
        hint: "Bento grid, tool marquee, dock, live IST clock",
        group: "Navigate",
        icon: <LayoutGrid className="h-4 w-4 text-[#A855F7]" />,
        shortcut: "G A",
        perform: () => scrollTo("about"),
      },
      {
        id: "nav-work",
        label: "Jump to Selected Work",
        hint: "LinkedIn case studies & ShopPilot dashboard",
        group: "Navigate",
        icon: <FolderKanban className="h-4 w-4 text-[#A855F7]" />,
        shortcut: "G W",
        perform: () => scrollTo("work"),
      },
      {
        id: "nav-exp",
        label: "Jump to Experience & Credentials",
        hint: "Timeline, Jaipur Rugs & Google UX Certificate",
        group: "Navigate",
        icon: <Briefcase className="h-4 w-4 text-[#A855F7]" />,
        shortcut: "G E",
        perform: () => scrollTo("experience"),
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${config.email})`,
        hint: "Copy email address to clipboard",
        group: "Actions",
        icon: <Copy className="h-4 w-4 text-[#8B20F9]" />,
        shortcut: "C",
        perform: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-contra",
        label: "Hire on Contra",
        hint: "Book freelance UI/UX or graphic design project",
        group: "Actions",
        icon: <Sparkles className="h-4 w-4 text-[#8B20F9]" />,
        perform: () => openExternal(config.contraUrl),
      },
      {
        id: "act-whatsapp",
        label: "Start WhatsApp Chat",
        hint: "Open pre-filled WhatsApp conversation",
        group: "Actions",
        icon: <WhatsAppIcon className="h-4 w-4 text-[#22C55E]" />,
        perform: () => openExternal(whatsappHref),
      },
      {
        id: "act-cv",
        label: "Download Resume / CV (PDF)",
        hint: "Pankaj_Meena_CV.pdf",
        group: "Actions",
        icon: <Download className="h-4 w-4 text-[#A855F7]" />,
        perform: () => {
          onClose();
          const a = document.createElement("a");
          a.href = resolveAssetUrl(config.cvPdfUrl);
          a.download = "Pankaj_Meena_CV.pdf";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
      {
        id: "soc-linkedin",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com/in/pankajminaa",
        group: "Socials",
        icon: <LinkedInLogo className="h-4 w-4 text-[#38BDF8]" />,
        perform: () => openExternal(config.linkedinUrl),
      },
      {
        id: "soc-behance",
        label: "Open Behance Portfolio",
        hint: "behance.net/pankajmeena44",
        group: "Socials",
        icon: <BehanceLogo className="h-4 w-4 text-[#60A5FA]" />,
        perform: () => openExternal(config.behanceUrl),
      },
    ];
  }, [config, onClose, onCopyEmail, whatsappHref]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setActiveIndex(0);
      return;
    }

    skipRestoreFocusRef.current = false;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (!skipRestoreFocusRef.current && previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus({ preventScroll: true });
      }
      previousFocusRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [isOpen, safeActiveIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
          return;
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
          return;
        }
      }

      if (filtered.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Home") {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActiveIndex(filtered.length - 1);
      } else if (e.key === "Enter") {
        if (e.target === closeButtonRef.current) return;
        e.preventDefault();
        filtered[safeActiveIndex]?.perform();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, safeActiveIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#231F36] bg-[#110F1D] shadow-[0_28px_70px_-15px_rgba(139,32,249,0.35)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#231F36] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#A855F7]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={true}
                aria-controls="command-palette-listbox"
                aria-activedescendant={
                  filtered[safeActiveIndex] ? `cmd-option-${filtered[safeActiveIndex].id}` : undefined
                }
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search (e.g. Contra, WhatsApp, Work, Copy)..."
                className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder-[#A1A1AA]/70 focus:outline-none"
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-[#231F36] p-1 text-[#A1A1AA] transition-colors hover:border-[#8B20F9]/50 hover:text-[#F4F4F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A1A1AA]">
                  No commands match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul id="command-palette-listbox" role="listbox" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isActive = idx === safeActiveIndex;
                    return (
                      <li
                        key={item.id}
                        id={`cmd-option-${item.id}`}
                        role="option"
                        aria-selected={isActive}
                      >
                        <button
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.perform}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-[#8B20F9]/20 text-[#F4F4F5] ring-1 ring-[#8B20F9]/50"
                              : "text-[#F4F4F5] hover:bg-white/[0.03]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#231F36] bg-[#080710]/80">
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.label}</p>
                              <p className="truncate text-xs text-[#A1A1AA]">{item.hint}</p>
                            </div>
                          </div>

                          <div className="ml-3 flex shrink-0 items-center gap-2">
                            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]/70 sm:inline">
                              {item.group}
                            </span>
                            {item.shortcut ? (
                              <kbd className="rounded-md border border-[#231F36] bg-[#080710] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                                {item.shortcut}
                              </kbd>
                            ) : (
                              <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]/70" aria-hidden="true" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#231F36] bg-[#080710]/60 px-4 py-2 font-mono text-[11px] text-[#A1A1AA]">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span className="text-[#A855F7]">⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
