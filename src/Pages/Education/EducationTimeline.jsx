import React from "react";
import {
  GraduationCap,
  School,
  BookOpen,
  MapPin,
  Award,
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  CalendarDays,
  Baby,
  NotebookPen,
} from "lucide-react";
import { Link } from "react-router";

const education = [
  {
    id: 1,
    period: "2008 – 2013",
    year: "2013",
    level: "Primary Education",
    title: "Primary Education Completion",
    institution: "67 No. Bhandaria Model Primary School",
    location: "Bangladesh",
    result: "GPA 5.00",
    description: "Completed my primary education with an good academic result.",
    icon: Baby,
    status: "completed",
    category: "PEC",
  },
  {
    id: 2,
    period: "2014 – 2016",
    year: "2016",
    level: "Junior School",
    title: "Junior School Certificate",
    institution: "Vihari Pilot High School",
    location: "Bangladesh",
    result: "GPA 5.00",
    description: "Completed my junior secondary education with a perfect GPA.",
    icon: NotebookPen,
    status: "completed",
    category: "JSC",
  },
  {
    id: 3,
    period: "2017 – 2018",
    year: "2019",
    level: "Secondary Education",
    title: "Secondary School Certificate",
    institution: "Vihari Pilot High School",
    location: "Bangladesh",
    result: "GPA 5.00",
    description:
      "Completed my secondary education with an excellent academic result. This stage helped build my academic foundation and curiosity for learning.",
    icon: School,
    status: "completed",
    category: "SSC",
  },
  {
    id: 4,
    period: "2019 – 2021",
    year: "2021",
    level: "Higher Secondary Education",
    title: "Higher Secondary Certificate",
    institution: "Aman-ullah College",
    location: "Bangladesh",
    result: "GPA 5.00",
    description:
      "Completed my higher secondary education with a perfect GPA, strengthening my analytical thinking and preparing for university-level studies.",
    icon: BookOpen,
    status: "completed",
    category: "HSC",
  },
  {
    id: 5,
    period: "2023 – Present",
    year: "2023",
    level: "Undergraduate Education",
    title: "Bachelor of Science in Computer Science & Engineering",
    institution: "World University of Bangladesh",
    location: "Dhaka, Bangladesh",
    result: "Currently Studying",
    description:
      "Pursuing my BSc in Computer Science and Engineering, developing a strong foundation in programming, algorithms, software development, and computer science.",
    icon: GraduationCap,
    status: "current",
    category: "BSc",
    details: [
      "Department of Computer Science and Engineering",
      "Estimated Passing Year: 2027",
      "Current CGPA: 3.22",
      "Batch Ranking: 4th Position",
    ],
    focus: {
      title: "Academic Focus",
      course: "Integrating AI & ML into Software Engineering",
      description:
        "Exploring how Artificial Intelligence and Machine Learning can be integrated into software engineering to build intelligent applications, automate development processes, and solve real-world problems.",
    },
  },
];

const EducationTimeline = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-bg-primary)] px-5 py-20 text-[var(--color-text-primary)] sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          to="/"
          className="group mb-12 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft
            size={17}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Portfolio
        </Link>

        {/* Page Header */}
        <header className="mb-20 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            <GraduationCap size={15} />
            My Academic Journey
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Education
            <span className="text-[var(--color-accent)]"> Timeline.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
            Every milestone has shaped the person I am today. Here is a journey
            through my academic background, from my school days to my ongoing
            journey in Computer Science and Engineering.
          </p>

          {/* Quick Stats */}
          <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
              <p className="text-2xl font-bold text-[var(--color-accent)]">5</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] sm:text-xs">
                Education Levels
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
              <p className="text-2xl font-bold text-[var(--color-accent)]">
                5.00
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] sm:text-xs">
                SSC & HSC GPA
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
              <p className="text-2xl font-bold text-[var(--color-accent)]">
                2023
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] sm:text-xs">
                University Started
              </p>
            </div>
          </div>
        </header>

        {/* Timeline */}
        <section className="relative">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
              The milestones
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              My Learning Journey
            </h2>
          </div>

          <ul className="timeline timeline-snap-icon timeline-vertical max-md:timeline-compact">
            {education.map((item, index) => {
              const Icon = item.icon;
              const isCurrent = item.status === "current";

              return (
                <li key={item.id}>
                  {index !== 0 && (
                    <hr className="bg-[var(--color-accent)]/40" />
                  )}

                  {/* Timeline Marker */}
                  <div
                    className={`timeline-middle z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--color-bg-primary)] shadow-md ${
                      isCurrent
                        ? "bg-[var(--color-accent)] text-white"
                        : "bg-[var(--color-accent-light)] text-[var(--color-accent)]"
                    }`}
                  >
                    <Icon size={21} />
                  </div>

                  {/* Timeline Card */}
                  <div
                    className={`${
                      index % 2 === 0
                        ? "timeline-start md:text-end"
                        : "timeline-end"
                    } mb-12 w-full max-md:mb-10`}
                  >
                    <article
                      className={`group relative rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                        isCurrent
                          ? "border-[var(--color-accent)]/50 bg-[var(--color-accent-light)]/50 shadow-lg shadow-teal-900/5"
                          : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)]/50"
                      }`}
                    >
                      {/* Card Header */}
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full bg-[var(--color-accent)]/10 px-3 py-1.5 font-mono text-xs font-bold text-[var(--color-accent)]">
                          {item.period}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                            isCurrent
                              ? "bg-[var(--color-accent)] text-white"
                              : "bg-neutral-200 text-neutral-600"
                          }`}
                        >
                          {isCurrent ? "Currently Studying" : "Completed"}
                        </span>
                      </div>

                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                        {item.level}
                      </p>

                      <h3 className="text-xl font-bold leading-snug sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-base font-semibold text-[var(--color-text-secondary)]">
                        {item.institution}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-text-muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} />
                          {item.location}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={14} />
                          {item.year}
                        </span>
                      </div>

                      <div className="my-5 h-px bg-[var(--color-border)]" />

                      <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
                        {item.description}
                      </p>

                      {/* Result */}
                      <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] px-4 py-3">
                        <Award
                          size={18}
                          className="text-[var(--color-accent)]"
                        />
                        <span className="text-sm font-bold">{item.result}</span>
                      </div>

                      {/* University Details */}
                      {item.details && (
                        <div className="mt-6 space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] p-4">
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                            Academic Information
                          </p>

                          {item.details.map((detail) => (
                            <p
                              key={detail}
                              className="text-xs leading-relaxed text-[var(--color-text-secondary)]"
                            >
                              {detail}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Academic Focus */}
                      {item.focus && (
                        <div className="mt-5 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-bg-primary)] p-4">
                          <div className="mb-3 flex items-center gap-2">
                            <BrainCircuit
                              size={19}
                              className="text-[var(--color-accent)]"
                            />
                            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                              {item.focus.title}
                            </p>
                          </div>

                          <h4 className="text-sm font-bold">
                            {item.focus.course}
                          </h4>

                          <p className="mt-2 text-xs leading-6 text-[var(--color-text-secondary)]">
                            {item.focus.description}
                          </p>
                        </div>
                      )}
                    </article>
                  </div>

                  {index !== education.length - 1 && (
                    <hr className="bg-[var(--color-accent)]/40" />
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Closing Section */}
        <section className="mt-16 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-6 py-12 text-center sm:px-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
            <BrainCircuit size={28} />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            The journey continues
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Always learning. Always growing.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
            Education is not just about earning degrees. It is about developing
            curiosity, building knowledge, and becoming better every day.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-hover)]"
          >
            Back to Portfolio
            <ArrowUpRight size={17} />
          </Link>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-[var(--color-border)] pt-6 text-center">
          <p className="text-xs text-[var(--color-text-muted)]">
            Designed & built with curiosity by Munim.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default EducationTimeline;
