import React from "react";
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Trophy,
  Sparkles,
} from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Student Life Toolkit Challenge Winner",
    organization: "Programming Hero",
    date: "2025",
    category: "Competition",
    description:
      "🏆 Secured 5th place in the Student Life Toolkit Challenge, organized by Programming Hero Next Level! 💻 The challenge focused on building React-based solutions to everyday student problems, including money management, time management, task organization, and skill development. 🎉 On September 26, I attended an offline recognition event hosted by Next Level, where I was honored with a crest, T-shirt, notepad, and greeting card. 🙏 Grateful to the Next Level team for the recognition, support, and opportunity to showcase my skills. An amazing milestone in my development journey! 🚀",
    images: [
      "/achievements/achievement-1.jpg",
      "/achievements/achievement-11.png",
      "/achievements/achievement-12.png",
      "/achievements/achievement-13.png",
    ],
    featured: true,
    link: "https://lnkd.in/p/gbwJGRTH",
  },
  {
    id: 2,
    title: "Programming Hero’s Endgame 11 Top Team!",
    organization: "Programming Hero",
    date: "2025",
    category: "Achievement",
    description:
      "🚀 Proud to share that Team Thor secured a place among the Top 3 teams in Programming Hero's Endgame 11! 💪 Our project, MechaLink, is designed to help users find nearby mechanics and get reliable solutions to their vehicle-related problems. 🧰🔧 This achievement represents teamwork, collaborative learning, countless hours of coding, and the dedication we put into building something meaningful. Grateful to my teammates and Programming Hero for this amazing experience and recognition! 🏆🎉",
    images: [
      "/achievements/achievement-2.png",
      "/achievements/achievement-21.jpg",
      "/achievements/achievement-22.png",
    ],
    featured: false,
    link: "https://lnkd.in/p/geKCigZb",
  },
  {
    id: 3,
    title: "University workshop competition Winner",
    organization: "World University of Bangladesh",
    date: "2024",
    category: "Competition",
    description:
      "🎓 Honored to receive an Appreciation Certificate for successfully completing the program 'Fundamentals of Research in Building Cutting-Edge Engineering Projects & Career Perspective' in December 2024. 🏗️🚀 This experience strengthened my understanding of research fundamentals, engineering innovation, and future career opportunities. Grateful for the opportunity to learn, explore, and grow! 🌱",
    images: [
      "/achievements/achievement-3.png",
      "/achievements/achievement-31.jpg",
    ],
    featured: false,
    link: "https://lnkd.in/p/ggUGJARN",
  },
  {
    id: 4,
    title: "AI Explorers Challenge Winner",
    organization: "Phitron AI/ML",
    date: "2025",
    category: "Competition",
    description:
      "🥈 Honored and excited to have secured 2nd place in the AI Explorers Challenge 2025, organized by Phitron AI/ML! 🤖🚀 It was an incredible learning experience that allowed me to explore the world of Artificial Intelligence and Machine Learning while challenging my skills. Grateful for this achievement and motivated to keep learning, improving, and reaching new milestones! 🌱✨",
    images: [
      "/achievements/achievement-4.png",
      "/achievements/achievement-41.png",
    ],
    featured: false,
    link: "https://lnkd.in/p/gZi6veWS",
  },
];

const AchievementCard = ({ achievement, index }) => {
  return (
    <article className="group relative">
      {/* Card content */}
      <div className="relative h-full overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-accent-border)] hover:shadow-[0_20px_55px_rgba(13,148,136,0.10)] md:p-7">
        {/* Top information */}
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-5xl font-bold tracking-tighter text-[var(--color-accent)] opacity-20 transition-all duration-500 group-hover:opacity-100">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-dark)]">
            <Sparkles size={13} />
            {achievement.category}
          </span>
        </div>

        {/* Image frame */}
        <div className="relative mx-auto mb-8 max-w-[95%]">
          {/* Decorative frame */}
          <div className="absolute -inset-2 rotate-2 rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] transition-transform duration-500 group-hover:rotate-0" />

          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-sm transition-transform duration-500 group-hover:-rotate-1">
            {/* DaisyUI Hover Gallery */}
            <figure className="hover-gallery h-full w-full max-w-[520px]">
              {achievement.images?.slice(0, 10).map((image, imageIndex) => (
                <img
                  key={imageIndex}
                  src={image}
                  alt={`${achievement.title} - Image ${imageIndex + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ))}
            </figure>

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60" />

            {/* External link */}
            {achievement.link && (
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${achievement.title}`}
                className="absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-accent)] shadow-lg transition-all duration-300 hover:scale-110"
              >
                <ArrowUpRight size={19} />
              </a>
            )}
          </div>
        </div>

        {/* Achievement details */}
        <div className="relative">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[var(--color-accent)]" />
              {achievement.date}
            </span>

            <span className="text-[var(--color-text-muted)]">/</span>

            <span>{achievement.organization}</span>
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-[var(--color-text-primary)] transition-colors duration-300 group-hover:text-[var(--color-accent)] md:text-2xl">
            {achievement.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
            {achievement.description}
          </p>

          {/* Bottom detail */}
          <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Milestone {String(index + 1).padStart(2, "0")}
            </span>

            <div className="h-2 w-2 rounded-full bg-[var(--color-accent)] transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_12px_rgba(13,148,136,0.5)]" />
          </div>
        </div>
      </div>
    </article>
  );
};

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[var(--color-bg-primary)] px-6 py-24 md:px-12 lg:px-24"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[var(--color-accent)] opacity-[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-teal-300 opacity-[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-4 py-2 text-sm font-medium text-[var(--color-accent-dark)]">
              <Trophy size={16} />
              <span>Milestones & Recognition</span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-[var(--color-text-primary)] md:text-5xl">
              Achievements<span className="text-[var(--color-accent)]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--color-text-secondary)]">
              Every milestone tells a story of consistency, learning, and
              growth. Here are some moments worth remembering.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
            <Award size={19} className="text-[var(--color-accent)]" />
            <span>Learning, building & growing</span>
          </div>
        </div>

        {/* Timeline gallery */}
        <div className="relative">
          {/* Timeline connector */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--color-accent-border)] to-transparent md:block" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Closing note */}
        <div className="mt-16 flex flex-col items-center justify-center gap-3 border-t border-[var(--color-border)] pt-8 text-center sm:flex-row"></div>
      </div>
    </section>
  );
};

export default Achievements;
