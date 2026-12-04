"use client";

import { useState, useRef, type FormEvent, type ChangeEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Paperclip, X, CheckCircle } from "lucide-react";

const MAX_EDUCATION_ENTRIES = 5;
const MAX_FIELD_LENGTH = 200;
const MAX_URL_LENGTH = 500;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

type EducationItem = {
  school: string;
  degree: string;
  discipline: string;
  startDate: string;
  endDate: string;
};

const EMPTY_EDUCATION: EducationItem = {
  school: "",
  degree: "",
  discipline: "",
  startDate: "",
  endDate: "",
};

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Germany",
  "Canada",
  "Australia",
  "Singapore",
  "Switzerland",
  "Netherlands",
  "Other",
];

function RequiredStar() {
  return <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>;
}

function isValidUrl(value: string): boolean {
  if (!value) return true; // optional fields
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function truncate(value: string, max: number): string {
  return value.slice(0, max);
}

function ApplyForm() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("job") || "";

  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [portfolio, setPortfolio] = useState<File | null>(null);
  const [educations, setEducations] = useState<EducationItem[]>([{ ...EMPTY_EDUCATION }]);
  const [linkedin, setLinkedin] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const submitRef = useRef(false); // double-submit guard

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};

    if (!name.trim()) errs.name = "Name is required";
    if (!lastName.trim()) errs.lastName = "Last name is required";

    if (!email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address";
    }

    if (!country) errs.country = "Please select a country";

    if (!phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^[+\d][\d\s\-()]{6,}$/.test(phone.trim())) {
      errs.phone = "Please enter a valid phone number";
    }

    if (!resume) errs.resume = "Resume is required to submit your application";

    if (linkedin && !isValidUrl(linkedin)) {
      errs.linkedin = "Please enter a valid URL (https://...)";
    }
    if (website && !isValidUrl(website)) {
      errs.website = "Please enter a valid URL (https://...)";
    }

    return errs;
  }

  function handleResumeChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_RESUME_TYPES.includes(file.type)) {
      setErrors((prev) => ({ ...prev, resume: "Only PDF, DOC, or DOCX files are accepted" }));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, resume: "File size must be under 5 MB" }));
      return;
    }

    setResume(file);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
    e.target.value = "";
  }

  function handlePortfolioChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      return;
    }
    setPortfolio(file);
    e.target.value = "";
  }

  function updateEducation(index: number, field: keyof EducationItem, value: string) {
    setEducations((prev) =>
      prev.map((edu, i) => (i === index ? { ...edu, [field]: truncate(value, MAX_FIELD_LENGTH) } : edu))
    );
  }

  function addEducation() {
    if (educations.length >= MAX_EDUCATION_ENTRIES) return;
    setEducations((prev) => [...prev, { ...EMPTY_EDUCATION }]);
  }

  function removeEducation(index: number) {
    if (educations.length <= 1) return;
    setEducations((prev) => prev.filter((_, i) => i !== index));
  }

  async function uploadFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", "resumes");

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "File upload failed");
    }
    const data = await res.json();
    return data.url || data.path || "";
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (submitRef.current) return;
    setSubmitted(true);
    setServerError("");

    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      const firstErrorKey = Object.keys(errs)[0];
      const el = document.querySelector(`[data-field="${firstErrorKey}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    submitRef.current = true;
    setSubmitting(true);

    try {
      let resumeUrl = "";
      if (resume) {
        resumeUrl = await uploadFile(resume);
      }

      let portfolioUrl = "";
      if (portfolio) {
        try {
          portfolioUrl = await uploadFile(portfolio);
        } catch {}
      }

      const edu = educations[0] || EMPTY_EDUCATION;

      const payload = {
        job_id: jobId,
        first_name: name.trim().slice(0, MAX_FIELD_LENGTH),
        last_name: lastName.trim().slice(0, MAX_FIELD_LENGTH),
        email: email.trim().toLowerCase().slice(0, MAX_FIELD_LENGTH),
        phone: phone.trim().slice(0, 20),
        country,
        resume_url: resumeUrl,
        portfolio_url: portfolioUrl || undefined,
        school: edu.school.trim() || undefined,
        degree: edu.degree.trim() || undefined,
        discipline: edu.discipline.trim() || undefined,
        start_date: edu.startDate || undefined,
        end_date: edu.endDate || undefined,
        linkedin_url: linkedin.trim().slice(0, MAX_URL_LENGTH) || undefined,
        website_url: website.trim().slice(0, MAX_URL_LENGTH) || undefined,
      };

      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSuccess(true);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
      submitRef.current = false;
    }
  }

  function fieldError(field: string) {
    if (!submitted || !errors[field]) return null;
    return <p className="text-red-500 text-[13px] mt-1">{errors[field]}</p>;
  }

  const inputBase =
    "w-full h-[42px] border rounded-[6px] px-3 text-[14px] outline-none transition-colors focus:border-[#9562EB] focus:ring-1 focus:ring-[#9562EB]/20";

  function inputClass(field: string) {
    return `${inputBase} ${submitted && errors[field] ? "border-red-400" : "border-gray-300"}`;
  }

  if (success) {
    return (
      <section className="w-full bg-white px-4 sm:px-8 lg:px-[80px] py-20 flex justify-center">
        <div className="w-full max-w-[600px] text-center">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-[24px] font-semibold mb-2">Application Submitted!</h2>
          <p className="text-gray-600 text-[16px] leading-relaxed">
            Thank you for applying. We&apos;ve received your application and will
            review it shortly. You&apos;ll receive a confirmation email at{" "}
            <strong>{email}</strong>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white px-4 sm:px-8 lg:px-[80px] py-10 flex justify-center">
      <div className="w-full max-w-[955px] font-[Helvetica] text-black">
        <form onSubmit={handleSubmit} noValidate>

          <div className="mb-8">
            <h2 className="text-[22px] sm:text-[24px] font-semibold">
              Apply for this job
            </h2>
            <p className="text-[14px] text-gray-500 mt-1">
              Fields marked with <span className="text-red-500">*</span> are required
            </p>
          </div>


          {serverError && (
            <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-[6px] text-red-700 text-[14px]">
              {serverError}
            </div>
          )}


          <div className="w-full max-w-[620px] space-y-5">
            <div data-field="name">
              <label className="block text-[15px] font-medium mb-1">
                Name <RequiredStar />
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(truncate(e.target.value, MAX_FIELD_LENGTH))}
                className={inputClass("name")}
                placeholder="Enter your first name"
                maxLength={MAX_FIELD_LENGTH}
                autoComplete="given-name"
              />
              {fieldError("name")}
            </div>

            <div data-field="lastName">
              <label className="block text-[15px] font-medium mb-1">
                Last Name <RequiredStar />
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(truncate(e.target.value, MAX_FIELD_LENGTH))}
                className={inputClass("lastName")}
                placeholder="Enter your last name"
                maxLength={MAX_FIELD_LENGTH}
                autoComplete="family-name"
              />
              {fieldError("lastName")}
            </div>

            <div data-field="email">
              <label className="block text-[15px] font-medium mb-1">
                Email <RequiredStar />
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(truncate(e.target.value, MAX_FIELD_LENGTH))}
                className={inputClass("email")}
                placeholder="you@example.com"
                maxLength={MAX_FIELD_LENGTH}
                autoComplete="email"
              />
              {fieldError("email")}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full sm:w-[40%]" data-field="country">
                <label className="block text-[15px] font-medium mb-1">
                  Country <RequiredStar />
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={inputClass("country")}
                  autoComplete="country-name"
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {fieldError("country")}
              </div>

              <div className="w-full sm:w-[60%]" data-field="phone">
                <label className="block text-[15px] font-medium mb-1">
                  Phone <RequiredStar />
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(truncate(e.target.value, 20))}
                  className={inputClass("phone")}
                  placeholder="+91 98765 43210"
                  maxLength={20}
                  autoComplete="tel"
                />
                {fieldError("phone")}
              </div>
            </div>


            <div className="space-y-3" data-field="resume">
              <label className="block text-[15px] font-medium mb-1">
                Resume / CV <RequiredStar />
              </label>

              {resume ? (
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-[6px] max-w-[400px]">
                  <Paperclip size={16} className="text-[#9562EB] flex-shrink-0" />
                  <span className="text-[14px] truncate flex-1">{resume.name}</span>
                  <span className="text-[12px] text-gray-400 flex-shrink-0">
                    {(resume.size / 1024).toFixed(0)} KB
                  </span>
                  <button
                    type="button"
                    onClick={() => setResume(null)}
                    className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                    aria-label="Remove resume"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label
                  className={`
                    w-[280px] h-[42px]
                    border rounded-[6px]
                    flex items-center justify-center gap-2
                    text-[14px] cursor-pointer transition
                    ${submitted && errors.resume
                      ? "border-red-400 text-red-500"
                      : "border-[#9562EB] text-[#9562EB] hover:bg-[#9562EB] hover:text-white"
                    }
                  `}
                >
                  <Paperclip size={16} />
                  Attach Resume
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeChange}
                  />
                </label>
              )}
              {fieldError("resume")}

              <div>
                {portfolio ? (
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-[6px] max-w-[400px]">
                    <Paperclip size={16} className="text-[#9562EB] flex-shrink-0" />
                    <span className="text-[14px] truncate flex-1">{portfolio.name}</span>
                    <span className="text-[12px] text-gray-400 flex-shrink-0">
                      {(portfolio.size / 1024).toFixed(0)} KB
                    </span>
                    <button
                      type="button"
                      onClick={() => setPortfolio(null)}
                      className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                      aria-label="Remove portfolio"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label
                    className="
                      w-[280px] h-[42px]
                      border border-[#9562EB]
                      rounded-[6px]
                      flex items-center justify-center gap-2
                      text-[14px] text-[#9562EB]
                      cursor-pointer
                      hover:bg-[#9562EB] hover:text-white
                      transition
                    "
                  >
                    <Paperclip size={16} />
                    Attach Portfolio
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx,.zip"
                      onChange={handlePortfolioChange}
                    />
                  </label>
                )}
              </div>

              <p className="text-[12px] text-gray-400">
                Accepted formats: PDF, DOC, DOCX — Max 5 MB
              </p>
            </div>
          </div>


          <div className="w-full h-px bg-gray-200 my-10" />


          <div className="w-full max-w-[620px]">
            <h2 className="text-[20px] font-semibold mb-6">Education</h2>

            <div className="space-y-8">
              {educations.map((edu, index) => (
                <div key={index} className="space-y-4">
                  {educations.length > 1 && (
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] text-gray-400 font-medium">
                        Education {index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-[13px] text-red-400 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <div>
                    <label className="block text-[15px] font-medium mb-1">School</label>
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => updateEducation(index, "school", e.target.value)}
                      className={`${inputBase} border-gray-300`}
                      placeholder="University or institution name"
                      maxLength={MAX_FIELD_LENGTH}
                    />
                  </div>

                  <div>
                    <label className="block text-[15px] font-medium mb-1">Degree</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(index, "degree", e.target.value)}
                      className={`${inputBase} border-gray-300`}
                      placeholder="e.g. Bachelor's, Master's"
                      maxLength={MAX_FIELD_LENGTH}
                    />
                  </div>

                  <div>
                    <label className="block text-[15px] font-medium mb-1">Discipline</label>
                    <input
                      type="text"
                      value={edu.discipline}
                      onChange={(e) => updateEducation(index, "discipline", e.target.value)}
                      className={`${inputBase} border-gray-300`}
                      placeholder="e.g. Computer Science"
                      maxLength={MAX_FIELD_LENGTH}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[15px] font-medium mb-1">Start Date</label>
                      <input
                        type="month"
                        value={edu.startDate}
                        onChange={(e) => updateEducation(index, "startDate", e.target.value)}
                        className={`${inputBase} border-gray-300`}
                      />
                    </div>
                    <div>
                      <label className="block text-[15px] font-medium mb-1">End Date</label>
                      <input
                        type="month"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(index, "endDate", e.target.value)}
                        className={`${inputBase} border-gray-300`}
                      />
                    </div>
                  </div>
                </div>
              ))}

              {educations.length < MAX_EDUCATION_ENTRIES && (
                <button
                  type="button"
                  onClick={addEducation}
                  className="text-[15px] text-[#9562EB] hover:underline"
                >
                  + Add Another
                </button>
              )}
            </div>
          </div>


          <div className="w-full h-px bg-gray-200 my-10" />


          <div className="w-full max-w-[620px] space-y-5">
            <div data-field="linkedin">
              <label className="block text-[15px] font-medium mb-1">LinkedIn Profile</label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(truncate(e.target.value, MAX_URL_LENGTH))}
                className={inputClass("linkedin")}
                placeholder="https://linkedin.com/in/your-profile"
                maxLength={MAX_URL_LENGTH}
              />
              {fieldError("linkedin")}
            </div>

            <div data-field="website">
              <label className="block text-[15px] font-medium mb-1">Website</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(truncate(e.target.value, MAX_URL_LENGTH))}
                className={inputClass("website")}
                placeholder="https://your-website.com"
                maxLength={MAX_URL_LENGTH}
              />
              {fieldError("website")}
            </div>
          </div>


          <div className="w-full flex justify-center sm:justify-end mt-10">
            <button
              type="submit"
              disabled={submitting}
              className="
                w-full sm:w-[320px]
                h-[46px]
                rounded-[6px]
                bg-[#9562EB]
                text-white
                text-[16px]
                font-medium
                shadow-sm
                hover:bg-[#8450d8]
                disabled:opacity-60 disabled:cursor-not-allowed
                transition
              "
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function ApplyJobPage() {
  return (
    <Suspense
      fallback={
        <section className="w-full bg-white px-4 sm:px-8 lg:px-[80px] py-10 flex justify-center">
          <div className="w-full max-w-[955px] text-center text-gray-400 text-[14px] py-10">
            Loading form...
          </div>
        </section>
      }
    >
      <ApplyForm />
    </Suspense>
  );
}
