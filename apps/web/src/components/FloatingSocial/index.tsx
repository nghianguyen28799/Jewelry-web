"use client";

import Link from "next/link";
import { Facebook } from "lucide-react";
export default function FloatingSocial() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Facebook */}
      <Link
        href="https://facebook.com/yourpage"
        target="_blank"
        className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <Facebook size={20} />
      </Link>

      {/* Zalo */}
      <Link
        href="https://zalo.me/yourzaloid"
        target="_blank"
        className="w-12 h-12 flex items-center justify-center rounded-full bg-[#0068FF] text-white shadow-lg hover:scale-110 transition-transform duration-300 font-semibold text-sm"
      >
        Z
      </Link>
    </div>
  );
}
