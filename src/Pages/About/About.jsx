
import React from "react";
import { ArrowUpRight, Code2, GraduationCap, MapPin } from "lucide-react";
import aboutPic from "../../assets/aboutpic.png";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] py-24 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-border)] pb-8 mb-16">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4">
              Get to know me
            </p>

            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              About <span className="text-[var(--color-accent)]">Me.</span>
            </h2>
          </div>

          <p className="text-sm text-[var(--color-text-muted)] uppercase tracking-widest">
            A little introduction · {new Date().getFullYear()}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Profile Image */}
          <div className="lg:col-span-4">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--color-accent-border)]" />

              <div className="relative overflow-hidden rounded-2xl bg-[var(--color-bg-muted)]">
                <img
                  src={aboutPic}
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -right-3 md:-right-5 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl px-5 py-4 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[var(--color-accent)]">
                  <MapPin size={15} />
                  <span className="text-xs font-medium uppercase tracking-wider">
                    Based in
                  </span>
                </div>
                <p className="text-sm font-semibold mt-1 text-[var(--color-text-primary)]">
                  Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div className="lg:col-span-8 lg:pt-2">

            <p className="text-xl md:text-2xl leading-relaxed font-medium text-[var(--color-text-primary)] mb-8">
              Hello! I'm{" "}
              <span className="text-[var(--color-accent)]">
                MD. SHAHAN AL MUNIM
              </span>
              , a programmer, problem solver and software Developer who enjoys
              turning ideas into functional digital experiences.
            </p>

            <div className="space-y-6 text-base md:text-lg leading-[1.9] text-[var(--color-text-secondary)]">
              <p>
                I'm currently pursuing my Bachelor's degree in{" "}
                <span className="font-semibold text-[var(--color-text-primary)]">
                  Computer Science & Engineering
                </span>{" "}
                at World University of Bangladesh. What started as curiosity
                about programming has gradually become a passion for building
                useful applications and solving real-world problems.
              </p>

              <p>
                I enjoy working on{" "}
                <span className="font-semibold text-[var(--color-text-primary)]">
                  web development
                </span>
                , especially creating interactive user interfaces with
                JavaScript and React. Alongside full-stack development, I'm
                exploring{" "}
                <span className="font-semibold text-[var(--color-text-primary)]">
                  machine learning
                </span>{" "}
                and continuously improving my problem-solving skills.
              </p>

              <p>
                Beyond coding, I enjoy gaming, exploring the latest tech
                gadgets, and watching movies or series. I believe exploring
                different interests helps me stay creative and motivated.
              </p>

              <p>
                I'm always open to learning, collaborating, and working on
                interesting ideas. Whether it's developing a website,
                experimenting with technology, or solving a challenging
                problem, I enjoy the process of making things happen.
              </p>
            </div>

            {/* Quick Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12 pt-8 border-t border-[var(--color-border)]">

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                  <Code2 size={21} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                    Profession
                  </p>
                  <p className="font-semibold text-[var(--color-text-primary)]">
                    Software Developer
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                    Education
                  </p>
                  <p className="font-semibold text-[var(--color-text-primary)]">
                    BSc in Computer Science & Engineering
                  </p>
                </div>
              </div>

            </div>

            {/* Contact Link */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-10 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors group"
            >
              Let's connect
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

          </div>
        </div>

        {/* Bottom Label */}
        <div className="mt-24 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between gap-3 text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
          <span>Curious mind · Continuous learner</span>
          <span>Building one idea at a time.</span>
        </div>

      </div>
    </section>
  );
};

export default About;