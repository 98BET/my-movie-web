const HEADER_ADS = [
  { src: "/ads/watch/ufc4.webp", href: "https://cutt.ly/ufc4", alt: "UFC4" },
  { src: "/ads/watch/ssgame666.webp", href: "https://cutt.ly/ssgame6661", alt: "SSGAME666" },
  { src: "/ads/watch/chok168.webp", href: "https://7ifieu.s.gy/chok168-0374k", alt: "Chok168" },
  { src: "/ads/watch/phet168.webp", href: "https://phet168.top/037hd4k", alt: "PHET168" },
  { src: "/ads/watch/huayred.webp", href: "https://cutt.ly/HUAYRED", alt: "HUAYRED" },
  { src: "/ads/watch/la350.webp", href: "https://cutt.ly/la350", alt: "LA350" },
  { src: "/ads/watch/ufanice.webp", href: "https://cutt.ly/UNICEBANNER", alt: "UFANICE" },
  { src: "/ads/watch/vela88.webp", href: "https://cutt.ly/vela88", alt: "VELA88" },
  { src: "/ads/watch/huay88.webp", href: "https://cutt.ly/HUAY488BANNER", alt: "HUAY88" },
  { src: "/ads/watch/g2g222.webp", href: "https://cutt.ly/g2g222", alt: "G2G222" },
  { src: "/ads/watch/huaypung.webp", href: "https://cutt.ly/HYPUNGBANNER", alt: "HUAYPUNG" },
  { src: "/ads/watch/sbobet888.webp", href: "https://cutt.ly/Sbo888win", alt: "SBOBET888" },
  { src: "/ads/watch/sbobetone.webp", href: "https://cutt.ly/Sboone", alt: "SBOBETONE" },
  { src: "/ads/watch/baccarat888.webp", href: "https://cutt.ly/Bcr888", alt: "BACCARAT888" },
  { src: "/ads/watch/elon24h.webp", href: "https://cutt.ly/ELON24H", alt: "ELON24H" },
  { src: "/ads/watch/nekoatk.webp", href: "https://nekoatk.com/register?hid=Q2Q2L1K7TG", alt: "NEKOATK" },
  { src: "/ads/watch/miracle55.webp", href: "https://m.miracle55v1.net/th/register?utm_source=seo&utm_medium=banner&utm_campaign=037hd4k", alt: "Miracle55" },
  { src: "/ads/watch/888paruay.webp", href: "https://888paruay.com/register?s=eqec", alt: "888PARUAY" },
  { src: "/ads/watch/sbo14k.webp", href: "https://cutt.ly/sb14k", alt: "SBO14K" },
];

const UNDER_ADS = [
  { src: "/ads/watch/rb7.webp", href: "https://cutt.ly/rb7", alt: "RB7" },
  { src: "/ads/watch/1xbetgoal.webp", href: "https://cutt.ly/1xbgoal", alt: "1XBET GOAL" },
];

function AdGrid({ ads }) {
  return (
    <div className="watch-ads grid grid-cols-1 md:grid-cols-2 gap-2">
      {ads.map((ad) => (
        <a
          key={ad.src}
          href={ad.href}
          target="_blank"
          rel="nofollow noopener noreferrer sponsored"
          className="watch-ad block overflow-hidden rounded-lg border border-neutral-800/80 bg-neutral-950 hover:border-yellow-500/50 transition-colors"
        >
          <img
            src={ad.src}
            alt={ad.alt}
            width={728}
            height={200}
            className="block w-full h-auto"
          />
        </a>
      ))}
    </div>
  );
}

export default function WatchPageAds({ placement = "header" }) {
  const ads = placement === "under" ? UNDER_ADS : HEADER_ADS;
  return <AdGrid ads={ads} />;
}
