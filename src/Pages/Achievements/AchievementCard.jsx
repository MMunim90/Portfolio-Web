import {
  ArrowUpRight,
  CalendarDays,
  Sparkles,
} from "lucide-react";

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

export default AchievementCard;