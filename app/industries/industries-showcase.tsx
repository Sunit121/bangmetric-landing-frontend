"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { INDUSTRIES } from "./industries-data";
import {
  FADE_UP_EASE,
  FADE_UP_VIEWPORT,
  fadeUpVariant,
  staggerContainer,
} from "./motion-variants";

const contentStagger = staggerContainer(0.12);
const contentFade = fadeUpVariant();
const cardLabelGrid = staggerContainer(0.08);
const cardLabelFade = fadeUpVariant();

export default function IndustriesShowcase() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const [openMobileId, setOpenMobileId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const isDetailInView = useInView(detailRef, FADE_UP_VIEWPORT);

  const selectedIndustry =
    INDUSTRIES.find((item) => item.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section className="w-full bg-white font-helvetica overflow-x-hidden">
      {/* Mobile accordion layout */}
      <div className="md:hidden container mx-auto px-4 sm:px-6 py-6 space-y-4">
        {INDUSTRIES.map((industry) => {
          const isOpen = openMobileId === industry.id;

          return (
            <div
              key={industry.id}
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
                        className="absolute top-2 right-2 -bottom-1 -left-1 bg-[#8A54E8] group-hover:bg-white transition-colors duration-300"
                      />
                      <div className="relative w-full h-full overflow-hidden bg-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                        <Image
                          src={industry.image}
                          alt={industry.imageAlt}
                          fill
                          sizes="140px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <motion.div
                    variants={contentFade}
                    initial="hidden"
                    whileInView="show"
                    viewport={FADE_UP_VIEWPORT}
                    className="flex-1 min-w-0 pb-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-[46px] h-[46px] shrink-0 rounded-[8px] overflow-hidden">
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
                            className="w-[100%] h-full object-contain"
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
                  </motion.div>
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
            </div>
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

          <div className="relative z-10 container mx-auto">
            <motion.div
              variants={cardLabelGrid}
              initial="hidden"
              whileInView="show"
              viewport={FADE_UP_VIEWPORT}
              className="grid grid-cols-2 sm:grid-cols-[repeat(4,150px)] md:grid-cols-[repeat(4,minmax(0,172px))] lg:grid-cols-[repeat(4,188px)] justify-center gap-4 sm:gap-5 md:gap-7"
            >
              {INDUSTRIES.map((industry) => {
                const isActive = industry.id === selectedId;

                return (
                  <motion.button
                    key={industry.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(industry.id)}
                    whileHover={{ x: 10, y: -10 }}
                    transition={{ duration: 0.4, ease: FADE_UP_EASE }}
                    className={`
                      group
                      h-[168px] md:h-[200px] lg:h-[200px]
                      w-full
                      px-3 py-4
                      flex flex-col items-center justify-center text-center gap-4
                      transition-[box-shadow,background-color] duration-300
                      ${isActive
                        ? "bg-gradient-to-b from-[#9663EC] to-[#7B45D6] text-white shadow-[0_8px_22px_rgba(123,69,214,0.28)]"
                        : "bg-white text-[#2E2E2E] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_24px_rgba(149,98,235,0.16)]"
                      }
                    `}
                  >
                    <div className="relative w-[68px] h-[68px] md:w-[82px] md:h-[82px] lg:w-[88px] lg:h-[88px] flex items-center justify-center shrink-0">
                      <Image
                        src={isActive ? industry.activeIcon : industry.icon}
                        alt=""
                        width={88}
                        height={88}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <motion.span
                      variants={cardLabelFade}
                      className={`text-[13px] md:text-[18px] leading-[1.25] whitespace-pre-line ${isActive
                        ? "font-medium text-white"
                        : "font-normal text-[#2E2E2E]"
                        }`}
                    >
                      {industry.cardLabel}
                    </motion.span>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </div>

        <div ref={detailRef} className="container mx-auto px-6 py-12 md:py-16 lg:py-20">
          <div className="lg:px-8 xl:px-10 flex flex-col md:flex-row items-start justify-between gap-8 md:gap-10 lg:gap-12 xl:gap-16">
            <div className="w-full md:w-[50%]">
              <div className="relative w-full aspect-[10/11] lg:aspect-square pl-2.5 pb-2.5 lg:pl-3.5 lg:pb-3.5">
                <div
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 bottom-0 left-0 lg:top-5 lg:right-5 bg-[#A38CEA]"
                />
                <div className="relative w-full h-full overflow-hidden bg-gray-100 shadow-[0_4px_18px_rgba(0,0,0,0.12)]">
                  {INDUSTRIES.map((industry) => {
                    const isSelected = industry.id === selectedIndustry.id;
                    return (
                      <Image
                        key={industry.id}
                        src={industry.image}
                        alt={isSelected ? industry.imageAlt : ""}
                        aria-hidden={!isSelected}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`object-cover ${
                          isSelected
                            ? "opacity-100 z-10"
                            : "opacity-0 z-0 pointer-events-none"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="w-full md:w-[50%] min-w-0 text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIndustry.id}
                  variants={contentStagger}
                  initial="hidden"
                  animate={isDetailInView ? "show" : "hidden"}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="w-full text-left"
                >
                  <motion.h2
                    variants={contentFade}
                    className="text-[28px] md:text-[30px] lg:text-[34px] xl:text-[40px] font-bold text-black leading-[1.18]"
                  >
                    {selectedIndustry.title}
                  </motion.h2>

                  <motion.p
                    variants={contentFade}
                    className="mt-4 lg:mt-5 xl:mt-6 text-[15px] md:text-[15.5px] lg:text-[18px] xl:text-[22px] leading-[1.4] text-[#111111]"
                  >
                    {selectedIndustry.summary}
                  </motion.p>

                  <motion.h3
                    variants={contentFade}
                    className="mt-5 lg:mt-6 xl:mt-7 text-[20px] md:text-[21px] lg:text-[25px] xl:text-[28px] font-bold text-black leading-[1.25]"
                  >
                    ServiceNow Industry Solutions
                  </motion.h3>

                  <motion.ul
                    variants={contentStagger}
                    className="mt-4 lg:mt-5 space-y-3.5 lg:space-y-4 xl:space-y-5 pl-5 list-disc marker:text-black"
                  >
                    {selectedIndustry.solutions.map((solution) => (
                      <motion.li
                        key={solution.heading}
                        variants={contentFade}
                        className="text-[13.5px] md:text-[13.5px] lg:text-[16px] xl:text-[20px] leading-[1.45] text-[#111111]"
                      >
                        <span className="font-bold text-black">
                          {solution.heading}
                        </span>{" "}
                        {solution.description}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
