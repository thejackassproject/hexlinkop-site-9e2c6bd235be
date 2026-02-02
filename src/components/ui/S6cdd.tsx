/**
 * Ad02 - In-Content Advertisement Block
 * Fetches ad data from Supabase via SSR and displays inline within content
 * 
 * CUSTOMIZABLE MARKERS:
 * - __AD_ID__: Advertisement ID from hexlink_ads table (string UUID)
 * - __PLACEMENT__: Placement identifier (string, e.g., "in-content", "mid-article")
 */

import { useState, useEffect } from "react";

interface Ad02Props {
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

export default function S6cdd({
  adId,
  placement = "in-content",
  adData: initialAdData
}: Ad02Props) {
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
      <div className="my-8 bg-muted rounded-lg p-4 animate-pulse">
        <div className="aspect-[728/90] bg-muted-foreground/10 rounded" />
      </div>
    );
  }

  if (error || !adData) {
    return null;
  }

  return (
    <div className="my-8 flex flex-col items-center">
      <div className="text-xs text-muted-foreground mb-2">
        Advertisement
      </div>
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow max-w-full">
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
