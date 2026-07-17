"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StitchDivider from "./StitchDivider";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" },
  }),
};

const techniques = [
  {
    name: "Tilla",
    desc: "Metallic gold and silver thread, couched by hand onto silk and velvet for a raised, jewel-like finish.",
  },
  {
    name: "Aari",
    desc: "A hooked needle chases fine chain-stitch across the fabric — the technique behind our floral and paisley motifs.",
  },
  {
    name: "Sozni",
    desc: "Delicate needle-and-thread embroidery, worked entirely by hand, often taking artisans weeks per piece.",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="bg-ivory py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p custom={0} variants={fadeUp} className="eyebrow text-oxblood mb-4">
            From Srinagar, By Hand
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl leading-tight mb-6"
          >
            Original designs by{" "}
            <span className="italic text-oxblood">Ansuya Thakur</span>
          </motion.h2>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-walnut/80 leading-relaxed mb-8 max-w-lg font-light"
          >
            Kasida — from the Persian word for embroidery — is our promise:
            every piece that leaves the atelier is needle-worked, not
            printed. We work exclusively in Kashmir&apos;s three signature
            hand techniques, pairing heritage craft with contemporary
            silhouettes for the modern trousseau.
          </motion.p>

          <div className="space-y-6">
            {techniques.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i + 3}
                variants={fadeUp}
                className="flex gap-5 border-l-2 border-saffron/50 pl-5"
              >
                <span className="font-display italic text-2xl text-saffron shrink-0 w-20">
                  {t.name}
                </span>
                <p className="text-sm text-walnut/70 font-light leading-relaxed">
                  {t.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] w-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1759840278276-fe8d58873dc3?auto=format&fit=crop&w=1000&q=80"
            alt="Close-up of intricate hand embroidery on red fabric, Kasida AT"
            fill
            className="object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 bg-oxblood text-ivory px-6 py-5 hidden sm:block">
            <p className="font-display italic text-3xl text-saffronLight">
              100%
            </p>
            <p className="eyebrow text-[10px] mt-1">Original Handwork</p>
          </div>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto mt-24">
        <StitchDivider />
      </div>
    </section>
  );
}
