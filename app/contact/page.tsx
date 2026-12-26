import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 min-h-screen text-gray-100 space-y-8">
      <div className="theme-section">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">
          ติดต่อลงโฆษณา / Contact & ADS
        </h1>
        <p className="text-xs md:text-sm text-gray-400 mt-1">
          สนใจลงแบนเนอร์โฆษณาหรือโปรโมทเว็บไซต์บน 14kmovie ติดต่อเราได้ผ่านช่องทางด้านล่างนี้
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="theme-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#f0d78c] flex items-center gap-2">
            <span>💬</span> ช่องทางติดต่อด่วน
          </h2>
          <div className="space-y-3 text-sm text-gray-300">
            <a
              href="https://t.me/contact14k"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-xl bg-black/30 border border-[#d7dde6]/10 hover:border-[#d4af37]/55 transition-colors"
            >
              <span className="text-gray-400">Telegram / Direct:</span>
              <span className="font-semibold text-[#f0d78c] break-all">@contact14k</span>
            </a>
            <a
              href="mailto:hydraxyedyub@gmail.com"
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-xl bg-black/30 border border-[#d7dde6]/10 hover:border-[#d4af37]/55 transition-colors"
            >
              <span className="text-gray-400">Email สนับสนุน:</span>
              <span className="font-semibold text-[#f0d78c] break-all">hydraxyedyub@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="theme-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#f0d78c] flex items-center gap-2">
            <span>📊</span> รูปแบบโฆษณาที่มีบริการ
          </h2>
          <ul className="space-y-2 text-xs md:text-sm text-gray-300 list-disc list-inside">
            <li><strong className="text-white">Top Banner:</strong> แบนเนอร์แสดงผลด้านบนสุดทุกหน้าเว็บไซต์</li>
            <li><strong className="text-white">Watch Page Ad:</strong> แบนเนอร์ขนาดพอดีเหนือตัวเล่นวิดีโอ</li>
            <li><strong className="text-white">Popup / Popunder:</strong> โฆษณาหน้าต่างเสริมตามตกลง</li>
          </ul>
        </div>
      </div>

      <div className="text-center pt-6">
        <Link
          href="/"
          className="theme-gold-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105"
        >
          ← กลับสู่หน้าหลักภาพยนตร์
        </Link>
      </div>
    </main>
  );
}
