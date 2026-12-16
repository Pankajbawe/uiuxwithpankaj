import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Mail, MapPin, RotateCw, ShieldCheck, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, resolveAssetUrl, type PortfolioConfig } from "@/types/portfolio";
import { WhatsAppIcon } from "./BrandIcons";

interface LanyardIdCardProps {
  config: PortfolioConfig;
}

/** Deterministic geometric QR matrix for the ID badge back face */
const QR_MATRIX = [
  1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,
  1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,1,
  1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,1,0,1,
  1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,
  1,0,1,1,1,0,1,0,0,1,0,0,1,0,1,1,1,0,1,
  1,0,0,0,0,0,1,0,1,0,1,0,1,0,0,0,0,0,1,
  1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,
  0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,
  1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,0,1,1,
  0,1,0,0,1,0,0,1,1,0,0,1,0,1,1,0,1,0,0,
  1,1,0,1,1,0,1,0,1,1,1,0,1,0,0,1,1,1,0,
  0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,1,0,1,
  1,1,1,1,1,1,1,0,0,1,1,0,1,0,1,1,0,1,0,
  1,0,0,0,0,0,1,0,1,1,0,1,0,1,0,1,0,0,1,
  1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,1,0,
  1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,0,1,0,1,
  1,0,1,1,1,0,1,0,1,0,0,1,1,1,0,1,0,1,1,
  1,0,0,0,0,0,1,0,0,1,1,0,0,1,0,0,1,0,0,
  1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,1,0,1,1,
];

export function LanyardIdCard({ config }: LanyardIdCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const frontFlipBtnRef = useRef<HTMLButtonElement>(null);
  const backFlipBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setImgError(false);
  }, [config.profilePhoto]);

  // Drag physics for realistic lanyard swing + snap back to origin
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Swing angle derived from horizontal pull
  const swingRotate = useSpring(useTransform(dragX, [-160, 160], [18, -18]), {
    stiffness: 260,
    damping: 20,
    mass: 0.85,
  });

  // Subtle 3D hover tilt & holographic foil coordinates
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const tiltX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), { stiffness: 240, damping: 24 });
  const tiltY = useSpring(useTransform(pointerX, [0, 1], [-8, 8]), { stiffness: 240, damping: 24 });

  const sheenX = useTransform(pointerX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(pointerY, [0, 1], ["0%", "100%"]);
  const holoSheen = useMotionTemplate`radial-gradient(circle 220px at ${sheenX} ${sheenY}, rgba(168, 85, 247, 0.28), rgba(139, 32, 249, 0.12) 40%, transparent 72%)`;

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hi Pankaj! I scanned/viewed your studio ID card and would love to connect."
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const flipCard = (nextFlipped: boolean, moveFocus = false) => {
    setIsFlipped(nextFlipped);
    if (moveFocus) {
      window.setTimeout(() => {
        if (nextFlipped) {
          backFlipBtnRef.current?.focus({ preventScroll: true });
        } else {
          frontFlipBtnRef.current?.focus({ preventScroll: true });
        }
      }, 150);
    }
  };

  return (
    <div className="relative flex w-full flex-col items-center select-none pt-1">
      {/* Subtle radial glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 h-72 w-72 rounded-full bg-[#8B20F9]/20 blur-[90px]"
      />

      {/* Top Anchor + Hanging Woven Lanyard + Swinging Card Assembly */}
      <motion.div
        style={{
          x: dragX,
          y: dragY,
          rotate: swingRotate,
          transformOrigin: "top center",
        }}
        drag
        dragConstraints={{ top: -18, bottom: 26, left: -55, right: 55 }}
        dragElastic={0.35}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 220, bounceDamping: 14 }}
        whileTap={{ scale: 0.99 }}
        onDragStart={() => {
          isDraggingRef.current = true;
          pointerX.set(0.5);
          pointerY.set(0.5);
        }}
        onDragEnd={() => {
          window.setTimeout(() => {
            isDraggingRef.current = false;
          }, 50);
        }}
        className="relative flex cursor-grab flex-col items-center active:cursor-grabbing"
      >
        {/* Woven Lanyard Strap anchored at top */}
        <div className="relative flex flex-col items-center" aria-hidden="true">
          {/* Top mounting pin */}
          <div className="h-2.5 w-10 rounded-full border border-[#231F36] bg-[#110F1D] shadow-inner" />

          {/* Woven purple/dark ribbon */}
          <div className="relative -mt-1 flex h-14 w-9 flex-col items-center justify-between overflow-hidden border-x border-[#8B20F9]/35 bg-gradient-to-b from-[#17122B] via-[#1E1538] to-[#141024] py-1.5 shadow-[0_8px_20px_-6px_rgba(139,32,249,0.5)]">
            <span className="h-full w-[1px] bg-[#8B20F9]/40" />
            <span className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(168,85,247,0.08)_4px,rgba(168,85,247,0.08)_5px)]" />
            <span className="relative z-10 -rotate-90 font-mono text-[6px] tracking-[0.28em] text-[#A855F7]/80 uppercase">
              PM·STUDIO
            </span>
          </div>

          {/* Brushed Metal Carabiner / Swivel Clasp */}
          <div className="relative z-10 -mt-1 flex flex-col items-center">
            <div className="h-3.5 w-6 rounded-md border border-zinc-400/50 bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-sm" />
            <div className="-mt-1 h-4 w-3.5 rounded-full border-2 border-zinc-400/80 bg-[#080710] shadow-inner" />
            <div className="-mt-1.5 h-3 w-7 rounded-t-md border border-zinc-400/60 bg-gradient-to-b from-zinc-300 to-zinc-600 shadow-md" />
          </div>
        </div>

        {/* 3D Tilt + Flip Badge Container */}
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onDoubleClick={() => {
            if (!isDraggingRef.current) flipCard(!isFlipped);
          }}
          className="perspective-1200 relative -mt-1 w-[296px] sm:w-[320px]"
        >
          <motion.div
            style={{ rotateX: tiltX, rotateY: tiltY }}
            className="preserve-3d relative"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 230, damping: 24 }}
              className="preserve-3d relative h-[448px] w-full"
            >
              {/* ================= FRONT OF CARD ================= */}
              <div
                aria-hidden={isFlipped}
                style={{ transform: "rotateY(0deg) translateZ(1px)" }}
                className={`backface-hidden absolute inset-0 rounded-[22px] border border-[#231F36] bg-[#110F1D] shadow-[0_30px_65px_-18px_rgba(0,0,0,0.9),0_0_0_1px_rgba(139,32,249,0.16)] ${
                  isFlipped ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] p-4">
                  {/* Purple Holographic Foil Sheen */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: holoSheen }}
                    className="pointer-events-none absolute inset-0 z-10 opacity-90 transition-opacity"
                  />

                  {/* Lanyard Slot Cutout */}
                  <div className="relative z-20 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                      ID // PM-UDR-2026
                    </span>
                    <div className="h-2.5 w-11 rounded-full border border-[#231F36] bg-[#080710] shadow-inner" />
                    <button
                      ref={frontFlipBtnRef}
                      type="button"
                      tabIndex={isFlipped ? -1 : 0}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        flipCard(true, true);
                      }}
                      aria-label="Flip ID card to view contact details"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#231F36] bg-[#080710]/80 px-2 py-1 font-mono text-[10px] text-[#A855F7] transition-colors hover:border-[#8B20F9]/60 hover:text-white"
                    >
                      <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>Flip</span>
                    </button>
                  </div>

                  {/* Portrait Photo Container (flex-1 min-h-0 prevents vertical clipping while keeping face framed) */}
                  <div className="relative z-20 mt-3 min-h-0 w-full flex-1 overflow-hidden rounded-2xl border border-[#231F36] bg-[#181429]">
                    {!imgError && config.profilePhoto ? (
                      <img
                        src={resolveAssetUrl(config.profilePhoto)}
                        alt="Pankaj Meena — UI/UX & Graphic Designer"
                        onError={() => setImgError(true)}
                        draggable={false}
                        className="h-full w-full object-cover object-top"
                        style={{ objectPosition: "50% 15%" }}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#181429] to-[#080710] p-4 text-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#8B20F9]/40 bg-[#8B20F9]/15 font-mono text-xl font-bold text-[#A855F7]">
                          PM
                        </span>
                        <span className="mt-2 font-mono text-[11px] text-[#A1A1AA]">
                          Drop photo at {config.profilePhoto}
                        </span>
                      </div>
                    )}

                    {/* Subtle top-to-bottom subtle badge gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080710]/85 via-[#080710]/25 to-transparent"
                    />

                    <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-[#080710]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
                        AVAILABLE
                      </span>
                      <span className="rounded-full border border-[#8B20F9]/35 bg-[#080710]/85 px-2.5 py-1 font-mono text-[10px] text-[#A855F7]">
                        REMOTE · WORLDWIDE
                      </span>
                    </div>
                  </div>

                  {/* Front Identity Details */}
                  <div className="relative z-20 mt-3.5 shrink-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-lg font-bold tracking-tight text-[#F4F4F5]">
                          Pankaj Meena
                        </h2>
                        <p className="text-xs font-medium text-[#A855F7]">
                          UI/UX &amp; Graphic Designer
                        </p>
                      </div>
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B20F9]" aria-hidden="true" />
                    </div>

                    <div className="flex items-center justify-between border-t border-[#231F36] pt-2.5 font-mono text-[11px] text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#8B20F9]" aria-hidden="true" />
                        Udaipur, India
                      </span>
                      <span className="text-[10px] text-[#A1A1AA]/70">Drag or double-click</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= BACK OF CARD ================= */}
              <div
                aria-hidden={!isFlipped}
                style={{ transform: "rotateY(180deg) translateZ(1px)" }}
                className={`backface-hidden absolute inset-0 rounded-[22px] border border-[#8B20F9]/45 bg-[#110F1D] shadow-[0_30px_65px_-18px_rgba(139,32,249,0.35)] ${
                  isFlipped ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#A855F7] uppercase">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Quick Connect
                    </span>
                    <button
                      ref={backFlipBtnRef}
                      type="button"
                      tabIndex={isFlipped ? 0 : -1}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        flipCard(false, true);
                      }}
                      aria-label="Flip back to front of ID card"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#231F36] bg-[#080710]/80 px-2 py-1 font-mono text-[10px] text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/60"
                    >
                      <RotateCw className="h-2.5 w-2.5 text-[#A855F7]" aria-hidden="true" />
                      <span>Front</span>
                    </button>
                  </div>

                  {/* QR Code Placeholder */}
                  <div className="my-2 flex flex-col items-center rounded-2xl border border-[#231F36] bg-[#080710]/85 p-4">
                    <div className="rounded-xl bg-white p-2.5 shadow-inner">
                      <div
                        className="grid gap-[2px]"
                        style={{ gridTemplateColumns: "repeat(19, 5px)" }}
                        aria-label="QR code linking to Pankaj Meena portfolio"
                      >
                        {QR_MATRIX.map((cell, i) => (
                          <span
                            key={i}
                            className={`h-[5px] w-[5px] rounded-[1px] ${
                              cell ? "bg-[#080710]" : "bg-transparent"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="mt-2.5 font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
                      Scan · Contra &amp; Contact Card
                    </span>
                  </div>

                  {/* Quick Contact Details */}
                  <div className="space-y-2 rounded-xl border border-[#231F36] bg-[#080710]/60 p-3 text-xs">
                    <a
                      href={`mailto:${config.email}`}
                      tabIndex={isFlipped ? 0 : -1}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-[#F4F4F5] transition-colors hover:text-[#A855F7]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#8B20F9]" aria-hidden="true" />
                      <span className="truncate font-mono text-[11px]">{config.email}</span>
                    </a>
                    <div className="flex items-center gap-2 text-[#A1A1AA]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8B20F9]" aria-hidden="true" />
                      <span className="font-mono text-[11px]">Udaipur, RJ · Remote Worldwide</span>
                    </div>
                  </div>

                  {/* Direct Contra + WhatsApp CTAs */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={config.contraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isFlipped ? 0 : -1}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#8B20F9] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A855F7]"
                    >
                      <span>Contra</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isFlipped ? 0 : -1}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#231F36] bg-[#181429] px-3 py-2.5 text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-[#8B20F9]/60"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#22C55E]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
