import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

export function openDirectionsNativeFirst() {
  const destination = "Caravelle Hotel & Casino, Christiansted, St. Croix, USVI";
  const q = encodeURIComponent(destination);

  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  const isAndroid = /Android/.test(ua);

  // iOS: Apple Maps (most reliable for opening native app)
  const appleMaps = `https://maps.apple.com/?daddr=${q}`;

  // Web fallback
  const googleWeb = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  // Android: strongest method to open Google Maps app from Chrome
  const androidIntent =
    `intent://maps.google.com/maps?daddr=${q}` +
    `#Intent;scheme=https;package=com.google.android.apps.maps;end`;

  if (isIOS) {
    // Use location.assign (better than window.open on mobile)
    window.location.assign(appleMaps);
    return;
  }

  if (isAndroid) {
    window.location.assign(androidIntent);
    // If intent fails (no Maps app), fall back to web
    setTimeout(() => window.location.assign(googleWeb), 700);
    return;
  }

  // Desktop
  window.open(googleWeb, "_blank", "noopener,noreferrer");
}
