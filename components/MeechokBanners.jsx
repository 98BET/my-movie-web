import { AD_LINK } from "../lib/adLink";

const BANNERS = [
  {
    src: "/ads/meechok/no-promo.webp",
    alt: "มีโชค24 ไม่รับโปรโมชั่น",
    glow: "#38bdf8",
  },
  {
    src: "/ads/meechok/deposit-300.webp",
    alt: "มีโชค24 ฝากขั้นต่ำ 300 รับเพิ่ม 5%",
    glow: "#4ade80",
  },
  {
    src: "/ads/meechok/bonus-10-slots.webp",
    alt: "มีโชค24 รับเพิ่ม 10% ทุกยอดฝาก",
    glow: "#a3e635",
  },
  {
    src: "/ads/meechok/bonus-10-casino.webp",
    alt: "มีโชค24 รับเพิ่ม 10% ทุกยอดฝาก เล่นได้เฉพาะคาสิโน",
    glow: "#facc15",
  },
];

export default function MeechokBanners() {
  return (
    <div className="meechok-banners">
      {BANNERS.map((banner, index) => (
        <a
          key={banner.src}
          href={AD_LINK}
          target="_blank"
          rel="nofollow noopener noreferrer sponsored"
          className="watch-ad meechok-banner"
          style={{
            "--watch-ad-glow": banner.glow,
            "--watch-ad-delay": `${index * -0.16}s`,
          }}
        >
          <img
            src={banner.src}
            alt={banner.alt}
            width={1024}
            height={286}
            className="watch-ad-image meechok-banner-image"
          />
          <span className="watch-ad-shine" aria-hidden="true" />
          <span className="watch-ad-blink" aria-hidden="true" />
          <span className="meechok-banner-bulb meechok-banner-bulb-tl" aria-hidden="true" />
          <span className="meechok-banner-bulb meechok-banner-bulb-tr" aria-hidden="true" />
          <span className="meechok-banner-bulb meechok-banner-bulb-bl" aria-hidden="true" />
          <span className="meechok-banner-bulb meechok-banner-bulb-br" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
