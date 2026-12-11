import React, { useEffect, useState } from "react";

import { FaGolang } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { BsOpenai } from "react-icons/bs";

import {
  FaReact,
  FaNodeJs,
  FaJs,
  FaPython,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaDocker,
  FaJava,
  FaGithub,
  FaLinux,
  FaNpm,
} from "react-icons/fa";

import {
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiCplusplus,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiVite,
  SiPhp,
  SiRedux,
  SiGitlab,
  SiFigma,
  SiKubernetes,
  SiGraphql,
  SiSqlite,
  SiPostman,
  SiRedis,
  SiSupabase,
  SiPrisma,
  SiVercel,
  SiAngular,
  SiFastapi,
  SiDrizzle,
  SiGooglegemini,
  SiC,
  SiSharp,
  SiClaude,
  SiNeon,
  SiReactrouter,
  SiTanstack,
  SiDaisyui,
  SiNetlify,
  SiJsonwebtokens,
} from "react-icons/si";

import { ArrowUpRight, X } from "lucide-react";

const skills = [
  { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
  { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-500" },
  { name: "JavaScript", icon: <FaJs />, color: "text-yellow-500" },
  { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-600" },
  { name: "React", icon: <FaReact />, color: "text-cyan-500" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "text-neutral-900" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "text-teal-500" },
  { name: "Drizzle", icon: <SiDrizzle />, color: "text-orange-600" },
  { name: "Redux", icon: <SiRedux />, color: "text-purple-600" },
  { name: "Node.js", icon: <FaNodeJs />, color: "text-green-600" },
  { name: "Express", icon: <SiExpress />, color: "text-neutral-700" },
  { name: "Golang", icon: <FaGolang />, color: "text-cyan-600" },

  { name: "MongoDB", icon: <SiMongodb />, color: "text-green-600" },
  { name: "MySQL", icon: <SiMysql />, color: "text-blue-600" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-700" },
  { name: "SQLite", icon: <SiSqlite />, color: "text-blue-500" },
  { name: "Firebase", icon: <SiFirebase />, color: "text-yellow-500" },
  { name: "Supabase", icon: <SiSupabase />, color: "text-green-600" },
  { name: "Prisma", icon: <SiPrisma />, color: "text-indigo-700" },
  { name: "Python", icon: <FaPython />, color: "text-yellow-600" },
  { name: "FastAPI", icon: <SiFastapi />, color: "text-teal-600" },
  { name: "React Router", icon: <SiReactrouter />, color: "text-red-500" },
  { name: "TanStack", icon: <SiTanstack />, color: "text-red-500" },

  { name: "C++", icon: <SiCplusplus />, color: "text-blue-600" },
  { name: "Java", icon: <FaJava />, color: "text-orange-600" },
  { name: "Git", icon: <FaGitAlt />, color: "text-orange-500" },
  { name: "GitHub", icon: <FaGithub />, color: "text-neutral-900" },
  { name: "GitLab", icon: <SiGitlab />, color: "text-orange-600" },
  { name: "Docker", icon: <FaDocker />, color: "text-blue-500" },
  { name: "Vite", icon: <SiVite />, color: "text-purple-500" },
  { name: "NPM", icon: <FaNpm />, color: "text-red-600" },
  { name: "Linux", icon: <FaLinux />, color: "text-neutral-800" },
  { name: "DaisyUI", icon: <SiDaisyui />, color: "text-[#D4A017]" },
  { name: "Netlify", icon: <SiNetlify />, color: "text-teal-500" },
  { name: "JWT", icon: <SiJsonwebtokens />, color: "text-purple-500" },

  { name: "Postman", icon: <SiPostman />, color: "text-orange-500" },
  { name: "Figma", icon: <SiFigma />, color: "text-pink-500" },
  { name: "Vercel", icon: <SiVercel />, color: "text-neutral-900" },
  { name: "Claude", icon: <SiClaude />, color: "text-orange-700" },
  { name: "VS Code", icon: <VscVscode />, color: "text-blue-500" },
  { name: "Neon DB", icon: <SiNeon />, color: "text-green-600" },
  { name: "C#", icon: <SiSharp />, color: "text-purple-600" },
  { name: "ChatGPT", icon: <BsOpenai />, color: "text-neutral-900" },
  { name: "C", icon: <SiC />, color: "text-blue-700" },
  { name: "Gemini", icon: <SiGooglegemini />, color: "text-blue-500" },
];

const Skills = () => {
  const [shuffledSkills, setShuffledSkills] = useState(skills);
  const [capsLock, setCapsLock] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);

  // Randomly rearrange all skill keys
  const shuffleSkills = () => {
    setShuffledSkills((currentSkills) => {
      const shuffled = [...currentSkills];

      for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] = [
          shuffled[randomIndex],
          shuffled[i],
        ];
      }

      return shuffled;
    });
  };

  // Navigate to the previous or next section
  const navigateSection = (direction) => {
    const sections = Array.from(document.querySelectorAll("section[id]"));

    const currentIndex = sections.findIndex(
      (section) => section.id === "skills",
    );

    const targetSection = sections[currentIndex + direction];

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const resetKeyboard = () => {
    setShuffledSkills([...skills]);
    setCapsLock(false);
  };

  const handleSpecialKey = (label) => {
    switch (label) {
      case "CAPS LOCK":
        setCapsLock((previous) => !previous);
        break;

      case "SPACE":
        shuffleSkills();
        break;

      case "WIN":
        setShowWinModal(true);
        break;

      case "↑":
        navigateSection(-1);
        break;

      case "↓":
        navigateSection(1);
        break;

      case "ENTER": {
        const projectsSection = document.getElementById("projects");

        projectsSection?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        break;
      }

      case "BACKSPACE":
        resetKeyboard();
        break;

      case "ESC":
        setShowWinModal(false);
        break;

      default:
        break;
    }
  };

  // Close the modal with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowWinModal(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // 62-key keyboard layout
  const keyboardRows = [
    [
      { label: "ESC", type: "special" },
      ...shuffledSkills.slice(0, 12),
      { label: "BACKSPACE", type: "special" },
    ],
    [
      { label: "TAB", type: "special" },
      ...shuffledSkills.slice(12, 24),
      { label: "<\\>", type: "special" },
    ],
    [
      { label: "CAPS LOCK", type: "special" },
      ...shuffledSkills.slice(24, 35),
      { label: "ENTER", type: "special", span: 2 },
    ],
    [
      { label: "SHIFT", type: "special", span: 2 },
      ...shuffledSkills.slice(35, 45),
      { label: "SHIFT", type: "special", span: 2 },
    ],
    [
      { label: "CTRL", type: "special" },
      { label: "WIN", type: "special" },
      { label: "ALT", type: "special" },
      { label: "SPACE", type: "special", span: 6 },
      { label: "ALT", type: "special" },
      { label: "CTRL", type: "special" },
      { label: "↑", type: "special" },
      { label: "↓", type: "special" },
      { label: "FN", type: "special" },
    ],
  ];

  let skillIndex = 0;

  return (
    <section
      id="skills"
      className="overflow-hidden bg-[var(--color-bg-primary)] px-6 py-24 text-[var(--color-text-primary)] md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              My technical toolkit
            </p>

            <h2 className="text-5xl font-bold tracking-tight md:text-6xl">
              Skills<span className="text-[var(--color-accent)]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
            A keyboard full of technologies, tools and skills I use to build
            applications and solve problems.
          </p>
        </div>

        {/* Mechanical Keyboard */}
        <div className="keyboard-shell">
          <div className="keyboard-topbar">
            <div className="flex items-center gap-2">
              <span className="keyboard-indicator" />
              <span className="keyboard-brand">MUNIM.DEV</span>
            </div>

            <span className="keyboard-model">MK-62 / DEVELOPER EDITION</span>

            <span className="keyboard-status">● CONNECTED</span>
          </div>

          <div className="keyboard-layout">
            {keyboardRows.map((row, rowIndex) => (
              <div className="keyboard-row" key={rowIndex}>
                {row.map((key, keyIndex) => {
                  const isSpecial = key.type === "special";
                  const isCapsKey = key.label === "CAPS LOCK";

                  const displayName = capsLock
                    ? key.name?.toUpperCase()
                    : key.name;

                  return (
                    <button
                      type="button"
                      key={`${rowIndex}-${keyIndex}`}
                      className={`keyboard-key ${
                        isSpecial ? "keyboard-special" : "keyboard-skill"
                      } ${key.span ? `key-span-${key.span}` : ""} ${
                        isCapsKey && capsLock ? "caps-active" : ""
                      }`}
                      style={{
                        gridColumn: `span ${key.span || 1}`,
                        ...(isCapsKey && capsLock
                          ? { backgroundColor: "#F0FDFA" }
                          : {}),
                      }}
                      onClick={
                        isSpecial
                          ? () => handleSpecialKey(key.label)
                          : undefined
                      }
                      title={isSpecial ? key.label : key.name}
                      aria-label={isSpecial ? `${key.label} key` : key.name}
                      aria-pressed={isCapsKey ? capsLock : undefined}
                    >
                      {isSpecial ? (
                        <span className="special-label">{key.label}</span>
                      ) : (
                        <>
                          <span className={`key-icon ${key.color}`}>
                            {key.icon}
                          </span>

                          <span className="key-label">{displayName}</span>

                          <span className="key-number">
                            {String(++skillIndex).padStart(2, "0")}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="keyboard-footer">
            <span>62 KEYS</span>
            <span>BUILT WITH CURIOSITY & CODE</span>
            <span>ALWAYS LEARNING</span>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
            Always learning · Always building
          </p>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            Explore my projects
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>

      {/* WIN Key Modal */}
      {showWinModal && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowWinModal(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="keyboard-modal-title"
            className="relative w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowWinModal(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F0FDFA] text-2xl">
              ⌨️
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              Developer keyboard
            </p>

            <h3
              id="keyboard-modal-title"
              className="mb-3 text-2xl font-bold text-neutral-900"
            >
              Welcome to my workspace.
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-neutral-600">
              This keyboard represents the technologies, tools and programming
              languages I use while building projects and solving problems. Try
              the functional keys to explore the interactive experience.
            </p>

            <div className="space-y-3 rounded-xl bg-neutral-50 p-4 text-sm text-neutral-700">
              <p>
                <span className="font-semibold text-teal-700">SPACE</span>{" "}
                Randomly rearrange all skill keys.
              </p>

              <p>
                <span className="font-semibold text-teal-700">CAPS LOCK</span>{" "}
                Toggle uppercase skill names.
              </p>

              <p>
                <span className="font-semibold text-teal-700">↑ / ↓</span>{" "}
                Navigate between portfolio sections.
              </p>

              <p>
                <span className="font-semibold text-teal-700">ENTER</span>{" "}
                Scroll to the Projects section.
              </p>

              <p>
                <span className="font-semibold text-teal-700">BACKSPACE</span>{" "}
                Restore the keyboard to its default state.
              </p>

              <p>
                <span className="font-semibold text-teal-700">WIN</span> Open
                this developer information panel.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowWinModal(false)}
              className="mt-6 w-full rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;
