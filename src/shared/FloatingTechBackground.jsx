import React, { useMemo } from "react";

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
  SiAnthropic,
  SiGitlab,
  SiFigma,
  SiKubernetes,
  SiGraphql,
  SiSqlite,
  SiPostman,
  SiRedis,
  SiSupabase,
  SiTensorflow,
  SiPytorch,
  SiPrisma,
  SiVercel,
  SiCloudflare,
  SiSvelte,
  SiAngular,
  SiFastapi,
  SiJupyter,
} from "react-icons/si";

const technologies = [
  // Frontend
  { icon: FaReact, name: "React", size: 42 },
  { icon: FaJs, name: "JavaScript", size: 38 },
  { icon: SiTypescript, name: "TypeScript", size: 38 },
  { icon: SiNextdotjs, name: "Next.js", size: 40 },
  { icon: SiTailwindcss, name: "Tailwind", size: 40 },
  { icon: FaHtml5, name: "HTML5", size: 36 },
  { icon: FaCss3Alt, name: "CSS3", size: 36 },
  { icon: SiRedux, name: "Redux", size: 36 },
  { icon: SiVite, name: "Vite", size: 38 },
  { icon: SiSvelte, name: "Svelte", size: 38 },
  { icon: SiAngular, name: "Angular", size: 38 },

  // Backend
  { icon: FaNodeJs, name: "Node.js", size: 40 },
  { icon: SiExpress, name: "Express", size: 36 },
  { icon: SiFastapi, name: "FastAPI", size: 38 },
  { icon: SiPhp, name: "PHP", size: 36 },
  { icon: FaPython, name: "Python", size: 40 },
  { icon: FaJava, name: "Java", size: 38 },

  // Database & Cache
  { icon: SiMongodb, name: "MongoDB", size: 42 },
  { icon: SiMysql, name: "MySQL", size: 38 },
  { icon: SiPostgresql, name: "PostgreSQL", size: 38 },
  { icon: SiFirebase, name: "Firebase", size: 38 },
  { icon: SiSqlite, name: "SQLite", size: 36 },
  { icon: SiRedis, name: "Redis", size: 38 },
  { icon: SiSupabase, name: "Supabase", size: 38 },

  // Programming & AI
  { icon: SiCplusplus, name: "C++", size: 42 },
  { icon: BsOpenai, name: "ChatGPT", size: 42 },
  { icon: SiAnthropic, name: "Anthropic", size: 38 },
  { icon: SiTensorflow, name: "TensorFlow", size: 40 },
  { icon: SiPytorch, name: "PyTorch", size: 40 },
  { icon: SiJupyter, name: "Jupyter", size: 38 },

  // DevOps & Cloud
  { icon: FaDocker, name: "Docker", size: 40 },
  { icon: SiKubernetes, name: "Kubernetes", size: 40 },
  { icon: SiVercel, name: "Vercel", size: 38 },
  { icon: SiCloudflare, name: "Cloudflare", size: 38 },
  { icon: SiPrisma, name: "Prisma", size: 38 },

  // Development Tools
  { icon: FaGitAlt, name: "Git", size: 38 },
  { icon: FaGithub, name: "GitHub", size: 40 },
  { icon: SiGitlab, name: "GitLab", size: 38 },
  { icon: SiFigma, name: "Figma", size: 38 },
  { icon: SiGraphql, name: "GraphQL", size: 38 },
  { icon: SiPostman, name: "Postman", size: 38 },
  { icon: FaNpm, name: "NPM", size: 40 },
  { icon: FaLinux, name: "Linux", size: 40 },
];

const FloatingTechBackground = () => {
  const icons = useMemo(() => {
    const columns = 8;
    const rows = Math.ceil(technologies.length / columns);

    const shuffled = [...technologies];

    // Shuffle technology order
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.map((tech, index) => {
      const row = Math.floor(index / columns);
      const col = index % columns;

      const cellWidth = 100 / columns;
      const cellHeight = 100 / rows;

      return {
        ...tech,

        top: `${row * cellHeight + Math.random() * cellHeight * 0.7 + cellHeight * 0.1}%`,

        left: `${col * cellWidth + Math.random() * cellWidth * 0.7 + cellWidth * 0.1}%`,

        duration: `${3 + Math.random() * 6}s`,
        delay: `${Math.random() * -10}s`,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[50] overflow-hidden"
    >
      {icons.map((tech) => {
        const Icon = tech.icon;

        return (
          <div
            key={tech.name}
            className="floating-tech-icon absolute text-[var(--color-text-secondary)]"
            style={{
              top: tech.top,
              left: tech.left,
              fontSize: `${tech.size}px`,
              animationDuration: tech.duration,
              animationDelay: tech.delay,
            }}
          >
            <Icon />
          </div>
        );
      })}
    </div>
  );
};

export default FloatingTechBackground;
