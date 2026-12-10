import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Clock3,
  ExternalLink,
  GraduationCap,
  MoveUpRight,
} from "lucide-react";

import fullStackImg from "../../assets/Full Stack.jpg";
import reactImg from "../../assets/react_basic certificate.jpg";
import webImg from "../../assets/dreamland it web certificate.jpg";
import codeInPlaceImg from "../../assets/code in place.jpg";
import ph from "../../assets/ph.jpg";
import arduinoImg from "../../assets/arduino certificate.jpg";

const courses = [
  {
    id: 1,
    name: "Code in Place 2025",
    under: "Stanford",
    duration: "1.5 Months",
    desc: "Learned Karel the Robot, Console Programming, Graphics, Lists and Dictionaries, Active Section Participation.",
    image: codeInPlaceImg,
    verifyLink: "https://codeinplace.stanford.edu/cip5/certificate/zxnevn",
    category: "Programming",
    number: "01",
  },
  {
    id: 2,
    name: "Web Design and Development",
    under: "Dreamland IT & Software",
    duration: "4 Months",
    desc: "HTML, CSS, (JS Concepts), WordPress.",
    image: webImg,
    verifyLink:
      "https://www.linkedin.com/posts/m-munim_got-it-after-many-many-months-activity-7300185192772640770-XL6q?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFX7IFwBvB7ITFCWyEp5gPzhCxpTUH81s-8",
    category: "Web Development",
    number: "02",
  },
  {
    id: 3,
    name: "React (Basic) Certificate",
    under: "HackerRank",
    duration: "2 Hours",
    desc: "It covers topics like Basic Routing, Rendering, State Management, Handling Events, ES6, JavaScript and Form Validation.",
    image: reactImg,
    verifyLink: "https://www.hackerrank.com/certificates/b0c9aa275fbe",
    category: "Frontend Development",
    number: "03",
  },
  {
    id: 4,
    name: "Full Stack Development with MERN",
    under: "Grameenphone Academy",
    duration: "8 Hours",
    desc: "Learned HTML, CSS, JS, Tailwind, React, Express, Firebase, Node JS, MongoDB basic.",
    image: fullStackImg,
    verifyLink:
      "https://www.linkedin.com/posts/m-munim_fullstackdeveloper-mern-webdevelopment-activity-7348170399307730945-UXs8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEPgP-oB7SLMOkW3JMzQ4IGwR9MJq5mKFwU",
    category: "Full Stack Development",
    number: "04",
  },
  {
    id: 5,
    name: "Complete Web Development Course",
    under: "Programming Hero",
    duration: "6 Month +",
    desc: "I gained hands-on experience with JavaScript (ES6), HTML 5, CSS 3, Tailwind CSS, React.js, Node.js, Express.js MongoDB, and Next.js.",
    image: ph,
    verifyLink:
      "https://www.linkedin.com/posts/m-munim_webdevelopment-react-javascript-activity-7366417272019615744-6UaC?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEPgP-oB7SLMOkW3JMzQ4IGwR9MJq5mKFwU",
    category: "Full Stack Development",
    number: "05",
  },
  {
    id: 6,
    name: "30 Days Masterclass on Arduino",
    under: "Gobeshona Learning Academy",
    duration: "30 Days",
    desc: "Learned Arduino, C Programming, IoT, EmbeddedSystems",
    image: arduinoImg,
    verifyLink:
      "https://www.linkedin.com/posts/m-munim_arduino-electronics-iot-activity-7346884691221803008-ihmH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEPgP-oB7SLMOkW3JMzQ4IGwR9MJq5mKFwU",
    category: "IoT & Embedded Systems",
    number: "06",
  },
];

export default function CoursesSection() {
  const [activeCourse, setActiveCourse] = useState(0);

  const selected = courses[activeCourse];

  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] py-24 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[var(--color-accent)]" />
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-accent)]">
                The learning archive
              </p>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Courses &
              <br />
              <span className="text-[var(--color-accent)]">Certificates.</span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)]">
              A record of the skills I've explored, concepts I've mastered, and
              knowledge I've gained throughout my development journey.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Award size={22} className="text-[var(--color-accent)]" />
              <span className="text-sm font-medium">
                {String(courses.length).padStart(2, "0")} learning milestones
              </span>
            </div>
          </div>
        </div>

        {/* Main Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Featured Certificate */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Preview Frame */}
              <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 md:p-5 shadow-[var(--shadow-soft)]">
                <div className="flex items-center justify-between px-1 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                    <span className="text-xs font-semibold tracking-[0.15em] uppercase">
                      Certificate preview
                    </span>
                  </div>

                  <span className="text-xs text-[var(--color-text-muted)]">
                    {selected.number} / 06
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-xl bg-white">
                  <img
                    key={selected.id}
                    src={selected.image}
                    alt={`${selected.name} certificate`}
                    className="w-full aspect-[4/3] object-contain transition-all duration-500"
                  />

                  <div className="absolute top-4 right-4">
                    <span className="flex items-center gap-2 rounded-full bg-white/95 backdrop-blur border border-[var(--color-border)] px-3 py-2 text-xs font-medium shadow-sm">
                      <Award size={14} className="text-[var(--color-accent)]" />
                      Achievement
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-5 px-1">
                  <span className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                    {selected.category}
                  </span>

                  <span className="text-xs font-semibold text-[var(--color-accent)]">
                    NO. {selected.number}
                  </span>
                </div>
              </div>

              {/* Decorative Number */}
              <span className="hidden md:block absolute -bottom-12 -left-8 -z-10 text-9xl font-bold text-[var(--color-bg-muted)]">
                {selected.number}
              </span>
            </div>

            {/* Selected Information */}
            <div
              className="mt-10 transition-all duration-500"
              key={selected.id}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[var(--color-accent)]" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
                  Selected milestone
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
                {selected.name}
              </h3>

              <p className="mt-3 text-base font-medium text-[var(--color-accent)]">
                {selected.under}
              </p>

              <p className="mt-5 max-w-2xl text-sm md:text-base leading-8 text-[var(--color-text-secondary)]">
                {selected.desc}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <span className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                  <Clock3 size={17} className="text-[var(--color-accent)]" />
                  {selected.duration}
                </span>

                <a
                  href={selected.verifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--color-text-primary)] text-white px-6 py-3.5 text-sm font-medium hover:bg-[var(--color-accent)] transition-all duration-300"
                >
                  Verify certificate
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Certificate Navigation */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em]">
                All certificates
              </h3>

              <span className="text-xs text-[var(--color-text-muted)]">
                Select to preview
              </span>
            </div>

            <div className="border-t border-[var(--color-border)]">
              {courses.map((course, index) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveCourse(index)}
                  aria-pressed={activeCourse === index}
                  className={`group w-full text-left py-5 border-b border-[var(--color-border)] transition-all duration-300 ${
                    activeCourse === index
                      ? "bg-[var(--color-accent-light)] px-4"
                      : "hover:bg-[var(--color-bg-secondary)] px-2"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-semibold ${
                        activeCourse === index
                          ? "text-[var(--color-accent)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {course.number}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h4
                        className={`text-base font-semibold leading-snug transition-colors ${
                          activeCourse === index
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]"
                        }`}
                      >
                        {course.name}
                      </h4>

                      <p className="mt-1 text-xs text-[var(--color-text-secondary)] truncate">
                        {course.under}
                      </p>

                      <p className="mt-2 text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                        {course.category}
                      </p>
                    </div>

                    <span
                      className={`flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 ${
                        activeCourse === index
                          ? "bg-[var(--color-accent)] text-white"
                          : "bg-[var(--color-bg-muted)] text-[var(--color-text-secondary)] group-hover:bg-[var(--color-accent-light)] group-hover:text-[var(--color-accent)]"
                      }`}
                    >
                      <MoveUpRight size={17} />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
              <GraduationCap size={18} className="text-[var(--color-accent)]" />
              Continuous learning, one milestone at a time.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-7 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            Consistency beats motivation
          </p>

          <a
            href="https://drive.google.com/drive/folders/1xq-PYNrbdIhoWDR639nDkdxrNQb4y8QY?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            All certificates
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
