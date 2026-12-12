import {
  ExternalLink,
  Code2,
  Trophy,
  ArrowUpRight,
  Terminal,
  Target,
  Braces,
} from "lucide-react";

import {
  SiCodeforces,
  SiLeetcode,
  SiCodechef,
  SiHackerrank,
  SiGeeksforgeeks,
  SiStackoverflow,
  SiKaggle,
} from "react-icons/si";

import "./CompetitiveProgramming.css";
import vjudge from "../../assets/vjudge.jpg";
import slideshare from "../../assets/slideshare.png";
import dimik from "../../assets/dimik.png";
import beecrowd from "../../assets/beecrowd.png";
// import atcoder from "../../assets/atcoder.png";

const judges = [
  {
    name: "Codeforces",
    short: "CF",
    category: "Competitive Programming",
    icon: SiCodeforces,
    logo: null,
    solved: 164,
    profile: "https://codeforces.com/profile/mmunim",
    color: "#1F8ACB",
    type: "judge",
  },
  {
    name: "LeetCode",
    short: "LC",
    category: "Interview Preparation",
    icon: SiLeetcode,
    logo: null,
    solved: 24,
    profile: "https://leetcode.com/u/_mmunim_/",
    color: "#FFA116",
    type: "judge",
  },
  {
    name: "CodeChef",
    short: "CC",
    category: "Competitive Programming",
    icon: SiCodechef,
    logo: null,
    solved: 182,
    profile: "https://www.codechef.com/users/mrpoker",
    color: "#8B6F47",
    type: "judge",
  },
  // {
  //   name: "AtCoder",
  //   short: "AC",
  //   category: "Programming Contests",
  //   icon: null,
  //   logo: atcoder,
  //   solved: null,
  //   profile: "https://atcoder.jp/users/MMunim",
  //   color: "#222222",
  //   type: "judge",
  // },
  {
    name: "HackerRank",
    short: "HR",
    category: "Problem Solving",
    icon: SiHackerrank,
    logo: null,
    solved: null,
    profile: "https://www.hackerrank.com/profile/MMunim",
    color: "#00A35C",
    type: "judge",
  },
  {
    name: "Dimik OJ",
    short: "DOJ",
    category: "Bangladeshi Online Judge",
    icon: null,
    logo: dimik,
    solved: 41,
    profile: "https://dimikoj.com/profile/yoqn",
    color: "#0D9488",
    type: "judge",
  },
  {
    name: "GeeksforGeeks",
    short: "GFG",
    category: "Data Structures & Algorithms",
    icon: SiGeeksforgeeks,
    logo: null,
    solved: null,
    profile: "https://www.geeksforgeeks.org/profile/mmunim",
    color: "#2F8D46",
    type: "judge",
  },
  {
    name: "VJudge",
    short: "vj",
    category: "Online Judge & Contest Platform",
    icon: null,
    logo: vjudge,
    solved: 25,
    profile: "https://vjudge.net/user/MMunim",
    color: "#4285F4",
    type: "judge",
  },
  {
    name: "Beecrowd",
    short: "BC",
    category: "Programming Problems",
    icon: null,
    logo: beecrowd,
    solved: 147,
    profile: "https://judge.beecrowd.com/en/profile/1013768",
    color: "#4A90E2",
    type: "judge",
  },
  {
    name: "CSES",
    short: "CSES",
    category: "Algorithmic Problem Set",
    icon: null,
    logo: null,
    solved: 3,
    profile: "https://cses.fi/user/421329",
    color: "#3478A8",
    type: "judge",
  },
  {
    name: "Kaggle",
    short: "KG",
    category: "Data Science & Machine Learning",
    icon: SiKaggle,
    logo: null,
    solved: null,
    profile: "https://www.kaggle.com/munim9",
    color: "#20BEFF",
    type: "community",
  },
  {
    name: "Stack Overflow",
    short: "SO",
    category: "Developer Community & Q&A",
    icon: SiStackoverflow,
    logo: null,
    solved: null,
    profile: "https://stackoverflow.com/users/29070864/munim",
    color: "#F48024",
    type: "community",
  },
  {
    name: "SlideShare",
    short: "SS",
    category: "Presentation & Knowledge Sharing",
    icon: null,
    logo: slideshare,
    solved: null,
    profile: "https://www.slideshare.net/0323643802",
    color: "#0086FF",
    type: "community",
  },
];

const CompetitiveProgramming = () => {
  const onlineJudgeCount = judges.filter(
    (judge) => judge.type === "judge",
  ).length;

  const communityCount = judges.filter(
    (judge) => judge.type === "community",
  ).length;

  const totalSolved = judges.reduce(
    (total, judge) => total + (Number(judge.solved) || 0),
    0,
  );

  return (
    <section
      id="competitive-programming"
      className="cp-section section-padding"
    >
      <div className="mx-auto max-w-7xl px-2">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="cp-eyebrow mb-5">
              <span className="cp-eyebrow-dot" />
              <span>BEYOND THE CODE EDITOR</span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
              Competitive
              <br />
              <span className="text-[var(--color-accent)]">Programming.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
              Every problem is an opportunity to think deeper, write better
              code, and become a better problem solver.
            </p>
          </div>

          <div className="cp-terminal hidden lg:block">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
              <span className="h-2 w-2 rounded-full bg-[#EAB308]" />
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span className="ml-2 font-mono text-[10px] text-[var(--color-text-muted)]">
                munim@developer:~
              </span>
            </div>

            <div className="p-4 font-mono text-xs leading-7">
              <p>
                <span className="text-[var(--color-accent)]">$</span> whoami
              </p>
              <p className="text-[var(--color-text-secondary)]">
                Competitive Programmer
              </p>
              <p>
                <span className="text-[var(--color-accent)]">$</span> status
                --problem-solving
              </p>
              <p className="text-[var(--color-accent)]">
                Always learning...
                <span className="cp-cursor">_</span>
              </p>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="cp-overview mb-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-3">
          <div className="cp-overview-item">
            <div className="flex items-center gap-3">
              <div className="cp-overview-icon">
                <Target size={19} />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                  Total solved
                </p>
                <p className="mt-1 text-2xl font-bold text-[var(--color-text-primary)]">
                  {totalSolved.toLocaleString()}
                  <span className="ml-1 text-sm font-normal text-[var(--color-text-muted)]">
                    problems
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="cp-overview-item">
            <div className="flex items-center gap-3">
              <div className="cp-overview-icon">
                <Code2 size={19} />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                  Online judges
                </p>
                <p className="mt-1 text-2xl font-bold text-[var(--color-text-primary)]">
                  {onlineJudgeCount.toString().padStart(2, "0")}
                  <span className="ml-1 text-sm font-normal text-[var(--color-text-muted)]">
                    platforms
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="cp-overview-item">
            <div className="flex items-center gap-3">
              <div className="cp-overview-icon">
                <Braces size={19} />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                  Developer ecosystem
                </p>
                <p className="mt-1 text-2xl font-bold text-[var(--color-text-primary)]">
                  {communityCount.toString().padStart(2, "0")}
                  <span className="ml-1 text-sm font-normal text-[var(--color-text-muted)]">
                    communities
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Platform cards */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Braces size={16} className="text-[var(--color-accent)]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
              Active on these platforms
            </span>
          </div>

          <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
            01 — {String(judges.length).padStart(2, "0")}
          </span>
        </div>

        <div className="cp-grid">
          {judges.map((judge, index) => {
            const Icon = judge.icon;

            const cardContent = (
              <>
                <div className="flex items-start justify-between">
                  <div
                    className="cp-platform-logo"
                    style={{ "--judge-color": judge.color }}
                  >
                    {judge.logo ? (
                      <img
                        src={judge.logo}
                        alt={`${judge.name} logo`}
                        className="h-7 w-7 object-contain"
                      />
                    ) : Icon ? (
                      <Icon size={27} />
                    ) : (
                      <span className="font-mono text-xs font-bold">
                        {judge.short}
                      </span>
                    )}
                  </div>

                  <span className="cp-platform-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                    {judge.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-[var(--color-text-muted)]">
                    {judge.category}
                  </p>

                  <span className="mt-1 inline-block font-mono text-[10px] font-medium text-[var(--color-accent)]">
                    #{judge.type === "judge" ? "online-judge" : judge.type}
                  </span>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-[var(--color-border)] pt-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-text-muted)]">
                      Problems solved
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-[var(--color-text-primary)]">
                      {judge.solved !== null
                        ? Number(judge.solved).toLocaleString()
                        : "—"}
                    </p>
                  </div>

                  <span className="cp-platform-link">
                    {judge.profile ? (
                      <>
                        <span>Profile</span>
                        <ArrowUpRight size={15} />
                      </>
                    ) : (
                      <span>Coming soon</span>
                    )}
                  </span>
                </div>
              </>
            );

            return (
              <article
                key={judge.name}
                className={`cp-platform-card ${judge.profile ? "has-profile" : ""}`}
                style={{ "--card-index": index }}
              >
                {judge.profile ? (
                  <a
                    href={judge.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${judge.name} profile`}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div>{cardContent}</div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="cp-bottom mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-6 py-7 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-4">
            <div className="cp-bottom-icon">
              <Terminal size={22} />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--color-text-primary)]">
                The next problem is always waiting.
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                Consistency beats motivation.
              </p>
            </div>
          </div>

          <span className="font-mono text-[10px] tracking-wider text-[var(--color-accent-dark)]">
            KEEP THINKING. KEEP SOLVING.
          </span>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
