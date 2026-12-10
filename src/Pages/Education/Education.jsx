import React, { useEffect, useRef, useState } from "react";
import { FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";
import { ArrowUpRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { Link } from "react-router";

const educationData = [
  {
    degree: "Secondary School Certificate (Science)",
    shortDegree: "Secondary School Certificate",
    institution: "Vihari Pilot High School",
    location: "Bhandaria, Pirojpur",
    duration: "2017 – 2019",
    status: "Completed",
    GPA: "5.00",
    current: false,
    number: "01",
  },
  {
    degree: "Higher Secondary Certificate (Science)",
    shortDegree: "Higher Secondary Certificate",
    institution: "Aman-ullah College",
    location: "Bhandaria, Pirojpur",
    duration: "2019 – 2021",
    status: "Completed",
    GPA: "5.00",
    current: false,
    number: "02",
  },
  {
    degree: "Bachelor of Science in Computer Science & Engineering",
    shortDegree: "B.Sc. in CSE",
    institution: "World University of Bangladesh",
    location: "Dhaka, Bangladesh",
    duration: "2023 – Present",
    status: "Currently studying",
    GPA: "",
    current: true,
    number: "03",
  },
];

const Education = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;

      const scrollProgress = Math.max(0, window.scrollY - sectionTop);

      // One card changes after 250px of scrolling
      const step = 400;

      const index = Math.min(
        educationData.length - 1,
        Math.floor(scrollProgress / step),
      );

      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] px-6 md:px-12 lg:px-24"
      style={{
        height: `${(educationData.length * 400 + window.innerHeight) / 16}rem`,
      }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="max-w-7xl w-full mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4">
                My academic journey
              </p>

              <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                Education<span className="text-[var(--color-accent)]">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)]">
              Every milestone represents a step forward in my learning journey,
              building the foundation for my career in technology.
            </p>
          </div>

          {/* Education Cards */}
          <div className="relative h-[480px] md:h-[340px]">
            {educationData.map((edu, index) => (
              <div
                key={edu.institution}
                className="absolute inset-0 transition-all duration-700 ease-in-out"
                style={{
                  zIndex: index + 1,
                  opacity: activeIndex === index ? 1 : 0,
                  transform:
                    activeIndex === index
                      ? "translateY(0)"
                      : activeIndex > index
                        ? "translateY(-60px)"
                        : "translateY(60px)",
                  pointerEvents: activeIndex === index ? "auto" : "none",
                }}
              >
                {/* Main Card */}
                <div
                  className={`relative overflow-hidden rounded-[2rem] border shadow-[var(--shadow-soft)] transition-all duration-500 ${
                    edu.current
                      ? "bg-[var(--color-accent-light)] border-[var(--color-accent-border)]"
                      : "bg-[var(--color-bg-primary)] border-[var(--color-border)]"
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
                    {/* Visual Panel */}
                    <div
                      className={`relative min-h-[230px] md:min-h-[310px] flex flex-col justify-between overflow-hidden p-7 md:p-9 ${
                        edu.current
                          ? "bg-[var(--color-accent)] text-white"
                          : "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]"
                      }`}
                    >
                      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-current opacity-10" />
                      <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full border border-current opacity-10" />

                      <div className="relative flex items-center justify-between">
                        <span className="text-xs tracking-[0.2em] font-semibold opacity-80">
                          EDUCATION / {edu.number}
                        </span>

                        <span className="text-xs font-medium border border-current/20 rounded-full px-3 py-1.5">
                          {edu.duration}
                        </span>
                      </div>

                      <div className="relative flex flex-col items-start gap-5">
                        <div
                          className={`flex items-center justify-center w-20 h-20 rounded-2xl ${
                            edu.current
                              ? "bg-white/15"
                              : "bg-[var(--color-accent-light)] text-[var(--color-accent)]"
                          }`}
                        >
                          <FaGraduationCap className="text-5xl" />
                        </div>

                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] font-medium opacity-70 mb-2">
                            Academic milestone
                          </p>

                          <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                            {edu.shortDegree}
                          </h3>
                        </div>
                      </div>

                      <div className="relative flex items-center justify-between">
                        <span className="text-xs font-medium opacity-75">
                          {edu.status}
                        </span>

                        <span className="text-5xl font-bold opacity-10">
                          {edu.number}
                        </span>
                      </div>
                    </div>

                    {/* Information Panel */}
                    <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                      <div className="flex items-center gap-2 mb-6">
                        {edu.current ? (
                          <>
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                              Currently pursuing
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2
                              size={16}
                              className="text-[var(--color-accent)]"
                            />
                            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                              Successfully completed
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold leading-snug tracking-tight">
                        {edu.degree}
                      </h3>

                      <p className="mt-5 text-lg font-semibold text-[var(--color-accent)]">
                        {edu.institution}
                      </p>

                      <p className="flex items-center gap-2 mt-3 text-sm text-[var(--color-text-secondary)]">
                        <FaMapMarkerAlt className="text-[var(--color-accent)]" />
                        {edu.location}
                      </p>

                      <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center gap-5">
                        <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                          <CalendarDays
                            size={17}
                            className="text-[var(--color-accent)]"
                          />
                          {edu.duration}
                        </div>

                        {edu.GPA && (
                          <div className="flex items-center gap-2 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent-border)] px-4 py-2">
                            <span className="text-xs text-[var(--color-text-secondary)]">
                              GPA
                            </span>

                            <span className="text-lg font-bold text-[var(--color-accent)]">
                              {edu.GPA}
                            </span>

                            <span className="text-xs text-[var(--color-text-muted)]">
                              / 5.00
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-24 pt-4 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
              Learning is a lifelong journey
            </p>

            <Link
              to="/projects/education-timeline"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
            >
              My education timeline
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
