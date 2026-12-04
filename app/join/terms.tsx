"use client";

import Link from "next/link";

export default function TermsSection() {
  return (
    <section className="w-full bg-white px-4 sm:px-8 lg:px-[80px] pb-16 flex justify-center">
      <div className="w-full max-w-[955px] font-[Helvetica] text-black">
        <div className="w-full h-px bg-gray-200 mb-8" />

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[14px] mb-5">
          <Link href="/policy" className="text-[#9562EB] hover:underline">
            Privacy Policy
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/policy" className="text-[#9562EB] hover:underline">
            Terms of Use
          </Link>
          <span className="text-gray-300">|</span>
          <a
            href="https://www.bangmetric.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9562EB] hover:underline"
          >
            Bangmetric.com
          </a>
        </div>

        <p className="text-gray-400 text-[13px] leading-[1.7] mb-4">
          © {new Date().getFullYear()} BANGMETRIC. All rights reserved. By
          submitting this application, you agree to our{" "}
          <Link href="/policy" className="underline hover:text-[#9562EB]">
            Privacy Policy
          </Link>{" "}
          and consent to the processing of your personal data for recruitment
          purposes. You may withdraw your consent at any time by contacting us
          at careers@bangmetric.com.
        </p>

        <p className="text-gray-400 text-[13px] leading-[1.7]">
          We collect and process your personal information solely for evaluating
          your candidacy. Your data will not be shared with third parties without
          your explicit consent, except as required by law.
        </p>
      </div>
    </section>
  );
}
