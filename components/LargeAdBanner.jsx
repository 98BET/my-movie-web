const AD_IMAGE = "/ads/meechok24-vip.jpg";
const AD_URL =
  "https://meechok24.me/register_origi?pt=BKK&upline=BKKGFPN258WY";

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
          <span className="vip-ad-title-glow" aria-hidden="true" />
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
