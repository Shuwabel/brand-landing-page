"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";
import { chapters } from "@/lib/content";
import { jumpTo } from "@/lib/scroll";

const CTA_LABEL = "Request early access";

/** The margin folio: wordmark, the chapter you are in, and the one action. */
export default function Folio() {
  const [chapter, setChapter] = useState(0);
  const [night, setNight] = useState(false);

  // Reads what is really on the middle line of the screen, so pinned chapters count too.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          setChapter(Number(el.dataset.chapter));
          setNight(el.dataset.ground === "night");
        });
      },
      { rootMargin: "-50% 0px" },
    );
    document.querySelectorAll("[data-chapter]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const go = (e: React.MouseEvent) => {
    e.preventDefault();
    jumpTo("access");
  };

  return (
    <>
      <header className="folio folio--bar">
        <a className="folio__mark" href="#top" aria-label={`${brand.name}, back to top`}>
          <Image src="/logo.svg" alt="" width={28} height={28} />
          <span>{brand.name}</span>
        </a>
        <a className="folio__cta" href="#access" onClick={go}>
          {CTA_LABEL}
        </a>
      </header>

      <aside className={`folio folio--side${night ? " is-night" : ""}`} aria-label="Page chapters">
        <a href="#top" aria-label={`${brand.name}, back to top`}>
          <Image src="/logo.svg" alt="" width={32} height={32} />
        </a>
        <p className="folio__vertical" aria-live="polite">
          {String(chapter + 1).padStart(2, "0")} {chapters[chapter]}
        </p>
        <a className="folio__vertical" href="#access" onClick={go}>
          {CTA_LABEL}
        </a>
      </aside>
    </>
  );
}
