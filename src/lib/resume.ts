import { profile } from "../data";

export const RESUME_PATH = "/resume";

export function resumePreviewUrl() {
  return `https://drive.google.com/file/d/${profile.resumeFileId}/preview`;
}

export function resumeDownloadUrl() {
  return `https://drive.google.com/uc?export=download&id=${profile.resumeFileId}`;
}

export function whatsappUrl() {
  return `https://wa.me/91${profile.mobile}?text=${encodeURIComponent(profile.whatsappMessage)}`;
}

export function absoluteUrl(path: string) {
  const origin = profile.siteUrl || (typeof window === "undefined" ? "" : window.location.origin);
  return `${origin}${path}`;
}
