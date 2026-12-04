"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense, useMemo } from "react";
import DOMPurify from "dompurify";

const ALLOWED_TAGS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p", "br", "hr",
  "ul", "ol", "li",
  "strong", "em", "b", "i", "u",
  "a", "span", "div",
  "table", "thead", "tbody", "tr", "th", "td",
  "blockquote", "pre", "code",
];

const ALLOWED_ATTR = ["href", "target", "rel", "class"];

function sanitizeHtml(raw: string): string {
  return DOMPurify.sanitize(raw, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}

function isHeading(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 60) return false;
  if (trimmed.endsWith(".") || trimmed.endsWith(",")) return false;
  if (/^[-•●▪]\s/.test(trimmed)) return false;
  const words = trimmed.split(/\s+/);
  if (words.length > 8) return false;
  const capitalWords = words.filter((w) => /^[A-Z]/.test(w)).length;
  return capitalWords / words.length >= 0.5;
}

function isBulletLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (/^[-•●▪]\s/.test(trimmed)) return true;
  if (trimmed.length < 120 && !trimmed.endsWith(".") && /^[A-Z]/.test(trimmed)) return false;
  return false;
}

function escapeText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDescription(raw: string): string {
  const trimmed = raw.trim();

  if (/<(p|div|ul|ol|h[1-6]|br)\b/i.test(trimmed)) {
    return sanitizeHtml(trimmed);
  }

  const lines = trimmed.split("\n");
  const result: string[] = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      if (inList) {
        result.push("</ul>");
        inList = false;
      }
      continue;
    }

    if (isBulletLine(line)) {
      if (!inList) {
        result.push("<ul>");
        inList = true;
      }
      const text = line.replace(/^[-•●▪]\s*/, "");
      result.push(`<li>${escapeText(text)}</li>`);
      continue;
    }

    if (inList) {
      result.push("</ul>");
      inList = false;
    }

    if (isHeading(line)) {
      const nextLines: string[] = [];
      let j = i + 1;
      while (j < lines.length && lines[j].trim() && !isHeading(lines[j].trim())) {
        nextLines.push(lines[j].trim());
        j++;
      }

      const isSubHeading = nextLines.length === 0 ||
        (nextLines.length > 0 && nextLines.every((l) => l.length < 100));

      if (isSubHeading && i > 0) {
        result.push(`<h3>${escapeText(line)}</h3>`);
      } else {
        result.push(`<h2>${escapeText(line)}</h2>`);
      }
      continue;
    }

    result.push(`<p>${escapeText(line)}</p>`);
  }

  if (inList) {
    result.push("</ul>");
  }

  return result.join("");
}

function JobDescription() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("job");

  const [job, setJob] = useState<{
    title: string;
    description: string;
    location: string;
    mode: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!jobId) {
      setLoading(false);
      return;
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(jobId)) {
      setLoading(false);
      return;
    }

    fetch(`/api/jobs/${encodeURIComponent(jobId)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (data && data.title) {
          setJob(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [jobId]);

  const formattedDescription = useMemo(
    () => (job?.description ? formatDescription(job.description) : ""),
    [job?.description]
  );

  if (loading) {
    return (
      <section className="w-full bg-white py-12">
        <div className="flex justify-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
          <div className="w-full max-w-[900px] text-center text-gray-400 text-[14px]">
            Loading job details...
          </div>
        </div>
      </section>
    );
  }

  if (!job) {
    return (
      <section className="w-full bg-white py-12">
        <div className="flex justify-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
          <div className="w-full max-w-[900px] text-center text-gray-400 text-[14px]">
            Job not found.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white py-12">
      <div className="flex justify-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
        <div className="w-full max-w-[900px] text-black font-[Helvetica]">
          <h1 className="text-[24px] sm:text-[28px] md:text-[32px] leading-tight font-semibold">
            {job.title}
          </h1>

          <p className="text-[15px] sm:text-[16px] md:text-[18px] mt-2 text-gray-600">
            {job.location} {job.mode ? `· ${job.mode}` : ""}
          </p>

          <div
            className="
              mt-8 text-[15px] md:text-[16px] leading-[1.8] max-w-none
              [&>h1]:text-[22px] [&>h1]:font-semibold [&>h1]:mt-8 [&>h1]:mb-3
              [&>h2]:text-[20px] [&>h2]:font-semibold [&>h2]:mt-8 [&>h2]:mb-3
              [&>h3]:text-[18px] [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-2
              [&>p]:mb-4
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4
              [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-4
              [&_li]:mb-1.5 [&_li]:leading-[1.6]
              [&>strong]:font-semibold
              [&_a]:text-[#9562EB] [&_a]:underline
            "
            dangerouslySetInnerHTML={{ __html: formattedDescription }}
          />
        </div>
      </div>
    </section>
  );
}

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <section className="w-full bg-white py-12">
          <div className="flex justify-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
            <div className="w-full max-w-[900px] text-center text-gray-400 text-[14px]">
              Loading...
            </div>
          </div>
        </section>
      }
    >
      <JobDescription />
    </Suspense>
  );
}
