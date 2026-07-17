"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Instagram, Menu, X } from "lucide-react";

const links = [
  { href: "#craft", label: "The Craft" },
  { href: "#collections", label: "Collections" },
  { href: "#feed", label: "Feed" },
  { href: "#contact", label: "Order" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        solid ? "bg-ivory/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a
          href="#top"
          className={`font-display text-2xl tracking-wide transition-colors ${
            solid ? "text-oxblood" : "text-ivory"
          }`}
        >
          Kasida <span className="italic font-medium">AT</span>
        </a>

        <ul
          className={`hidden md:flex items-center gap-9 text-sm eyebrow ${
            solid ? "text-walnut" : "text-ivory"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative group pb-1"
              >
                {l.label}
                <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-saffron transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://www.instagram.com/kasida.at"
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs eyebrow transition-colors ${
            solid
              ? "border-oxblood text-oxblood hover:bg-oxblood hover:text-ivory"
              : "border-ivory text-ivory hover:bg-ivory hover:text-oxblood"
          }`}
        >
          <Instagram size={14} /> @kasida.at
        </a>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden ${solid ? "text-walnut" : "text-ivory"}`}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-ivory border-t border-walnut/10"
        >
          <ul className="flex flex-col px-6 py-4 gap-4 text-walnut eyebrow text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://www.instagram.com/kasida.at"
                target="_blank"
                rel="noopener noreferrer"
                className="text-oxblood"
              >
                @kasida.at ↗
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
