"use client";

import { useState } from "react";
import { AD_LINK } from "../lib/adLink";

const SIDE_ADS = [
  {
    side: "left",
    src: "/ads/watch/pgw44.webp",
    href: "https://t.ly/pgw44a",
    alt: "PGW44",
    glow: "#22c55e",
  },
  {
    side: "right",
    src: "/ads/watch/pgk44.webp",
    href: "https://t.ly/pgk44",
    alt: "PGK44",
    glow: "#f59e0b",
  },
];

export default function WatchSidePopups() {
  const [closed, setClosed] = useState({ left: false, right: false });

  return (
    <>
      {SIDE_ADS.map((ad, index) =>
        closed[ad.side] ? null : (
          <aside
            key={ad.side}
            className={`watch-side-popup watch-side-popup-${ad.side}`}
            aria-label={`โฆษณา${ad.side === "left" ? "ด้านซ้าย" : "ด้านขวา"}`}
          >
            <a
              href={AD_LINK}
              target="_blank"
              rel="nofollow noopener noreferrer sponsored"
              className="watch-ad watch-side-popup-link"
              style={{
                "--watch-ad-glow": ad.glow,
                "--watch-ad-delay": `${index * -0.22}s`,
              }}
            >
              <img
                src={ad.src}
                alt={ad.alt}
                width={140}
                height={250}
                className="watch-ad-image"
              />
              <span className="watch-ad-shine" aria-hidden="true" />
              <span className="watch-ad-blink" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="watch-side-popup-close"
              aria-label="ปิดโฆษณา"
              onClick={() =>
                setClosed((current) => ({ ...current, [ad.side]: true }))
              }
            >
              ×
            </button>
          </aside>
        )
      )}
    </>
  );
}
