import React from "react";
import vscodelogo from "../../assets/vscode.png";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPostman,
  SiJsonwebtokens,
  SiStripe,
  SiNextdotjs,
  SiDocker,
} from "react-icons/si";

import { ArrowUpRight, Code2, Database, Wrench } from "lucide-react";

const skills = [
  {
    id: "01",
    title: "Frontend",
    description: "Building clean, responsive and interactive interfaces.",
    icon: <Code2 size={22} />,
    className: "lg:col-span-2",
    items: [
      { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
      { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-500" },
      { name: "JavaScript", icon: <FaJs />, color: "text-yellow-500" },
      { name: "React.js", icon: <FaReact />, color: "text-cyan-500" },
      { name: "Tailwind", icon: <SiTailwindcss />, color: "text-teal-500" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "text-neutral-900" },
    ],
  },
  {
    id: "02",
    title: "Backend",
    description: "Developing APIs, managing data and server-side logic.",
    icon: <Database size={22} />,
    className: "",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, color: "text-green-600" },
      { name: "Express.js", icon: <SiExpress />, color: "text-neutral-700" },
      { name: "MongoDB", icon: <SiMongodb />, color: "text-green-600" },
      { name: "Firebase", icon: <SiFirebase />, color: "text-yellow-500" },
      { name: "JWT", icon: <SiJsonwebtokens />, color: "text-red-500" },
      { name: "Stripe", icon: <SiStripe />, color: "text-purple-500" },
    ],
  },
  {
    id: "03",
    title: "Tools & Platforms",
    description: "Tools that support my development workflow.",
    icon: <Wrench size={22} />,
    className: "lg:col-span-3",
    items: [
      { name: "Git", icon: <FaGitAlt />, color: "text-orange-500" },
      { name: "GitHub", icon: <FaGithub />, color: "text-neutral-900" },
      {
        name: "VS Code",
        icon: <img src={vscodelogo} alt="VS Code" />,
        color: "",
      },
      { name: "Figma", icon: <FaFigma />, color: "text-pink-500" },
      { name: "Postman", icon: <SiPostman />, color: "text-orange-500" },
      { name: "Docker", icon: <SiDocker />, color: "text-blue-500" },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] py-24 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4">
              My technical toolkit
            </p>

            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Skills<span className="text-[var(--color-accent)]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)]">
            Technologies and tools I use to build applications, solve problems,
            and bring ideas to life.
          </p>
        </div>

        {/* Bento Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {skills.map((category) => (
            <div
              key={category.id}
              className={`${category.className} group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 md:p-8 transition-all duration-300 hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-soft)]`}
            >
              {/* Decorative background */}
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--color-accent-light)] opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-150" />

              {/* Category Header */}
              <div className="relative flex items-start justify-between gap-4 mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
                      {category.icon}
                    </span>

                    <span className="text-xs font-semibold tracking-widest text-[var(--color-text-muted)]">
                      {category.id} / 03
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {category.description}
                  </p>
                </div>

                <span className="text-sm font-medium text-[var(--color-text-muted)]">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>

              {/* Technology Cards */}
              <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card-3d transition-transform duration-300 hover:-translate-y-2"
                  >
                    <div className="skill-card-3d__inner group/skill relative flex min-h-[108px] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-accent-light)] p-4 transition-all duration-300 hover:border-[var(--color-accent)]">
                      {/* Skill Icon */}
                      <div
                        className={`skill-card-3d__content text-3xl transition-transform duration-300 group-hover/skill:scale-110 ${skill.color}`}
                      >
                        {skill.name === "VS Code" ? (
                          <img
                            src={vscodelogo}
                            alt="VS Code"
                            className="h-8 w-8 object-contain"
                          />
                        ) : (
                          skill.icon
                        )}
                      </div>

                      {/* Skill Name */}
                      <span className="skill-card-3d__content text-xs font-semibold text-[var(--color-text-secondary)] transition-colors group-hover/skill:text-[var(--color-accent)]">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-16 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
            Always learning · Always building
          </p>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors group"
          >
            Explore my projects
            <ArrowUpRight
              size={17}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;
