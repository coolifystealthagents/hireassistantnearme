"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

type ArticleVideo = { heading: string; level: string; title: string; id: string };
const videos: Record<string, ArticleVideo> = {
  "/blog/hire-filipino-virtual-assistant": {
    "heading": "Choose the hiring route that fits",
    "level": "h2",
    "title": "Why Work With Filipinos?",
    "id": "R66DGfRGxi0"
  }
};

export default function BlogTemplate({ children }: { children: ReactNode }) {
  const path = (usePathname() || "").replace(/\/$/, "");
  const video = videos[path];
  const [mount, setMount] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;
    let slot: HTMLDivElement | null = null;
    const place = () => {
      const heading = Array.from(document.querySelectorAll(video.level)).find(
        element => element.textContent?.replace(/\s+/g, " ").trim() === video.heading
      );
      if (!heading) return false;
      let anchor = heading;
      const scope = heading.closest("article, main") || document.body;
      for (const element of Array.from(scope.querySelectorAll("p, h1, h2, h3, h4, ul, ol, table"))) {
        if (!(heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        if (!/^H[1-4]$/.test(element.tagName)) anchor = element;
        break;
      }
      slot = document.createElement("div");
      anchor.after(slot);
      setMount(slot);
      return true;
    };
    const observer = new MutationObserver(() => { if (place()) observer.disconnect(); });
    if (!place()) observer.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); slot?.remove(); setMount(null); };
  }, [video]);

  return <>{children}{mount && video && createPortal(
    <figure style={{ maxWidth: 720, margin: "1.5rem auto" }}>
      <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`}
        title={video.title} width={720} height={405} loading="lazy"
        allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", border: 0 }} />
      <figcaption><a href={`https://www.youtube.com/watch?v=${video.id}`}>Watch on YouTube: {video.title}</a></figcaption>
    </figure>, mount
  )}</>;
}
