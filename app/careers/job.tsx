"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";

type Job = {
  id: string;
  title: string;
  level: string;
  type: string;
  mode: string;
  location: string;
};

function formatMeta(job: Job) {
  const level = job.level ? job.level.charAt(0).toUpperCase() + job.level.slice(1) : "";
  const type = job.type ? job.type.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";
  const mode = job.mode ? job.mode.charAt(0).toUpperCase() + job.mode.slice(1) : "";
  return [level, type, mode].filter(Boolean).join("  |  ");
}

export default function JobsPage() {
  const router = useRouter();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setAllJobs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(allJobs.length / pageSize));
  const [page, setPage] = useState(1);

  const start = (page - 1) * pageSize;
  const jobs = allJobs.slice(start, start + pageSize);

  const handleApply = (jobId: string) => {
    router.push(`/join?job=${jobId}`);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 80 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <motion.section
      ref={ref}
      className="w-full bg-[#F7F7FB] py-16 flex justify-center"
      variants={sectionVariants}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? "show" : "hidden"}
    >
      <div className="w-full max-w-[1100px] px-4 sm:px-6">

        <motion.p
          className="font-helvetica text-gray-600 mb-6 text-[16px]"
          variants={itemVariants}
        >
          Find a job opening suited for you
        </motion.p>

        <motion.div
          className="bg-white rounded-[4px] shadow-sm border border-gray-200"
          variants={sectionVariants}
        >
          {loading ? (
            <div className="px-8 py-12 text-center text-gray-400 text-[14px]">
              Loading jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div className="px-8 py-12 text-center text-gray-400 text-[14px]">
              No open positions at the moment. Check back soon!
            </div>
          ) : (
            jobs.map((job, idx) => (
              <motion.div key={job.id} variants={itemVariants}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 sm:px-8 py-6 gap-4">
                  <div className="flex-1">
                    <h3 className="text-[15px] font-medium text-black">
                      {job.title}
                    </h3>
                    <p className="text-[13px] text-gray-500 mt-1">
                      {formatMeta(job)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                    <button
                      onClick={() => handleApply(job.id)}
                      className="px-4 py-1.5 text-[13px] border border-[#9562EB] text-[#9562EB] rounded-[4px] hover:bg-[#7B5CFF] hover:text-white transition whitespace-nowrap"
                    >
                      Apply Now
                    </button>

                    <button
                      className="text-black hover:text-[#7B5CFF] transition flex-shrink-0"
                      title="Share"
                      onClick={() => {
                        const url = `${window.location.origin}/careers?job=${job.id}`;
                        if (navigator.share) {
                          navigator.share({ title: job.title, url });
                        } else {
                          navigator.clipboard.writeText(url);
                          alert("Link copied to clipboard!");
                        }
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.02-4.11A2.99 2.99 0 0 0 18 7.91a3 3 0 1 0-3-3c0 .24.04.47.09.7L8.07 9.72A3 3 0 0 0 6 9a3 3 0 1 0 0 6c.96 0 1.82-.45 2.38-1.15l7.02 4.11c-.05.21-.08.43-.08.65a3 3 0 1 0 3-3z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {idx !== jobs.length - 1 && (
                  <div className="h-px bg-black mx-8" />
                )}
              </motion.div>
            ))
          )}

          {totalPages > 1 && (
            <motion.div
              className="flex justify-end items-center gap-4 px-8 py-6 text-[13px] text-gray-600"
              variants={itemVariants}
            >
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={
                      page === p
                        ? "text-[#9562EB] font-medium"
                        : "hover:text-[#AB9AE8]"
                    }
                  >
                    {p}
                  </button>
                );
              })}

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                className="hover:text-[#AB9AE8]"
              >
                Next &gt;
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
