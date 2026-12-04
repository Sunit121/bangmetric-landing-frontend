"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

type NewsEvent = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  link: string | null;
  is_featured: boolean;
};

const fallbackBig = [
  { id: "1", title: "Join us at ServiceNow\nKnowledge 2026", description: "as we connect with industry leaders, explore platform innovations, and share insights shaping the future of digital transformation.", image_url: "/R1.png", link: null, is_featured: true },
  { id: "2", title: "BANGMETRIC is Now a ServiceNow Specialist Partner", description: "We’re proud to be recognized as a ServiceNow Specialist Partner, reinforcing our expertise, proven delivery, and commitment to customer success.", image_url: "/R2.png", link: null, is_featured: true },
];


export default function ResourcesCardsPage() {
  const [bigCards, setBigCards] = useState<NewsEvent[]>(fallbackBig);

  useEffect(() => {
    fetch("/api/news-events")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const featured = data.filter((d: NewsEvent) => d.is_featured);
          if (featured.length > 0) setBigCards(featured);
        }
      })
      .catch(() => {
        setBigCards(fallbackBig);
      });
  }, []);


  return (
    <section className="w-full flex justify-center px-4 md:px-8 lg:px-10 mb-20 overflow-hidden bg-[#F5F5F7] py-12">
      <div className="w-full max-w-[1200px] space-y-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 px-8 md:px-14">
          {bigCards.map((card, i) => (
            <div key={i} className="flex flex-col">
              <div className="relative w-full aspect-[16/8] rounded-[10px] overflow-hidden">
                <Image src={card.image_url || "/R1.png"} alt={card.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>

              <h3 className="mt-4 text-[24px] md:text-[26px] leading-tight whitespace-pre-line">
                {card.title}
              </h3>

              <p className="mt-2 text-[13px] leading-relaxed">
                {card.description}
              </p>

              <button className="mt-3 w-fit px-5 py-2 rounded-[6px] bg-[#9562EB] text-white text-[14px]">
                Read More
              </button>
            </div>
          ))}
        </div>

     

      </div>
    </section>
  );
}