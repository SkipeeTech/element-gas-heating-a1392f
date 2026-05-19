/**
 * Utility functions for Hero components
 */

import { resolveImageUrl } from "../../../utils/resolveImageUrl";

/** Real photo fallback for hero (plumber/trades). */
const DEFAULT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&auto=format&fit=crop&q=80";

/**
 * Returns the default fallback hero image URL
 */
export function getDefaultHeroImage(): string {
  return resolveImageUrl(DEFAULT_HERO_IMAGE, "atf");
}

/**
 * Returns hero image URL with fallback. Prefers a real photo when the given URL
 * looks like an icon/placeholder (e.g. contains "icon" or small dimensions).
 */
const DECORATIVE_HERO_RE =
  /\.svg(\?|$)|arrow[_-]?button|\/icons\/|galleryloader|placeholder|favicon|site-icon|\/runtime-img\//i;

export function getHeroImageSrc(heroImageUrl?: string): string {
  if (!heroImageUrl?.trim()) return getDefaultHeroImage();
  const u = heroImageUrl.trim();
  if (DECORATIVE_HERO_RE.test(u)) return getDefaultHeroImage();
  return resolveImageUrl(u, "atf");
}

/**
 * Calculates typography size with multiplier
 * Used for calc() expressions like calc(${size} * 1.3)
 */
export function calculateTypographySize(baseSize: string, multiplier: number): string {
  // Extract numeric value from size string (e.g., "56px" -> 56)
  const match = baseSize.match(/(\d+(?:\.\d+)?)/);
  if (!match) return baseSize;
  
  const numericValue = parseFloat(match[1]);
  const unit = baseSize.replace(match[1], '');
  const calculated = numericValue * multiplier;
  
  return `calc(${baseSize} * ${multiplier})`;
}

