"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FADE_UP_VIEWPORT,
  fadeUpVariant,
  staggerContainer,
} from "./motion-variants";

const exploreContainer = staggerContainer(0.15);
const exploreFade = fadeUpVariant();

export default function ExploreServices() {
  return (
    <section className="relative w-full bg-black overflow-hidden py-16 sm:py-20 md:py-24 font-helvetica">
      <Image
        src="/images/bottom-banner.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-right scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
      />

      <motion.div
        variants={exploreContainer}
        initial="hidden"
        whileInView="show"
        viewport={FADE_UP_VIEWPORT}
        className="relative z-10 container mx-auto px-6 text-left"
      >
        <motion.h2
          variants={exploreFade}
          className="text-white text-[26px] sm:text-[32px] md:text-[38px] font-bold leading-tight"
        >
          Explore our services
        </motion.h2>

        <motion.div variants={exploreFade} className="mt-5">
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-8 py-2.5 text-[14px] font-medium rounded-[5px] bg-[#9562EB] text-white hover:bg-[#834be3] transition-all duration-200 active:scale-95"
          >
            Learn More
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
