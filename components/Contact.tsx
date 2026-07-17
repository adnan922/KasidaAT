"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Truck } from "lucide-react";
import StitchDivider from "./StitchDivider";

const notes = [
  {
    icon: MapPin,
    title: "Pathankot Atelier",
    desc: "Every piece is cut, embroidered and finished in-house before it ships.",
  },
  {
    icon: Truck,
    title: "Ships Across India",
    desc: "Tracked shipping to every state, packed to protect handwork in transit.",
  },
  {
    icon: MessageCircle,
    title: "Exchange Only",
    desc: "No returns — sizing queries are best resolved before you order, over chat.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-oxblood text-ivory py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="eyebrow text-saffronLight mb-4"
        >
          Commission a piece
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl md:text-6xl mb-8 leading-tight"
        >
          Let&apos;s stitch something{" "}
          <span className="italic text-saffronLight">of your own</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <a
            href="https://wa.me/918725931920"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-saffron text-walnut px-8 py-4 eyebrow text-xs hover:bg-saffronLight transition-colors"
          >
            WhatsApp +91 87259 31920
          </a>
          <a
            href="https://www.instagram.com/kasida.at"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-ivory/40 px-8 py-4 eyebrow text-xs hover:bg-ivory hover:text-oxblood transition-colors"
          >
            Message on Instagram
          </a>
        </motion.div>

        <StitchDivider tone="ivory" />

        <div className="grid sm:grid-cols-3 gap-8 mt-16 text-left">
          {notes.map((n, i) => (
            <motion.div
              key={n.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <n.icon className="text-saffronLight mb-4" size={22} />
              <h3 className="font-display text-xl mb-2">{n.title}</h3>
              <p className="text-ivory/60 text-sm font-light leading-relaxed">
                {n.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
