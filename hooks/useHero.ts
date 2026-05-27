// src/hooks/useHero.ts

import { useCallback, useState } from "react";
import { HERO_CONFIG } from "@/constants/hero";

interface UseHeroReturn {
  isDownloading: boolean;
  downloadError: string | null;
  handleHireMe: () => void;
  handleDownloadCV: () => void;
}

export function useHero(): UseHeroReturn {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleHireMe = useCallback(() => {
    try {
      const url = new URL("https://mail.google.com/mail/");
      url.searchParams.set("view", "cm");
      url.searchParams.set("to", HERO_CONFIG.email);
      url.searchParams.set("su", HERO_CONFIG.emailSubject);
      url.searchParams.set("body", HERO_CONFIG.emailBody);
      window.open(url.toString(), "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Failed to open Gmail:", error);
    }
  }, []);

const handleDownloadCV = useCallback(() => {
  try {
    setIsDownloading(true);
    setDownloadError(null);
    const link = document.createElement("a");
    link.href = HERO_CONFIG.cvPath;
    link.download = HERO_CONFIG.cvDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Failed to download CV:", error);
    setDownloadError("CV yüklənmədi, yenidən cəhd edin.");
  } finally {
    setTimeout(() => setIsDownloading(false), 1500);
  }
}, []);

  return { isDownloading, downloadError, handleHireMe, handleDownloadCV };
}