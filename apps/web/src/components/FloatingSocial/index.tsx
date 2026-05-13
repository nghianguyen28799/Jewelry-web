"use client";

import Link from "next/link";

export default function FloatingSocial() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Facebook */}
      <div className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-12 w-12 rounded-full bg-blue-500 opacity-60 animate-ping" />
        <Link
          href="https://facebook.com/yourpage"
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          aria-label="Facebook"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </Link>
      </div>

      {/* Zalo */}
      <div className="relative flex items-center justify-center">
        <span
          className="absolute inline-flex h-12 w-12 rounded-full bg-[#0068FF] opacity-60 animate-ping"
          style={{ animationDelay: "0.5s" }}
        />
        <Link
          href="https://zalo.me/yourzaloid"
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-12 h-12 flex items-center justify-center rounded-full bg-[#0068FF] text-white shadow-lg hover:scale-110 transition-transform duration-300"
          aria-label="Zalo"
        >
          {/* Zalo icon SVG */}
          <svg viewBox="0 0 64 64" fill="currentColor" className="w-7 h-7">
            <path d="M32 4C16.536 4 4 16.536 4 32c0 5.435 1.528 10.51 4.18 14.82L4 60l13.52-3.992A27.88 27.88 0 0 0 32 60c15.464 0 28-12.536 28-28S47.464 4 32 4zm-9.04 19.2h3.36l5.44 8.12V23.2h3.04v13.6h-3.04l-5.6-8.36v8.36h-3.2V23.2zm18.72 13.6h-8.64V23.2h8.64v2.72h-5.6v2.56h5.28v2.64h-5.28v2.96h5.6v2.72zm-18.32 2.72c-1.44 1.28-3.2 1.92-5.2 1.92-1.76 0-3.28-.48-4.56-1.44l1.76-2.24c.88.64 1.84.96 2.88.96.96 0 1.76-.28 2.4-.84.64-.56.96-1.28.96-2.16s-.32-1.6-.96-2.16c-.64-.56-1.44-.84-2.4-.84-.64 0-1.28.16-1.84.48l-.48-2.4c.72-.24 1.52-.36 2.4-.36 1.92 0 3.52.56 4.8 1.68 1.28 1.12 1.92 2.56 1.92 4.32 0 1.12-.24 2.12-.72 3.04z" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
