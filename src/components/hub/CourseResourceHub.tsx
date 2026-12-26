"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  FileText,
  Lock,
  Presentation,
} from "lucide-react";
import { COURSE_META } from "@/data/slides";
import {
  COURSE_SESSIONS,
  type CourseSession,
  type ResourceKind,
} from "@/data/resourcePack";
import { lockBatchAccess } from "@/components/auth/BatchAccessGate";

type FilterMode = "all" | "live" | "upcoming";

function getResourceIcon(kind: ResourceKind) {
  switch (kind) {
    case "slides":
      return Presentation;
    case "code":
      return Code2;
    case "wiring":
      return Cpu;
    case "worksheet":
      return FileText;
    case "guide":
    default:
      return BookOpen;
  }
}

export function CourseResourceHub() {
  const router = useRouter();
  const [filter, setFilter] = useState<FilterMode>("all");
  const [selectedId, setSelectedId] = useState<string>(
    COURSE_SESSIONS[0]?.id ?? "orientation"
  );

  // Backwards compatibility: redirect /#slide-N links seamlessly to /orientation#slide-N
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (/^#slide-\d+$/i.test(window.location.hash)) {
      router.replace(`/orientation${window.location.hash}`);
    }
  }, [router]);

  const filteredSessions = useMemo(() => {
    if (filter === "all") return COURSE_SESSIONS;
    return COURSE_SESSIONS.filter((s) => s.status === filter);
  }, [filter]);

  const selectedSession: CourseSession =
    filteredSessions.find((s) => s.id === selectedId) ??
    filteredSessions[0] ??
    COURSE_SESSIONS[0];

  return (
    <div className="min-h-dvh bg-[#f7f8fc] text-[#252448]">
      {/* Clean Solid Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#252448]/10 bg-white">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/creative-juniors-logo.png"
              alt="Creative Juniors"
              width={147}
              height={62}
              priority
              className="h-7 w-auto object-contain"
            />
            <span
              className="hidden h-5 w-[1px] bg-[#252448]/12 sm:inline-block"
              aria-hidden="true"
            />
            <div className="hidden sm:block">
              <p className="font-display text-sm font-extrabold leading-none text-[#252448]">
                {COURSE_META.courseName}
              </p>
              <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#646582]">
                Batch JR ROBO 2603
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/orientation"
              className="cj-btn-primary min-h-9 px-4 py-1.5 font-display text-xs sm:text-sm"
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Orientation Slides</span>
            </Link>
            <button
              type="button"
              onClick={lockBatchAccess}
              title="Lock Batch Portal"
              aria-label="Lock Batch Portal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#252448]/12 bg-white text-[#646582] transition-colors hover:border-[#ff667e]/40 hover:bg-[#fff0f3] hover:text-[#e84b66] cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1160px] px-4 py-7 sm:px-6 sm:py-9">
        {/* Simple Clean Page Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#6654ec]">
              Course Resource Pack
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#252448] sm:text-4xl">
              Class Schedule &amp; Slides
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#646582]">
              Select a date from the menu to open slides, guides, and class
              resources.
            </p>
          </div>

          <p className="font-mono text-xs font-bold text-[#646582]">
            Ages {COURSE_META.ageGroup} · {COURSE_META.duration} ·{" "}
            {COURSE_META.totalClasses} Classes
          </p>
        </div>

        {/* Clean 2-Column Date Menu + Session Resource Panel */}
        <div className="grid items-start gap-6 lg:grid-cols-[340px_1fr]">
          {/* LEFT: SIMPLE DATED MENU */}
          <aside
            aria-label="Class dates menu"
            className="rounded-2xl border border-[#252448]/10 bg-white p-4 shadow-[0_2px_10px_rgba(37,36,72,0.04)]"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#252448]">
                <Calendar
                  className="h-4 w-4 text-[#6654ec]"
                  aria-hidden="true"
                />
                Sessions by Date
              </span>

              <div className="inline-flex rounded-lg bg-[#f3f4f9] p-0.5">
                {(
                  [
                    { key: "all", label: "All" },
                    { key: "live", label: "Live" },
                    { key: "upcoming", label: "Soon" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`rounded-md px-2 py-1 font-mono text-[10px] font-extrabold uppercase cursor-pointer transition-colors ${
                      filter === tab.key
                        ? "bg-white text-[#252448] shadow-xs"
                        : "text-[#646582] hover:text-[#252448]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <nav className="flex flex-col gap-1.5" aria-label="Dated sessions">
              {filteredSessions.map((session) => {
                const isSelected = session.id === selectedSession.id;
                const isLive = session.status === "live";

                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => setSelectedId(session.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left cursor-pointer transition-colors ${
                      isSelected
                        ? "border-[#6654ec] bg-[#f4f2ff]"
                        : "border-transparent bg-white hover:bg-[#f7f8fc]"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-14 shrink-0 flex-col items-center justify-center rounded-lg font-mono text-[11px] font-extrabold ${
                        isSelected
                          ? "bg-[#6654ec] text-white"
                          : "bg-[#f3f4f9] text-[#252448]"
                      }`}
                    >
                      <span>{session.dateShort}</span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[#646582]">
                          {session.dateLabel}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase ${
                            isLive
                              ? "bg-[#ecfbf5] text-[#147a57]"
                              : "bg-[#f3f4f9] text-[#646582]"
                          }`}
                        >
                          {isLive ? "Live" : "Soon"}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate font-display text-sm font-extrabold text-[#252448]">
                        {session.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* RIGHT: CRISP SESSION RESOURCE CARD */}
          <section
            aria-label={`Resources for ${selectedSession.title}`}
            className="rounded-2xl border border-[#252448]/10 bg-white p-5 shadow-[0_2px_10px_rgba(37,36,72,0.04)] sm:p-7"
          >
            {/* Session Header + Action */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#252448]/10 pb-5 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#f1efff] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase text-[#5242d3]">
                    {selectedSession.sessionCode}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#646582]">
                    {selectedSession.dateLabel}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#252448] sm:text-3xl">
                  {selectedSession.title}
                </h2>
                <p className="mt-1.5 max-w-xl text-sm font-semibold leading-relaxed text-[#646582]">
                  {selectedSession.subtitle}
                </p>
              </div>

              {selectedSession.slideHref &&
              selectedSession.status === "live" ? (
                <Link
                  href={selectedSession.slideHref}
                  className="cj-btn-primary shrink-0 min-h-11 px-5 py-2.5 font-display text-sm"
                >
                  <Presentation className="h-4 w-4" aria-hidden="true" />
                  <span>Open {selectedSession.slideCount} Slides</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f3f4f9] px-3.5 py-2 font-mono text-xs font-bold text-[#646582]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Coming Soon
                </span>
              )}
            </div>

            {/* Included Resources List */}
            <div className="mt-5">
              <h3 className="mb-3 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#646582]">
                Resources ({selectedSession.resources.length})
              </h3>
              <div className="divide-y divide-[#252448]/8 rounded-xl border border-[#252448]/10">
                {selectedSession.resources.map((res) => {
                  const ResIcon = getResourceIcon(res.kind);
                  const isResLive = res.status === "live" && res.href;
                  const row = (
                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isResLive
                              ? "bg-[#f1efff] text-[#6654ec]"
                              : "bg-[#f3f4f9] text-[#646582]"
                          }`}
                        >
                          <ResIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-extrabold text-[#252448]">
                            {res.label}
                          </p>
                          <p className="truncate text-xs font-semibold text-[#646582]">
                            {res.description}
                          </p>
                        </div>
                      </div>

                      {isResLive ? (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-extrabold text-[#6654ec]">
                          Open
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-full bg-[#f3f4f9] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#646582]">
                          Soon
                        </span>
                      )}
                    </div>
                  );

                  if (isResLive && res.href) {
                    return (
                      <Link
                        key={res.id}
                        href={res.href}
                        className="block transition-colors hover:bg-[#f7f8fc]"
                      >
                        {row}
                      </Link>
                    );
                  }

                  return (
                    <div key={res.id} className="opacity-70">
                      {row}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Topics Covered */}
            <div className="mt-6">
              <h3 className="mb-2.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#646582]">
                Topics Covered
              </h3>
              <ul className="grid gap-2 sm:grid-cols-2" role="list">
                {selectedSession.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-xs font-bold leading-relaxed text-[#2c2c50] sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#147a57]"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
