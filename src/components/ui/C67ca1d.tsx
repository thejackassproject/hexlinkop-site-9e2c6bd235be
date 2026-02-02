/**
 * Ad03 - Banner Advertisement Block
 * Fetches ad data from Supabase via SSR and displays as full-width banner
 * 
 * CUSTOMIZABLE MARKERS:
 * - __AD_ID__: Advertisement ID from hexlink_ads table (string UUID)
 * - __PLACEMENT__: Placement identifier (string, e.g., "banner-top", "banner-bottom")
 */

import { useState, useEffect } from "react";

interface Ad03Props {
  adId?: string;
  placement?: string;
  adData?: AdData; // Pre-fetched ad data for SSR
}

interface AdData {
  id: string;
  name: string;
  image_url: string;
  target_url: string;
  placement: string;
}

export default function C67ca1d({
  adId,
  placement = "banner",
  adData: initialAdData
}: Ad03Props) {
  const [adData, setAdData] = useState<AdData | null>(initialAdData || null);
  const [isLoading, setIsLoading] = useState(!initialAdData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Skip fetching if we already have data from SSR
    if (initialAdData || !adId) {
      setIsLoading(false);
      return;
    }

    // Fetch ad data from API route (fallback for client-side only)
    fetch(`/api/ads/${adId}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch ad");
        return res.json();
      })
      .then(data => {
        setAdData(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Error loading ad:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, [adId, initialAdData]);

  if (isLoading) {
    return (
      <div className="w-full bg-muted rounded-lg p-4 animate-pulse my-8">
        <div className="aspect-[970/90] bg-muted-foreground/10 rounded max-w-[970px] mx-auto" />
      </div>
    );
  }

  if (error || !adData) {
    return null;
  }

  return (
    <div className="w-full my-8">
      <div className="text-xs text-muted-foreground text-center mb-2">
        Advertisement
      </div>
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow max-w-[970px] mx-auto">
        <a
          href={adData.target_url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block"
          onClick={() => {
            // Track ad click (optional analytics)
            if (typeof window !== "undefined" && window.gtag) {
              window.gtag("event", "ad_click", {
                ad_id: adData.id,
                ad_name: adData.name,
                placement: placement
              });
            }
          }}
        >
          <img
            src={adData.image_url}
            alt={adData.name}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </a>
      </div>
    </div>
  );
}
