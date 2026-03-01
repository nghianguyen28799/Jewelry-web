"use client"
import Image from "next/image";
import BackgroundHome from "@/assets/background-home.png";
import Reveal from "@/components/Reveal";
import { useCallback } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const handleNavigateHome = useCallback(() => {
    router.push("/shop");
  }, [router]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden -mt-24">
      {/* Background Image */}
      <Image src={BackgroundHome} alt="Luxury Jewelry" fill priority className="object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center text-white px-6 pt-24">
        <Reveal>
          <section>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight">Inspired By Heavenly Wonders</h1>
          </section>
        </Reveal>

        <Reveal>
          <p className="mt-6 max-w-xl text-sm md:text-base opacity-80">The creations suffuse each sign with unique character</p>
        </Reveal>

        <Reveal>
          <section>
            <button
              className="mt-8 border border-white px-8 py-3 text-sm tracking-wide hover:bg-white hover:text-black transition duration-300 cursor-pointer"
              onClick={handleNavigateHome}
            >
              Discover the collection
            </button>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
