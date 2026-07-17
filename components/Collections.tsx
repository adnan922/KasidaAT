"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { pieces } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const card = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Collections() {
  return (
    <section id="collections" className="bg-walnut py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <p className="eyebrow text-saffron mb-4">The Atelier Edit</p>
            <h2 className="font-display text-ivory text-4xl md:text-5xl">
              Signature <span className="italic text-saffronLight">pieces</span>
            </h2>
          </div>
          <p className="text-ivory/50 font-light max-w-sm text-sm">
            No returns, exchange only — every garment is made and finished
            for a specific size. Ships across India.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              variants={card}
              whileHover="hover"
              className="group relative overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <motion.div
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={p.img}
                  alt={`${p.title} — ${p.craft}, Kasida AT`}
                  fill
                  className="object-cover"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-walnut/90 via-walnut/10 to-transparent" />

              <span className="absolute top-5 left-5 font-display italic text-saffronLight text-lg">
                {p.id}
              </span>

              <motion.div
                variants={{
                  hover: { y: -6 },
                }}
                className="absolute bottom-0 left-0 right-0 p-6"
              >
                <p className="eyebrow text-[10px] text-saffron mb-2">
                  {p.craft}
                </p>
                <h3 className="font-display text-ivory text-2xl">
                  {p.title}
                </h3>
                <motion.a
                  href="https://www.instagram.com/kasida.at"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, height: 0 }}
                  variants={{ hover: { opacity: 1, height: "auto" } }}
                  className="inline-block mt-3 text-xs text-ivory/80 underline decoration-saffron underline-offset-4"
                >
                  Enquire on Instagram ↗
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
