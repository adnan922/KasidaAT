"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { heroImage } from "@/lib/data";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-walnut"
    >
      <motion.div style={{ y: imgY }} className="absolute inset-0 h-[130%]">
        <Image
          src={heroImage}
          alt="Hand-embroidered red Kashmiri ensemble with intricate Tilla and Aari needlework"
          fill
          priority
          className="object-cover object-top"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-t from-walnut via-walnut/40 to-walnut/10"
      />

      {/* fine gold border frame — echoes a dupatta edge */}
      <div className="pointer-events-none absolute inset-4 md:inset-8 border border-saffron/40" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="eyebrow text-saffronLight mb-5"
        >
          Srinagar Needlework · Est. Tilla &amp; Aari Atelier
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-display text-ivory text-6xl sm:text-7xl md:text-8xl leading-[0.95]"
        >
          Every thread
          <br />
          <span className="italic text-saffronLight">tells a story</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-7 max-w-md text-ivory/80 font-light"
        >
          Kasida AT — original hand-embroidered Kashmiri couture by Ansuya
          Thakur. Luxe Tilla &amp; Aari craftsmanship, shipped across India.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          href="#collections"
          className="mt-10 inline-flex items-center gap-2 bg-saffron text-walnut px-8 py-3 eyebrow text-xs hover:bg-saffronLight transition-colors"
        >
          View Collections
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-ivory/70"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
