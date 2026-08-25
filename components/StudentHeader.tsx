"use client";

import { useEffect, useState } from "react";
import { studentData } from "@/lib/data";
import { getDaysUntilExam } from "@/lib/utils";

export const StudentHeader = () => {
  const { student } = studentData;

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const daysUntilExam = getDaysUntilExam(student.examDate);

  const examMessage =
    daysUntilExam < 0
      ? "Exam completed"
      : daysUntilExam === 0
        ? "Exam today"
        : daysUntilExam === 1
          ? "Exam tomorrow"
          : `${daysUntilExam} days until exam`;

  return (
    <>
      {/* =====================================================
          MAIN HEADER
      ===================================================== */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Subject */}
            <div className="flex min-w-0 items-center gap-3">
              {/* Subject icon */}
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-emerald-50
                  ring-1 ring-emerald-100
                "
              >
                <span className="text-sm font-bold text-emerald-600">
                  {student.subject.charAt(0)}
                </span>
              </div>

              {/* Subject information */}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="
                      truncate
                      text-base font-semibold
                      tracking-tight
                      text-gray-900
                      sm:text-lg
                    "
                  >
                    {student.subject}
                  </h1>

                  <span
                    className="
                      hidden
                      rounded-full
                      bg-gray-100
                      px-2 py-0.5
                      text-[10px]
                      font-medium
                      text-gray-500
                      sm:inline-flex
                    "
                  >
                    {student.examBoard}
                  </span>
                </div>

                <p className="mt-0.5 truncate text-xs text-gray-500 sm:text-sm">
                  {student.examBoard} GCSE {student.subject}
                </p>
              </div>
            </div>

            {/* Right side */}
            <div className="flex shrink-0 items-center gap-3">
              {/* Exam countdown */}
              <div
                className="
                  hidden
                  items-center gap-2
                  rounded-xl
                  bg-emerald-50
                  px-3 py-2
                  sm:flex
                "
              >
                <div
                  className="
                    flex h-7 w-7
                    items-center justify-center
                    rounded-lg
                    bg-white
                    text-emerald-600
                    shadow-sm
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wide text-emerald-600">
                    Exam
                  </p>

                  <p className="text-xs font-semibold text-gray-900">
                    {examMessage}
                  </p>
                </div>
              </div>

              {/* Student */}
              <div
                className="
                  flex items-center gap-2.5
                  border-l border-gray-200
                  pl-3
                  sm:pl-4
                "
              >
                {/* Avatar */}
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-full
                    bg-gray-900
                    text-xs font-semibold
                    text-white
                  "
                >
                  {student.name.charAt(0).toUpperCase()}
                </div>

                {/* Name */}
                <div className="hidden sm:block">
                  <p className="text-xs font-medium text-gray-500">Student</p>

                  <p className="text-sm font-semibold text-gray-900">
                    {student.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile exam information */}
          <div
            className="
              mt-3 flex items-center justify-between
              border-t border-gray-100
              pt-3
              sm:hidden
            "
          >
            <span className="text-xs text-gray-500">Exam</span>

            <span className="text-xs font-semibold text-emerald-600">
              {examMessage}
            </span>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE STICKY CONTEXT BAR
          Appears after scrolling
      ===================================================== */}
      <div
        className={`
          fixed inset-x-0 top-0 z-50
          border-b border-gray-200/80
          bg-white/90
          backdrop-blur-md
          shadow-sm
          transition-all duration-300
          sm:hidden
          ${
            isScrolled
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0"
          }
        `}
      >
        <div
          className="
            mx-auto
            flex h-14
            items-center
            justify-between
            px-4
          "
        >
          {/* Subject */}
          <div className="flex items-center gap-2.5">
            <div
              className="
                flex h-7 w-7
                items-center justify-center
                rounded-lg
                bg-emerald-50
                text-[11px]
                font-bold
                text-emerald-600
                ring-1 ring-emerald-100
              "
            >
              {student.subject.charAt(0)}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">
                {student.subject}
              </p>
            </div>
          </div>

          {/* Countdown */}
          <span
            className="
              rounded-full
              bg-emerald-50
              px-2.5 py-1
              text-[11px]
              font-semibold
              text-emerald-700
            "
          >
            {examMessage}
          </span>
        </div>
      </div>
    </>
  );
};
