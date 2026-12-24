import { AD_LINK } from "../lib/adLink";

const HEADER_ADS = [
  { src: "/ads/watch/ufc4.webp", href: "https://cutt.ly/ufc4", alt: "UFC4", glow: "#ff9a1f" },
  { src: "/ads/watch/ssgame666.webp", href: "https://cutt.ly/ssgame6661", alt: "SSGAME666", glow: "#c084fc" },
  { src: "/ads/watch/chok168.webp", href: "https://7ifieu.s.gy/chok168-0374k", alt: "Chok168", glow: "#facc15" },
  { src: "/ads/watch/phet168.webp", href: "https://phet168.top/037hd4k", alt: "PHET168", glow: "#a855f7" },
  { src: "/ads/watch/huayred.webp", href: "https://cutt.ly/HUAYRED", alt: "HUAYRED", glow: "#ef4444" },
  { src: "/ads/watch/la350.webp", href: "https://cutt.ly/la350", alt: "LA350", glow: "#22c55e" },
  { src: "/ads/watch/ufanice.webp", href: "https://cutt.ly/UNICEBANNER", alt: "UFANICE", glow: "#fbbf24" },
  { src: "/ads/watch/vela88.webp", href: "https://cutt.ly/vela88", alt: "VELA88", glow: "#facc15" },
  { src: "/ads/watch/huay88.webp", href: "https://cutt.ly/HUAY488BANNER", alt: "HUAY88", glow: "#ef4444" },
  { src: "/ads/watch/g2g222.webp", href: "https://cutt.ly/g2g222", alt: "G2G222", glow: "#eab308" },
  { src: "/ads/watch/huaypung.webp", href: "https://cutt.ly/HYPUNGBANNER", alt: "HUAYPUNG", glow: "#ef4444" },
  { src: "/ads/watch/sbobet888.webp", href: "https://cutt.ly/Sbo888win", alt: "SBOBET888", glow: "#3b82f6" },
  { src: "/ads/watch/sbobetone.webp", href: "https://cutt.ly/Sboone", alt: "SBOBETONE", glow: "#2563eb" },
  { src: "/ads/watch/baccarat888.webp", href: "https://cutt.ly/Bcr888", alt: "BACCARAT888", glow: "#facc15" },
  { src: "/ads/watch/elon24h.webp", href: "https://cutt.ly/ELON24H", alt: "ELON24H", glow: "#ef4444" },
  { src: "/ads/watch/nekoatk.webp", href: "https://nekoatk.com/register?hid=Q2Q2L1K7TG", alt: "NEKOATK", glow: "#f472b6" },
  { src: "/ads/watch/miracle55.webp", href: "https://m.miracle55v1.net/th/register?utm_source=seo&utm_medium=banner&utm_campaign=037hd4k", alt: "Miracle55", glow: "#f59e0b" },
  { src: "/ads/watch/888paruay.webp", href: "https://888paruay.com/register?s=eqec", alt: "888PARUAY", glow: "#22c55e" },
  { src: "/ads/watch/sbo14k.webp", href: "https://cutt.ly/sb14k", alt: "SBO14K", glow: "#3b82f6" },
];

const UNDER_ADS = [
  { src: "/ads/watch/rb7.webp", href: "https://cutt.ly/rb7", alt: "RB7", glow: "#facc15" },
  { src: "/ads/watch/1xbetgoal.webp", href: "https://cutt.ly/1xbgoal", alt: "1XBET GOAL", glow: "#38bdf8" },
];

function AdGrid({ ads }) {
  return (
    <div className="watch-ads grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
      {ads.map((ad, index) => (
        <a
          key={ad.src}
          href={AD_LINK}
          target="_blank"
          rel="nofollow noopener noreferrer sponsored"
          className="watch-ad"
          style={{
            "--watch-ad-glow": ad.glow,
            "--watch-ad-delay": `${(index % 4) * -0.18}s`,
          }}
        >
          <img
            src={ad.src}
            alt={ad.alt}
            width={728}
            height={200}
            className="watch-ad-image"
          />
          <span className="watch-ad-shine" aria-hidden="true" />
          <span className="watch-ad-blink" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function WatchPageAds({ placement = "header" }) {
  const ads = placement === "under" ? UNDER_ADS : HEADER_ADS;
  return <AdGrid ads={ads} />;
}
