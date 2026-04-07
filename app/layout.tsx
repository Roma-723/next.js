import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F5F7FA] text-[#0F172A]">
        <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="h-[88px] flex items-center justify-between">
              <Link href="/" className="text-[#0C4A6E] text-[22px] font-bold">
                The Ethereal
              </Link>

              <nav className="hidden md:flex items-center gap-10">
                <Link href="/" className="text-[#408DB7] text-[18px] font-medium">
                  Home
                </Link>
                <Link href="/about" className="text-[18px] font-medium hover:text-[#386382] transition">
                  About
                </Link>
                <Link href="/contact" className="text-[18px] font-medium hover:text-[#386382] transition">
                  Contact
                </Link>
              </nav>

              <button className="bg-[#386382] hover:bg-[#2f556f] transition text-white px-6 py-3 rounded-2xl font-medium shadow-sm">
                Get in Touch
              </button>
            </div>
          </div>
        </header>
        <main className="pt-[88px]">{children}</main>
          <footer className="bg-[#EEF2F6] py-8">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        <div>
          <h3 className="text-[18px] font-semibold text-[#2F3941]">
            The Ethereal Studio
          </h3>
          <p className="text-[14px] text-[#7A838C] mt-2">
            © 2024 The Ethereal Studio. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#7A838C]">
          <Link href="#" className="hover:text-[#2F3941] transition">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[#2F3941] transition">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-[#2F3941] transition">
            LinkedIn
          </Link>
          <Link href="#" className="hover:text-[#2F3941] transition">
            Instagram
          </Link>
        </div>

      </div>
    </footer>
      </body>
    </html>
  );
}