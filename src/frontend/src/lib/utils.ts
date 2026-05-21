import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-cyan-500",
  "bg-teal-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-rose-500",
  "bg-indigo-500",
  "bg-amber-500",
];

export function getAvatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++)
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function formatRelativeTime(tsMs: number): string {
  const now = Date.now();
  const diff = now - tsMs;
  const dayMs = 86_400_000;
  const weekMs = 7 * dayMs;
  if (diff < dayMs) {
    return new Date(tsMs).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  if (diff < weekMs) {
    return new Date(tsMs).toLocaleDateString([], { weekday: "short" });
  }
  return new Date(tsMs).toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
}
