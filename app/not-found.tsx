import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "الصفحة غير موجودة | Page not found | Gulf Orbit Green" };

export default function NotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen items-center justify-center bg-sand-50 p-6 text-center">
        <div>
          <p className="text-6xl font-bold text-leaf-800">404</p>
          <h1 className="mt-4 text-2xl font-bold text-leaf-900">الصفحة غير موجودة / Page not found</h1>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="/" className="rounded-lg bg-leaf-700 px-5 py-3 font-semibold text-white">الرئيسية</a>
            <a href="/en" className="rounded-lg border border-leaf-200 bg-white px-5 py-3 font-semibold text-leaf-800">Home (English)</a>
            <a href="https://wa.me/966532429504" className="rounded-lg bg-[#1f9d55] px-5 py-3 font-semibold text-white">واتساب / WhatsApp</a>
          </div>
        </div>
      </body>
    </html>
  );
}
