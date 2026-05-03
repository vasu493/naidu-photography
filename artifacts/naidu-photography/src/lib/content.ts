import { useState, useEffect } from "react";

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  link: string;
  thumbnail: string;
  order: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  instagram: string;
  facebook: string;
  youtube: string;
  order: number;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  review: string;
  photo: string;
  order: number;
}

export interface LatestPost {
  id: string;
  title: string;
  subtitle1: string;
  subtitle2: string;
  link: string;
  thumbnail: string;
  size: string;
  order: number;
}

export interface Counters {
  completedProjects: number;
  happyClients: number;
  businessClients: number;
  individualClients: number;
}

export interface SiteContent {
  portfolio: PortfolioItem[];
  services: Service[];
  team: TeamMember[];
  reviews: Review[];
  latestPosts: LatestPost[];
  counters: Counters;
}

let cachedContent: SiteContent | null = null;

export function useContent() {
  const [content, setContent] = useState<SiteContent | null>(cachedContent);
  const [loading, setLoading] = useState(!cachedContent);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cachedContent) return;
    // Try API first (returns dynamic content from Netlify Blobs),
    // then fall back to static content.json
    fetch("/api/content")
      .then((r) => {
        if (!r.ok) throw new Error("API not available");
        return r.json();
      })
      .catch(() => fetch("/content.json").then((r) => r.json()))
      .then((data: SiteContent) => {
        cachedContent = data;
        setContent(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load content");
        setLoading(false);
      });
  }, []);

  return { content, loading, error };
}

export const PORTFOLIO_CATEGORIES = [
  { key: "all", label: "All" },
  { key: "birthday", label: "Birthday" },
  { key: "pre-wedding", label: "Pre-Wedding" },
  { key: "haldi", label: "Haldi" },
  { key: "half-saree", label: "Half Saree" },
  { key: "photography", label: "Photography" },
  { key: "shorts-reels", label: "Shorts & Reels" },
];
