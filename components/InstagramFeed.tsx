"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Instagram, MessageCircle } from "lucide-react";
import { instaTiles, stats } from "@/lib/data";

export default function InstagramFeed() {
  return (
    <section id="feed" className="bg-ivory py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="eyebrow text-oxblood mb-4"
        >
          @kasida.at
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl md:text-5xl mb-4"
        >
          Straight from the{" "}
          <span className="italic text-oxblood">feed</span>
        </motion.h2>
        <p className="text-walnut/60 font-light max-w-lg mx-auto">
          {stats[0].value} followers watch the atelier at work — new drops,
          bridal edits and behind-the-needle reels, daily.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3">
        {instaTiles.map((src, i) => (
          <motion.a
            href="https://www.instagram.com/kasida.at"
            target="_blank"
            rel="noopener noreferrer"
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            whileHover="hover"
            className="relative aspect-square overflow-hidden group"
          >
            <motion.div
              variants={{ hover: { scale: 1.1 } }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={src}
                alt="Kasida AT Instagram post"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              variants={{ hover: { opacity: 1 } }}
              className="absolute inset-0 bg-walnut/70 flex items-center justify-center gap-4 text-ivory"
            >
              <span className="flex items-center gap-1 text-sm">
                <Heart size={16} fill="currentColor" /> 
              </span>
              <span className="flex items-center gap-1 text-sm">
                <MessageCircle size={16} />
              </span>
            </motion.div>
          </motion.a>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <a
          href="https://www.instagram.com/kasida.at"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-oxblood text-oxblood px-8 py-3 eyebrow text-xs hover:bg-oxblood hover:text-ivory transition-colors"
        >
          <Instagram size={16} /> Follow @kasida.at
        </a>
      </div>
    </section>
  );
}
