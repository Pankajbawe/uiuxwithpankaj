export interface PortfolioConfig {
  /** Portrait photo path in /public (e.g. "/images/pankaj-photo.jpg") */
  profilePhoto: string;
  /** Digits with country code, e.g. "919460465712" */
  whatsappNumber: string;
  email: string;
  contraUrl: string;
  linkedinUrl: string;
  behanceUrl: string;
  instagramUrl: string;
  /** CV PDF path in /public (e.g. "/files/Pankaj_Meena_CV.pdf") */
  cvPdfUrl: string;
  /** Project 1 screenshot path in /public */
  project1Image: string;
  project1LinkedinUrl: string;
  /** Optional Project 2 screenshot path in /public */
  project2Image?: string;
  project2LinkedinUrl: string;
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Resolves public asset paths cleanly for both root domains and GitHub Pages subpaths. */
export function resolveAssetUrl(path: string): string {
  if (!path || /^(https?:|data:|blob:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
