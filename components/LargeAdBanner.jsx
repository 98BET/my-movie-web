const AD_IMAGE = "/ads/meechok24-vip-base.jpg";
const AD_TITLE = "/ads/meechok24-title-glow.png";
const AD_URL =
  "https://meechok24.me/register_origi?pt=BKK&upline=BKKGFPN258WY";

const BALLS = [
  { src: "/ads/balls/ball-10-left.png", className: "vip-ad-ball vip-ad-ball-l10" },
  { src: "/ads/balls/ball-taiwan.png", className: "vip-ad-ball vip-ad-ball-tw" },
  { src: "/ads/balls/ball-china.png", className: "vip-ad-ball vip-ad-ball-cn" },
  { src: "/ads/balls/ball-10-right.png", className: "vip-ad-ball vip-ad-ball-r10" },
  { src: "/ads/balls/ball-indo.png", className: "vip-ad-ball vip-ad-ball-id" },
  { src: "/ads/balls/ball-star.png", className: "vip-ad-ball vip-ad-ball-st" },
];

export default function LargeAdBanner() {
  return (
    <div className="w-full flex justify-center px-3 py-5">
      <a
        href={AD_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="vip-ad block w-full max-w-[560px]"
      >
        <span className="vip-ad-frame">
          <img
            src={AD_IMAGE}
            alt="หวยหุ้นวีไอพี"
            className="vip-ad-image"
          />
          <img
            src={AD_TITLE}
            alt=""
            aria-hidden="true"
            className="vip-ad-title-letters"
          />
          {BALLS.map((ball) => (
            <img
              key={ball.src}
              src={ball.src}
              alt=""
              aria-hidden="true"
              className={ball.className}
            />
          ))}
          <span className="vip-ad-shine" aria-hidden="true" />
          <span className="vip-ad-bulb vip-ad-bulb-tl" aria-hidden="true" />
          <span className="vip-ad-bulb vip-ad-bulb-tr" aria-hidden="true" />
          <span className="vip-ad-bulb vip-ad-bulb-bl" aria-hidden="true" />
          <span className="vip-ad-bulb vip-ad-bulb-br" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
