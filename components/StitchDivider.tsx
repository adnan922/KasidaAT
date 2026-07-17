"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// A running-stitch line that "sews" itself across the section on scroll —
// a nod to Kasida AT's hand needlework (Tilla / Aari).
export default function StitchDivider({
  flip = false,
  tone = "saffron",
}: {
  flip?: boolean;
  tone?: "saffron" | "ivory";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const stroke = tone === "saffron" ? "#C9922A" : "#F4ECDE";

  return (
    <div
      ref={ref}
      className={`w-full overflow-hidden ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 60"
        className="w-full h-[40px] md:h-[60px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0 30 C 100 0, 150 60, 250 30 S 400 0, 500 30 S 650 60, 750 30 S 900 0, 1000 30 S 1150 60, 1200 30"
          stroke={stroke}
          strokeWidth="2"
          strokeDasharray="10 8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.circle
          cx="0"
          cy="30"
          r="4"
          fill={stroke}
          initial={{ opacity: 0 }}
          animate={
            inView
              ? { opacity: [0, 1, 1, 0], cx: [0, 300, 900, 1200] }
              : {}
          }
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
