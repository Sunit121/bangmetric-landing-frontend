"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Check } from "lucide-react";

export default function GetInTouch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingAccepted, setMarketingAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!privacyAccepted) {
      setPrivacyError(true);
      return;
    }
    setPrivacyError(false);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, marketingConsent: marketingAccepted }),
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Something went wrong. Please try again.");
        return;
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setPrivacyAccepted(false);
      setMarketingAccepted(false);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="getintouch"
      ref={ref}
      className="
        w-full
        flex justify-center
        bg-no-repeat bg-center
        pt-12 sm:pt-16 md:pt-20
      "
      style={{
        backgroundImage: "url('/GetT4.png')",
        backgroundSize: "cover",
      }}
    >
      <div className="w-full max-w-[1100px] px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-12">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2 text-center lg:text-left"
        >
          <h2 className="font-[Helvetica] font-bold text-[26px] sm:text-[34px] md:text-[44px] lg:text-[48px] text-black mb-2">
            Get in Touch Today!
          </h2>

          <div className="flex justify-center lg:justify-start">
            <svg
              viewBox="0 0 284 20"
              className="w-[180px] sm:w-[220px] md:w-[260px] lg:w-[284px] h-auto mb-6 md:mb-8"
            >
              <path
                d="M2 18C60 2 220 2 282 18"
                stroke="#9562EB"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 pb-6 md:pb-10">

            <div className="flex flex-col sm:flex-row gap-4">

              <div className="w-full text-left">
                <label className="text-[13px] md:text-[14px] text-black mb-1 block">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="
                    w-full h-[38px] md:h-[42px]
                    rounded-[6px]
                    border border-gray-300
                    px-3 bg-white
                    outline-none
                    transition-all duration-200
                    hover:border-2 hover:border-[#9562EB]
                    focus:border-2 focus:border-[#9562EB]
                  "
                />
              </div>

              <div className="w-full text-left">
                <label className="text-[13px] md:text-[14px] text-black mb-1 block">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="
                    w-full h-[38px] md:h-[42px]
                    rounded-[6px]
                    border border-gray-300
                    px-3 bg-white
                    outline-none
                    transition-all duration-200
                    hover:border-2 hover:border-[#9562EB]
                    focus:border-2 focus:border-[#9562EB]
                  "
                />
              </div>

            </div>

            <div className="text-left">
              <label className="text-[13px] md:text-[14px] text-black mb-1 block">
                Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="
                  w-full
                  rounded-[6px]
                  border border-gray-300
                  px-3 py-2
                  bg-white
                  resize-none
                  outline-none
                  transition-all duration-200
                  hover:border-2 hover:border-[#9562EB]
                "
              />
            </div>

            <div className="space-y-3 text-left">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => {
                    setPrivacyAccepted(e.target.checked);
                    if (e.target.checked) setPrivacyError(false);
                  }}
                  className="mt-[3px] h-4 w-4 shrink-0 accent-[#9562EB]"
                />
                <span className="text-[12px] md:text-[13px] text-gray-700 leading-snug">
                  I have read and agree to the{" "}
                  <a
                    href="/policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9562EB] underline underline-offset-2 hover:text-[#7A4ED9]"
                  >
                    Privacy Policy
                  </a>
                  , and consent to Bangmetric processing my personal data to respond to my enquiry.{" "}
                  <span className="text-red-500">*</span>
                </span>
              </label>
              {privacyError && (
                <p className="text-red-500 text-[11px] -mt-1 ml-6">
                  Please accept the Privacy Policy to continue.
                </p>
              )}

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={marketingAccepted}
                  onChange={(e) => setMarketingAccepted(e.target.checked)}
                  className="mt-[3px] h-4 w-4 shrink-0 accent-[#9562EB]"
                />
                <span className="text-[12px] md:text-[13px] text-gray-700 leading-snug">
                  I agree to receive marketing communications (news, events, insights) from Bangmetric. You may unsubscribe at any time. (Optional)
                </span>
              </label>
            </div>

            <div className="flex justify-center lg:justify-start">
              <button
                type="submit"
                disabled={submitting}
                className="
                  bg-gradient-to-r from-[#9562EB] to-[#7A4ED9]
                  text-white
                  w-[120px] sm:w-[130px] md:w-[140px]
                  h-[36px] sm:h-[38px] md:h-[40px]
                  rounded-[6px]
                  text-[13px] md:text-[14px]
                  shadow-md
                  hover:opacity-90
                  transition
                  disabled:opacity-50
                "
              >
                {submitting ? "Sending..." : "Submit"}
              </button>
            </div>

          </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center lg:items-start py-12 md:py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6"
              >
                <Check size={48} className="text-[#9562EB]" strokeWidth={3} />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-[Helvetica] font-bold text-[28px] md:text-[36px] text-black mb-3 text-center lg:text-left"
              >
                Thank you for reaching out!
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="font-[Helvetica] text-[16px] md:text-[18px] text-gray-700 text-center lg:text-left leading-relaxed"
              >
                We've received your message and our team will respond shortly.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                  setPrivacyAccepted(false);
                  setMarketingAccepted(false);
                }}
                className="mt-8 px-6 py-3 bg-[#9562EB] text-white rounded-[6px] text-[14px] font-medium hover:bg-[#7A4ED9] transition"
              >
                Send Another Message
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          <div className="relative w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px] xl:w-[360px]">
            <Image
              src="/GetT3.png"
              alt="Contact"
              width={360}
              height={420}
              className="object-contain w-full h-auto"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}