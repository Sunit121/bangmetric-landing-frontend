"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FADE_UP_VIEWPORT,
  fadeUpVariant,
  staggerContainer,
} from "./motion-variants";

const WHY_POINTS = [
  "Simplify operations by automating repetitive tasks and connecting workflows across departments.",
  "Improve experiences for customers, employees, students, patients, and other stakeholders.",
  "Increase visibility into services, assets, risks, and operational performance.",
  "Strengthen governance through standardized processes, improved reporting, and better operational oversight.",
  "Unlock AI-driven productivity by identifying opportunities to apply AI and intelligent automation to everyday work.",
  "Build for the future with scalable ServiceNow solutions aligned with evolving business priorities.",
];

export default function WhyBangmetric() {
  const container = staggerContainer(0.12);
  const fadeIn = fadeUpVariant();

  return (
    <section className="w-full font-helvetica overflow-hidden">
      {/* Mobile layout */}
      <div className="mt-[30px] md:hidden">
        <div className="w-full bg-[#F5F5F6] pt-8 pb-6">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={FADE_UP_VIEWPORT}
            className="container mx-auto px-6 flex flex-col items-center text-center"
          >
            <motion.div variants={fadeIn}>
              <h2 className="text-[28px] sm:text-[32px] leading-tight text-black font-normal">
                Why <span className="font-bold">BANGMETRIC</span>
              </h2>
              <p className="mt-2 text-[14px] sm:text-[16px] text-[#1A1A1A]">
                With BANGMETRIC, organizations can:
              </p>
            </motion.div>

            <div className="mt-4 relative w-[250px] sm:w-[300px]">
              <Image
                src="/images/industries/industries-bottom-icon.png"
                alt="BANGMETRIC intelligent automation emblem"
                width={646}
                height={646}
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </div>

        <div className="w-full bg-white py-8">
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={FADE_UP_VIEWPORT}
            className="container mx-auto px-6 space-y-4"
          >
            {WHY_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3.5"
              >
                <div className="mt-[3px] shrink-0">
                  <Image
                    src="/Star.png"
                    alt=""
                    width={18}
                    height={18}
                    className="w-[16px] h-[16px] object-contain"
                  />
                </div>
                <motion.p
                  variants={fadeIn}
                  className="text-[14px] sm:text-[15px] leading-[1.45] text-[#111111]"
                >
                  {point}
                </motion.p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:block w-full bg-[#F5F5F6] py-10 md:py-14">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={FADE_UP_VIEWPORT}
          className="container mx-auto px-6"
        >
          <div className="lg:px-8 xl:px-14 flex flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="w-[54%]">
              <motion.div variants={fadeIn}>
                <h2 className="md:text-[42px] lg:text-[46px] leading-tight text-black font-normal">
                  Why <span className="font-bold">BANGMETRIC</span>
                </h2>
                <p className="mt-2 md:text-[18px] lg:text-[20px] text-[#1A1A1A]">
                  With BANGMETRIC, organizations can:
                </p>
              </motion.div>

              <motion.ul
                variants={container}
                className="mt-7 space-y-4 lg:space-y-5"
              >
                {WHY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-[3px] shrink-0">
                      <Image
                        src="/Star.png"
                        alt=""
                        width={22}
                        height={22}
                        className="w-[20px] h-[20px] lg:w-[22px] lg:h-[22px] object-contain"
                      />
                    </div>
                    <motion.p
                      variants={fadeIn}
                      className="md:text-[18px] lg:text-[19px] leading-[1.45] text-[#111111]"
                    >
                      {point}
                    </motion.p>
                  </li>
                ))}
              </motion.ul>
            </div>

            <div className="w-[46%] flex justify-end">
              <div className="relative md:w-[420px] lg:w-[500px] xl:w-[540px]">
                <Image
                  src="/images/industries/industries-bottom-icon.png"
                  alt="BANGMETRIC intelligent automation emblem"
                  width={646}
                  height={646}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
