import { AD_LINK } from "../lib/adLink";

const BANNERS = [
  {
    id: "no-promo",
    alt: "มีโชค24 ไม่รับโปรโมชั่น",
    glow: "#38bdf8",
    layers: [
      { src: "/ads/meechok/layers/no-promo-base.webp", className: "meechok-layer meechok-layer-base" },
      { src: "/ads/meechok/layers/no-promo-bills.webp", className: "meechok-layer meechok-layer-prop meechok-prop-float-1" },
      { src: "/ads/meechok/layers/no-promo-coins.webp", className: "meechok-layer meechok-layer-prop meechok-prop-float-2" },
      { src: "/ads/meechok/layers/no-promo-chars.webp", className: "meechok-layer meechok-layer-char meechok-char-breathe-1" },
      { src: "/ads/meechok/layers/no-promo-text.webp", className: "meechok-layer meechok-layer-text" },
    ],
  },
  {
    id: "deposit-300",
    alt: "มีโชค24 ฝากขั้นต่ำ 300 รับเพิ่ม 5%",
    glow: "#4ade80",
    layers: [
      { src: "/ads/meechok/layers/deposit-300-base.webp", className: "meechok-layer meechok-layer-base" },
      { src: "/ads/meechok/layers/deposit-300-props.webp", className: "meechok-layer meechok-layer-prop meechok-scene-drift-1" },
      { src: "/ads/meechok/layers/deposit-300-cast.webp", className: "meechok-layer meechok-layer-char meechok-char-breathe-2" },
      { src: "/ads/meechok/layers/deposit-300-woman.webp", className: "meechok-layer meechok-layer-char meechok-scene-drift-1" },
      { src: "/ads/meechok/layers/deposit-300-text.webp", className: "meechok-layer meechok-layer-text" },
    ],
  },
  {
    id: "bonus-10-slots",
    alt: "มีโชค24 รับเพิ่ม 10% ทุกยอดฝาก",
    glow: "#a3e635",
    layers: [
      { src: "/ads/meechok/layers/bonus-10-slots-base.webp", className: "meechok-layer meechok-layer-base" },
      { src: "/ads/meechok/layers/bonus-10-slots-chars.webp", className: "meechok-layer meechok-layer-char meechok-scene-drift-2" },
      { src: "/ads/meechok/layers/bonus-10-slots-props.webp", className: "meechok-layer meechok-layer-prop meechok-scene-drift-2" },
      { src: "/ads/meechok/layers/bonus-10-slots-text.webp", className: "meechok-layer meechok-layer-text" },
    ],
  },
  {
    id: "bonus-10-casino",
    alt: "มีโชค24 รับเพิ่ม 10% ทุกยอดฝาก เล่นได้เฉพาะคาสิโน",
    glow: "#facc15",
    layers: [
      { src: "/ads/meechok/layers/bonus-10-casino-base.webp", className: "meechok-layer meechok-layer-base" },
      { src: "/ads/meechok/layers/bonus-10-casino-cards.webp", className: "meechok-layer meechok-layer-prop meechok-prop-float-1" },
      { src: "/ads/meechok/layers/bonus-10-casino-gold.webp", className: "meechok-layer meechok-layer-prop meechok-prop-float-2" },
      { src: "/ads/meechok/layers/bonus-10-casino-chips.webp", className: "meechok-layer meechok-layer-prop meechok-prop-float-1" },
      { src: "/ads/meechok/layers/bonus-10-casino-woman.webp", className: "meechok-layer meechok-layer-char meechok-char-breathe-1" },
      { src: "/ads/meechok/layers/bonus-10-casino-text.webp", className: "meechok-layer meechok-layer-text" },
    ],
  },
];

export default function MeechokBanners() {
  return (
    <div className="meechok-banners">
      {BANNERS.map((banner, index) => (
        <a
          key={banner.id}
          href={AD_LINK}
          target="_blank"
          rel="nofollow noopener noreferrer sponsored"
          className="watch-ad meechok-banner"
          style={{
            "--watch-ad-glow": banner.glow,
            "--watch-ad-delay": `${index * -0.16}s`,
          }}
        >
          <span className="meechok-banner-frame">
            {banner.layers.map((layer, layerIndex) => (
              <img
                key={layer.src}
                src={layer.src}
                alt={layerIndex === 0 ? banner.alt : ""}
                width={1024}
                height={286}
                className={layer.className}
                aria-hidden={layerIndex === 0 ? undefined : true}
              />
            ))}
            <span className="watch-ad-shine" aria-hidden="true" />
            <span className="meechok-banner-bulb meechok-banner-bulb-tl" aria-hidden="true" />
            <span className="meechok-banner-bulb meechok-banner-bulb-tr" aria-hidden="true" />
            <span className="meechok-banner-bulb meechok-banner-bulb-bl" aria-hidden="true" />
            <span className="meechok-banner-bulb meechok-banner-bulb-br" aria-hidden="true" />
          </span>
        </a>
      ))}
    </div>
  );
}
