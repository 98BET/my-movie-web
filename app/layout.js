import { Geist, Geist_Mono, Prompt } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import SearchBox from "../components/SearchBox";
 
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
 
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
 
// ฟอนต์ Prompt รองรับภาษาไทยได้สวยงามกว่า Geist สำหรับข้อความไทย
const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});
 
export const metadata = {
  title: "14kmovie - ดูหนังออนไลน์ฟรี",
  description: "เว็บดูหนังออนไลน์ฟรี 14kmovie ภาพชัด HD ไม่มีสะดุด",
};
 
export default function RootLayout({ children }) {
  const year = new Date().getFullYear();
 
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} ${prompt.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#070708] text-gray-200 font-[family-name:var(--font-prompt)] selection:bg-[#d4af37] selection:text-black">
        {/* Navbar แสดงผลทุกหน้า */}
        <header className="site-header sticky top-0 z-50 backdrop-blur-md">
          <div className="site-header-line w-full" />
 
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="group flex items-center gap-3 shrink-0"
            >
              <img
                src="/logo-14kmovie.png"
                alt="14kmovie"
                width={943}
                height={210}
                className="h-8 sm:h-10 w-auto transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-xs text-[#d4af37]/85 hidden lg:flex flex-col leading-tight font-medium">
                <span>ดูหนังออนไลน์ฟรี</span>
                <span className="text-[#d7dde6]/55">24 ชั่วโมง • ภาพชัด HD</span>
              </span>
            </Link>
 
            {/* ช่องค้นหาหนัง */}
            <div className="flex-1 max-w-md">
              <SearchBox />
            </div>
          </div>
        </header>
 
        {/* ส่วนเนื้อหาหลัก */}
        <main className="flex-1">{children}</main>
 
        {/* Footer แสดงผลทุกหน้า */}
        <footer className="site-footer mt-12">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img
                src="/logo-14kmovie.png"
                alt="14kmovie"
                width={943}
                height={210}
                className="h-7 w-auto"
              />
              <p className="text-xs text-[#d7dde6]/55">
                © {year} 14kmovie — ดูหนังออนไลน์ฟรี
              </p>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-[#f0d78c] hover:text-white transition-colors"
            >
              ติดต่อลงโฆษณา
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}