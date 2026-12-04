"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { INDUSTRIES } from "./industries-data";

const contentStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const contentFade = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function IndustriesShowcase() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const [openMobileId, setOpenMobileId] = useState<string | null>(null);

  const selectedIndustry =
    INDUSTRIES.find((item) => item.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section className="w-full bg-white font-helvetica">
      {/* Mobile accordion layout */}
      <div className="md:hidden container mx-auto px-4 sm:px-6 py-6 space-y-4">
        {INDUSTRIES.map((industry) => {
          const isOpen = openMobileId === industry.id;

          return (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-[#F5F5F5] hover:bg-[#9562EB] rounded-[12px] p-5 sm:p-5 transition-colors duration-300"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenMobileId(isOpen ? null : industry.id)
                }
                className="w-full text-left block"
              >
                <div className="flex items-start gap-4">
                  <div className="w-[114px] sm:w-[136px] shrink-0">
                    <div className="relative w-full aspect-[4/5]">
                      <div
                        aria-hidden="true"
                        className="absolute top-2 right-2 -bottom-1 -left-1 bg-[#8A54E8] group-hover:bg-white transition-all duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                      />
                      <div className="relative w-full h-full overflow-hidden bg-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                        <Image
                          src={industry.image}
                          alt={industry.imageAlt}
                          fill
                          sizes="140px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-[46px] h-[46px] shrink-0 rounded-[8px] overflow-hidden transition-transform duration-300 group-hover:scale-110">
                        <div className="w-full h-full bg-[#9562EB] p-2 rounded-[8px] flex items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
                          <Image
                            src={industry.activeIcon}
                            alt=""
                            width={30}
                            height={30}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="absolute inset-0 w-full h-full bg-white p-2 rounded-[8px] flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Image
                            src={industry.mobileHoverIcon}
                            alt=""
                            width={30}
                            height={30}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      <h3 className="text-[15px] sm:text-[19px] font-bold text-black group-hover:text-white leading-[1.2] transition-colors duration-300">
                        {industry.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[12.5px] sm:text-[13.5px] leading-[1.4] text-[#1A1A1A] group-hover:text-white transition-colors duration-300">
                      {industry.summary}
                    </p>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                          opacity: {
                            duration: 0.45,
                            delay: 0.15,
                            ease: "easeOut",
                          },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                          opacity: { duration: 0.25, ease: "easeIn" },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <h4 className="mt-5 mb-3.5 text-center text-[15px] sm:text-[17px] font-bold text-black group-hover:text-white transition-colors duration-300">
                        ServiceNow Industry Solutions
                      </h4>

                      <ul className="space-y-3 pl-5 pr-2 pb-5 list-disc marker:text-black group-hover:marker:text-white">
                        {industry.solutions.map((solution) => (
                          <li
                            key={solution.heading}
                            className="text-[13px] sm:text-[14px] leading-[1.45] text-[#111111] group-hover:text-white transition-colors duration-300"
                          >
                            <span className="font-bold text-black group-hover:text-white transition-colors duration-300">
                              {solution.heading}
                            </span>{" "}
                            {solution.description}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-[18px] h-[18px] flex items-center justify-center"
                >
                  <Image
                    src={
                      isOpen
                        ? "/images/industries/minus.svg"
                        : "/images/industries/plus.svg"
                    }
                    alt=""
                    width={18}
                    height={18}
                    className="w-full h-full object-contain"
                  />
                </span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Desktop selector grid & detail view */}
      <div className="hidden md:block">
        <div className="relative w-full py-6 sm:py-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[76px] bottom-[64px] md:top-[96px] md:bottom-[86px] bg-[#F5F5F6]"
          />

          <div className="relative z-10 container mx-auto px-6">
            <div className="grid grid-cols-2 sm:grid-cols-[repeat(4,150px)] md:grid-cols-[repeat(4,172px)] lg:grid-cols-[repeat(4,188px)] justify-center gap-4 sm:gap-5 md:gap-7">
              {INDUSTRIES.map((industry) => {
                const isActive = industry.id === selectedId;

                return (
                  <motion.button
                    key={industry.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(industry.id)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`
                      group
                      h-[168px] md:h-[200px] lg:h-[200px]
                      w-full
                      px-3 py-4
                      flex flex-col items-center justify-center text-center gap-4
                      transition-all duration-200
                      ${isActive
                        ? "bg-gradient-to-b from-[#9663EC] to-[#7B45D6] text-white shadow-[0_8px_22px_rgba(123,69,214,0.28)]"
                        : "bg-white text-[#2E2E2E] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_24px_rgba(149,98,235,0.16)]"
                      }
                    `}
                  >
                    <div className="relative w-[68px] h-[68px] md:w-[82px] md:h-[82px] lg:w-[88px] lg:h-[88px] flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-110">
                      <Image
                        src={isActive ? industry.activeIcon : industry.icon}
                        alt=""
                        width={88}
                        height={88}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <span
                      className={`text-[13px] md:text-[18px] leading-[1.25] whitespace-pre-line ${isActive
                        ? "font-medium text-white"
                        : "font-normal text-[#2E2E2E]"
                        }`}
                    >
                      {industry.cardLabel}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-14 sm:py-16 md:py-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndustry.id}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-12 lg:gap-16 lg:px-8 xl:px-14"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, x: -24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-5 w-full max-w-[460px] md:max-w-none mx-auto"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="group/img relative w-full aspect-[7/8] cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-5 -bottom-3.5 -left-3.5 bg-[#A38CEA] transition-transform duration-500 ease-out group-hover/img:-translate-x-1.5 group-hover/img:translate-y-1.5"
                  />
                  <div className="relative w-full h-full overflow-hidden bg-gray-100 shadow-sm transition-shadow duration-500 group-hover/img:shadow-[0_14px_32px_rgba(149,98,235,0.22)]">
                    <Image
                      src={selectedIndustry.image}
                      alt={selectedIndustry.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.06]"
                    />
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                variants={contentStagger}
                className="md:col-span-7 text-left"
              >
                <motion.h2
                  variants={contentFade}
                  className="text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] font-bold text-black leading-tight"
                >
                  {selectedIndustry.title}
                </motion.h2>

                <motion.p
                  variants={contentFade}
                  className="mt-6 text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] leading-[1.42] text-[#111111]"
                >
                  {selectedIndustry.summary}
                </motion.p>

                <motion.h3
                  variants={contentFade}
                  className="mt-6 text-[18px] sm:text-[22px] md:text-[26px] lg:text-[30px] font-bold text-black"
                >
                  ServiceNow Industry Solutions
                </motion.h3>

                <motion.ul
                  variants={contentStagger}
                  className="mt-5 space-y-5 pl-6 list-disc marker:text-black"
                >
                  {selectedIndustry.solutions.map((solution) => (
                    <motion.li
                      key={solution.heading}
                      variants={contentFade}
                      className="text-[15px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[1.48] text-[#111111]"
                    >
                      <span className="font-bold text-black">
                        {solution.heading}
                      </span>{" "}
                      {solution.description}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
