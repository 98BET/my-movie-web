const AD_IMAGE = "/ads/meechok24-vip.jpg";
const AD_URL =
  "https://meechok24.me/register_origi?pt=BKK&upline=BKKGFPN258WY";

export default function LargeAdBanner() {
  return (
    <div className="w-full flex justify-center px-3 py-4">
      <a
        href={AD_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="block w-full max-w-[560px] overflow-hidden rounded-2xl border border-yellow-500/30 shadow-[0_0_28px_rgba(234,179,8,0.22)] hover:border-yellow-400 transition-colors"
      >
        <img
          src={AD_IMAGE}
          alt="หวยหุ้นวีไอพี"
          className="w-full h-auto block"
        />
      </a>
    </div>
  );
}
