
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Layers3 } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Real Estate Platform",
    image: "https://i.ibb.co/0VW7M2g4/Screenshot-2025-07-21-173448.png",
    slug: "real-estate-platform",
    desc: "A platform to buy, sell, and manage properties.",
    category: "Full Stack Development",
    number: "01",
  },
  {
    id: 2,
    name: "Marathon Management System",
    image: "https://i.ibb.co.com/GQK5DBPj/Screenshot-2025-08-09-001551.png",
    slug: "marathon-management-system",
    desc: "Manage marathon events, registrations, and results in one place.",
    category: "Web Application",
    number: "02",
  },
  {
    id: 3,
    name: "Roommate Finding Platform",
    image: "https://i.ibb.co/HDCphMqd/Screenshot-2025-06-25-161456.png",
    slug: "roommate-finder-client",
    desc: "Helps users find compatible roommates with filters and preferences.",
    category: "Full Stack Development",
    number: "03",
  },
  {
    id: 4,
    name: "Subscription Box Project",
    image: "https://i.ibb.co.com/23XRd7jK/Screenshot-2025-08-09-000400.png",
    slug: "Subscription-box-project",
    desc: "A subscription box service designed to simplify recurring product deliveries.",
    category: "Web Development",
    number: "04",
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollStep = 400;

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;

      const scrollProgress = Math.max(0, window.scrollY - sectionTop);

      const index = Math.min(
        projects.length - 1,
        Math.floor(scrollProgress / scrollStep)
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
      id="projects"
      ref={sectionRef}
      className="mt-110 md:mt-40 lg:mt-10 relative bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] px-6 md:px-12 lg:px-24"
      style={{
        height: `calc(100vh + ${projects.length * scrollStep}px)`,
      }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="max-w-7xl w-full mx-auto">

          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4">
                Things I've been building
              </p>

              <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                My Projects
                <span className="text-[var(--color-accent)]">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)]">
              A collection of projects where I turn ideas into functional,
              meaningful digital experiences through code and creativity.
            </p>
          </div>

          {/* Project Cards */}
          <div className="relative h-[480px] md:h-[390px] lg:h-[370px]">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`absolute inset-0 group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-all duration-700 ease-in-out ${
                  index % 2 !== 0
                    ? "lg:[&>div:first-child]:order-2"
                    : ""
                }`}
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
                {/* Project Image */}
                <div className="lg:col-span-7 relative">
                  <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--shadow-soft)]">
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-full border border-[var(--color-border)]">
                      <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />

                      <span className="text-xs font-medium text-[var(--color-text-primary)]">
                        PROJECT / {project.number}
                      </span>
                    </div>

                    <img
                      src={project.image}
                      alt={`${project.name} preview`}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-[var(--color-accent)]/0 group-hover:bg-[var(--color-accent)]/5 transition-colors duration-500 pointer-events-none" />
                  </div>

                  {/* Decorative Number */}
                  <span className="hidden lg:block absolute -bottom-10 -left-15 text-8xl font-bold text-[var(--color-bg-muted)] -z-10">
                    {project.number}
                  </span>
                </div>

                {/* Project Information */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-sm font-semibold text-[var(--color-accent)] tracking-widest">
                      {project.number}
                    </span>

                    <span className="h-px w-10 bg-[var(--color-accent-border)]" />

                    <span className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    {project.name}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)] max-w-md">
                    {project.desc}
                  </p>

                  <div className="mt-8">
                    <Link
                      to={`/projects/${project.slug}`}
                      tabIndex={activeIndex === index ? 0 : -1}
                      className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[var(--color-text-primary)] text-white text-sm font-medium hover:bg-[var(--color-accent)] transition-all duration-300 group/link"
                    >
                      Explore project

                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Project Progress */}
          <div className="mt-10 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[var(--color-accent)] tabular-nums">
                {projects[activeIndex].number}
              </span>

              <div className="flex items-center gap-1.5">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      activeIndex === index
                        ? "w-10 bg-[var(--color-accent)]"
                        : "w-5 bg-[var(--color-border)]"
                    }`}
                  />
                ))}
              </div>

              <span className="text-sm text-[var(--color-text-muted)] tabular-nums">
                / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <p className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
              <Layers3 size={16} className="text-[var(--color-accent)]" />
              Scroll to explore
            </p>
          </div>

          {/* Bottom Note */}
          <div className="mt-24 pt-4 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
              Built with curiosity and code
            </p>

            <p className="text-sm text-[var(--color-text-secondary)]">
              {projects.length} Featured Projects
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
