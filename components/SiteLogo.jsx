export default function SiteLogo({ compact = false }) {
  return (
    <div
      className={
        compact
          ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-black font-black px-2 py-1 rounded text-sm tracking-tight"
          : "relative bg-gradient-to-br from-yellow-400 to-yellow-600 text-black font-black px-3 py-1.5 rounded-lg text-xl tracking-tight shadow-[0_0_18px_rgba(234,179,8,0.45)] transition-transform duration-200 group-hover:scale-105"
      }
    >
      มีโชค24
    </div>
  );
}
