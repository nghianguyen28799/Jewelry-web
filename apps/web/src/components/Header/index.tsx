"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const isHome = pathname === "/" || pathname === "/home";

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScroll && current > 80) {
        setHidden(true); // scroll xuống → ẩn
      } else {
        setHidden(false); // scroll lên → hiện
      }

      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const navItems = [
    { name: "Home", href: "/home" },
    { name: "Shop", href: "/shop" },
    { name: "Service", href: "/service" },
    { name: "Contact", href: "/contact" },
  ];

  const bgColor = isHome ? "" : "bg-white/90";
  const textColor = isHome ? "text-white" : "text-gray-800";
  const textColorActive = "text-[#c9a24d]";

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 w-full z-50 ${bgColor} backdrop-blur-md shadow-sm`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        {/* Logo */}
        <Link href="/" className={`font-semibold text-lg tracking-wide ${textColor}`}>
          💎 Wangun
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:block relative">
          <ul className="flex gap-10 text-sm relative">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={`transition-colors duration-300 ${isActive ? textColorActive : `${textColor} hover:text-[#c9a24d]`}`}
                  >
                    {item.name}
                  </Link>

                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute left-0 -bottom-2 h-[2px] w-full bg-[#c9a24d]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className={`md:hidden ${textColor}`} aria-label="Toggle Menu">
          {open ? <X size={22} className="cursor-pointer" /> : <Menu size={22} className="cursor-pointer" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div initial={false} animate={{ height: open ? "auto" : 0 }} className="overflow-hidden md:hidden">
        <ul className="flex flex-col gap-6 px-6 pb-6 text-base">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block ${isActive ? `${textColorActive} font-semibold` : `${textColor} hover:text-black`}`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.header>
  );
}
