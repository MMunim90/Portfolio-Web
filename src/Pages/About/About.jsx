import React from "react";
import { Code2, GraduationCap, MapPin, Terminal, Trophy } from "lucide-react";

import aboutPic from "../../assets/aboutpic.png";
import "./About.css";

const About = () => {
  const today = new Date();

  const newspaperDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (
    <section
      id="about"
      className="about-editorial bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        {/* Main headline */}
        <header className="about-headline-section">
          <div className="about-category">
            <span>THE PERSON BEHIND THE CODE</span>
          </div>

          <h2 className="about-headline">
            A curious mind, a passion for code, and a drive to solve problems.
          </h2>

          <div className="about-headline-footer">
            <span>
              BY <strong>MD. SHAHAN AL MUNIM</strong>
            </span>

            <span>{newspaperDate}</span>
          </div>
        </header>

        {/* Featured editorial layout */}
        <div className="about-feature-grid">
          {/* Left introduction */}
          <div className="about-side-column">
            <span className="about-column-heading">THE INTRODUCTION</span>

            <p className="about-dropcap">
              I'm a Competitive Programmer and Software Developer passionate
              about solving complex problems and building efficient software
              solutions.
            </p>

            <p>
              Currently pursuing a degree in Computer Science and Engineering at
              World University of Bangladesh, I dedicate much of my time to
              strengthening my technical foundation.
            </p>

            <p>
              My journey combines analytical thinking, algorithmic challenges,
              and practical software development.
            </p>

            <div className="about-side-note">
              <span className="about-note-number">01 / PROFILE</span>
              <p>
                Building a strong foundation through consistency, curiosity, and
                continuous learning.
              </p>
            </div>
          </div>

          {/* Featured photograph */}
          <div className="about-feature-image">
            <div className="about-image-frame">
              <img
                src={aboutPic}
                alt="Shahan Al Munim, Software Developer"
                className="about-portrait"
              />

              <div className="about-image-caption">
                <span>FIG. 01</span>
                <span>THE DEVELOPER BEHIND THE WORK</span>
              </div>
            </div>

            <div className="about-image-bottom">
              <MapPin size={15} />
              <span>BASED IN BANGLADESH</span>
            </div>
          </div>

          {/* Right highlights */}
          <aside className="about-highlights">
            <span className="about-column-heading">AT A GLANCE</span>

            <div className="about-stat">
              <span className="about-stat-icon">
                <Code2 size={18} />
              </span>
              <div>
                <strong>500+</strong>
                <span>Problems solved</span>
              </div>
            </div>

            <div className="about-stat">
              <span className="about-stat-icon">
                <GraduationCap size={18} />
              </span>
              <div>
                <strong>BSc · CSE</strong>
                <span>World University of Bangladesh</span>
              </div>
            </div>

            <div className="about-stat">
              <span className="about-stat-icon">
                <Trophy size={18} />
              </span>
              <div>
                <strong>Problem Solver</strong>
                <span>Data Structures & Algorithms</span>
              </div>
            </div>

            <div className="about-stat">
              <span className="about-stat-icon">
                <Terminal size={18} />
              </span>
              <div>
                <strong>Software Developer</strong>
                <span>Full-Stack Development</span>
              </div>
            </div>

            <div className="about-quote">
              <span className="about-quote-mark">“</span>
              <p>Consistency beats motivation.</p>
              <span className="about-quote-author">A PERSONAL PRINCIPLE</span>
            </div>
          </aside>
        </div>

        {/* Newspaper article body */}
        <div className="about-article-section">
          <div className="about-article-heading">
            <span className="about-column-heading">THE STORY SO FAR</span>
            <span className="about-article-index">02 — 04</span>
          </div>

          <div className="about-article-columns">
            <article>
              <h3>Learning to think in algorithms</h3>

              <p>
                Competitive programming has become an important part of my
                development journey. I have solved 500+ coding problems across
                various online judges, strengthening my analytical thinking,
                algorithmic problem-solving, and debugging skills.
              </p>

              <p>
                I enjoy breaking down challenging problems, exploring different
                approaches, optimizing solutions, and understanding why an
                algorithm works. Every problem teaches me something new about
                logic, efficiency, and persistence.
              </p>
            </article>

            <article>
              <h3>From solving problems to building software</h3>

              <p>
                Alongside competitive programming, I build full-stack web
                applications using MongoDB, Express.js, React, Node.js, and
                Next.js.
              </p>

              <p>
                Through personal and team-based projects, I have worked on
                responsive user interfaces, RESTful APIs, database management,
                authentication, and application architecture.
              </p>

              <p>
                I enjoy turning ideas into practical digital experiences where
                usability, maintainability, and performance matter.
              </p>
            </article>

            <article>
              <h3>Looking ahead</h3>

              <p>
                I'm continuously learning, building, and challenging myself to
                become a better Software Engineer. I'm particularly interested
                in combining strong problem-solving skills with practical
                development experience.
              </p>

              <p>
                My goal is to create impactful, efficient, and scalable software
                solutions while staying curious about emerging technologies and
                new ways to solve real-world problems.
              </p>

              <p>
                I'm always open to collaborating with developers, competitive
                programmers, recruiters, and people who enjoy building
                meaningful things.
              </p>
            </article>
          </div>
        </div>

        {/* Newspaper bottom line */}
        <div className="about-bottom-line">
          <span>
            <Terminal size={13} />
            CURIOUS MIND · CONTINUOUS LEARNER
          </span>

          <span>THANK YOU FOR READING</span>
        </div>
      </div>
    </section>
  );
};

export default About;
