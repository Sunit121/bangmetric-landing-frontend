"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function IndustriesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const contentContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="w-full bg-white pt-32 sm:pt-36 lg:pt-24 pb-8 md:pb-12 overflow-hidden">
      <div ref={ref} className="container mx-auto px-6">
        {/* Mobile layout: heading -> image -> paragraph */}
        <motion.div
          variants={contentContainer}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="flex flex-col items-center text-center gap-2 lg:hidden"
        >
          <motion.h1
            variants={fadeIn}
            className="relative z-10 font-helvetica font-bold uppercase text-black text-[20px] leading-[1.15] tracking-tight"
          >
            INDUSTRIES WE SERVE
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[320px] sm:max-w-[400px] mx-auto -mt-10 sm:-mt-12"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/images/industries/industries-banner.png"
                alt="Industries we serve illustration collage"
                width={1086}
                height={1448}
                priority
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </motion.div>

          <motion.p
            variants={fadeIn}
            className="mt-2 font-helvetica font-normal text-[13px] leading-[1.45] text-[#000000] max-w-[330px] sm:max-w-[460px] mx-auto"
          >
            BANGMETRIC helps organizations across industries streamline
            operations, improve service experiences, and maximize the value of
            their ServiceNow investment through industry-focused digital
            workflows.
          </motion.p>
        </motion.div>

        {/* Desktop layout */}
        <div className="hidden lg:flex flex-row items-center justify-between gap-14">
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.92 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-[50%] flex justify-start"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-full -mt-12"
            >
              <Image
                src="/images/industries/industries-banner.png"
                alt="Industries we serve illustration collage"
                width={1086}
                height={1448}
                priority
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </motion.div>

          <motion.div
            variants={contentContainer}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="w-[50%] text-left"
          >
            <motion.h1
              variants={fadeIn}
              className="font-helvetica font-bold uppercase text-black lg:text-[94px] xl:text-[110px] leading-[1.03] tracking-tight"
            >
              INDUSTRIES <br /> WE SERVE
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mt-6 font-helvetica font-normal text-[26px] leading-[1.4] text-[#000000]"
            >
              BANGMETRIC helps organizations across industries streamline
              operations, improve service experiences, and maximize the value of
              their ServiceNow investment through industry-focused digital
              workflows.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
