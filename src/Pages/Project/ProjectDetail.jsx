
import React from "react";
import { Link, useParams } from "react-router";
import {
  FaGithub,
} from "react-icons/fa";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Lightbulb,
  Rocket,
  Code2,
  Target,
} from "lucide-react";

const projectDetails = {
  "real-estate-platform": {
    name: "BrickBase",
    category: "Full Stack Development",
    number: "01",
    image: "https://i.ibb.co/0VW7M2g4/Screenshot-2025-07-21-173448.png",
    tech: [
      "react", "nodejs", "express", "mongodb", "tailwindcss",
      "daisyui", "firebase", "jsonwebtoken", "axios", "react-router",
      "sweetalert2", "react-icons", "cloudinary", "multer", "stripe",
      "mongoose",
    ],
    description:
      "BrickBase is a modern real estate platform that connects buyers, sellers, agents, and admins through a role-based experience. It allows users to explore, wishlist, and make offers on properties; agents to manage listings; and admins to oversee fraud detection and reporting. The platform ensures secure communication, verified listings, and a user-friendly property search experience, streamlining the entire real estate process from discovery to deal closure.",
    liveLink: "https://brickbase-47887.web.app/",
    github: "https://github.com/MMunim90/real-estate-platform-client",
    challenges:
      "Ensuring role-based access and permissions for different user types was complex. Implementing secure login, wishlist, reporting, and offer management involved intricate backend logic. Managing image uploads and file validation using Cloudinary and Multer added extra layers of complexity. Building scalable MongoDB schemas for properties, users, offers, and reports required thoughtful planning. Designing a responsive, intuitive UI across all devices while maintaining performance was also challenging.",
    improvements:
      "Add real-time chat between agents and buyers. Integrate a map-based property search experience. Implement advanced search filters and saved search alerts. Add multi-step property submission forms with draft save capability. Launch native mobile apps for better user engagement. Incorporate machine learning for personalized property recommendations.",
  },

  "marathon-management-system": {
    name: "Runfinity",
    category: "Web Application",
    number: "02",
    image: "https://i.ibb.co.com/GQK5DBPj/Screenshot-2025-08-09-001551.png",
    tech: [
      "cors", "dotenv", "firebase", "express", "mongodb",
      "react-router", "sweetalert2", "axios", "jsonwebtoken",
      "lottie", "swiper", "date-fns", "reactdom", "tailwindcss",
      "reacttooltip", "reacticons", "reactdatepicker", "firebaseadmin",
      "reacttoastify", "reacthelmet",
    ],
    description:
      "Runfinity is a Marathon Management Platform designed to simplify the organization and participation of marathon events. It allows organizers to manage registrations, schedules, routes, and results efficiently, while providing runners with easy access to event details, tracking, and updates. Runfinity enhances the overall marathon experience by promoting seamless communication, real-time updates, and data-driven insights, making marathon planning and participation more organized, engaging, and efficient for everyone involved.",
    liveLink: "https://marathon-management-syst-9bb4a.web.app/",
    github: "https://github.com/MMunim90/Marathon-management-system-client",
    challenges:
      "Ensuring smooth real-time updates and data synchronization across users was challenging. Designing an intuitive interface for both organizers and runners required careful UX planning. Handling secure registration and payment processes while maintaining data privacy was complex. Efficiently managing large datasets for race results and route mapping demanded optimized database solutions. Integrating external APIs for maps and live tracking added reliability challenges.",
    improvements:
      "Develop mobile apps for better accessibility and real-time notifications. Add advanced analytics dashboards for organizers to analyze event data. Introduce social features like runner profiles and achievement badges to boost engagement. Enhance live tracking with GPS and augmented reality. Expand multi-language support and localization. Implement AI-based personalized training plans for runners.",
  },

  "roommate-finder-client": {
    name: "Find Mate",
    category: "Full Stack Development",
    number: "03",
    image: "https://i.ibb.co/HDCphMqd/Screenshot-2025-06-25-161456.png",
    tech: [
      "cors", "dotenv", "firebase", "express", "mongodb",
      "react-router", "sweetalert2", "axios", "lottie", "swiper",
      "reactdom", "tailwindcss", "reacttooltip", "reacticons",
      "reactdatepicker", "firebaseadmin", "reacttoastify", "reacthelmet",
    ],
    description:
      "Find Mate is a roommate finding platform designed to connect individuals with compatible living partners based on preferences, location, budget, and lifestyle. It simplifies the search process through verified profiles and listings, ensuring safety and trust. Whether you're looking for a room or a roommate, Find Mate helps you find the right match quickly and easily, making shared living more comfortable, convenient, and stress-free.",
    liveLink: "https://find-mate-app.web.app/",
    github: "https://github.com/MMunim90/roommate-finder-client",
    challenges:
      "Ensuring accurate matching based on diverse preferences like lifestyle, budget, and location was complex. Verifying profiles to maintain user trust and safety required robust validation systems. Designing a user-friendly interface for seamless searching and communication posed usability challenges. Handling privacy and security of sensitive user data was critical. Managing real-time availability updates and notifications added technical complexity.",
    improvements:
      "Implement AI-driven matching algorithms to improve compatibility accuracy. Add real-time chat and video call features for better communication between users. Introduce background verification and rating systems to enhance trust. Develop mobile apps for easier access and instant alerts. Expand filters and search criteria to cover more user preferences. Incorporate community features like forums and tips for shared living.",
  },

  "Subscription-box-project": {
    name: "Sub's Now Bro",
    category: "Web Development",
    number: "04",
    image: "https://i.ibb.co.com/23XRd7jK/Screenshot-2025-08-09-000400.png",
    tech: [
      "react", "firebase", "sweetalert2", "swiper", "reactrouter",
      "tailwindcss", "vite", "daisyui", "reacttoastify",
      "reactcounter", "reacthelmet",
    ],
    description:
      "The project focuses on creating a Subscription Box Service Platform that enables users to easily browse, subscribe to, and manage monthly subscription boxes based on their preferences. This service offers a personalized experience where customers can select boxes for various products or services. Each box is curated with items tailored to the user’s interests, ensuring that they receive something new and exciting each month.",
    liveLink: "https://subscription-box-9dcac.web.app/",
    github: "https://github.com/MMunim90/Subscription-box-project",
    challenges:
      "Building a personalized recommendation system to match users’ preferences with curated boxes was challenging. Managing subscription lifecycle events such as renewals, cancellations, and payments required careful handling. Ensuring timely inventory management and coordination with suppliers posed logistical difficulties. Designing an intuitive interface for browsing, subscribing, and managing subscriptions needed user-centric UX focus. Handling secure payment processing and protecting user data were critical priorities.",
    improvements:
      "Implement advanced AI-based personalization to improve box recommendations. Add flexible subscription management options like pausing or customizing deliveries. Integrate real-time inventory tracking with suppliers for better fulfillment. Develop mobile apps to facilitate browsing and managing subscriptions on the go. Introduce loyalty rewards and referral programs to increase customer retention. Enhance analytics dashboards for better business insights and customer trends.",
  },
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projectDetails[slug];

  if (!project) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[var(--color-bg-primary)] px-6">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
            <Code2 size={30} />
          </div>
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
            Project not found
          </h2>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            The project you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--color-accent-hover)]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-primary)] px-6 py-16 md:px-12 md:py-20 lg:px-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[var(--color-accent-light)] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-[45%] h-80 w-80 rounded-full bg-[var(--color-accent-light)] opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Back navigation */}
        <Link
          to="/"
          className="group mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] shadow-sm transition duration-300 hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent)]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to portfolio
        </Link>

        {/* Project heading */}
        <div className="mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-dark)]">
              {project.category}
            </span>
            <span className="font-mono text-sm text-[var(--color-text-muted)]">
              PROJECT / {project.number}
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] md:text-6xl">
            {project.name}
            <span className="text-[var(--color-accent)]">.</span>
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
            {project.description}
          </p>

          {/* Project actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent-hover)] hover:shadow-xl"
            >
              <ExternalLink size={17} />
              Live Preview
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-text-primary)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)]"
            >
              <FaGithub size={18} />
              GitHub Repository
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Project preview */}
        <div className="group relative mb-16 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-2 shadow-[0_15px_50px_rgba(13,148,136,0.08)] transition duration-500 hover:shadow-[0_20px_60px_rgba(13,148,136,0.14)] md:p-4">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--color-accent)] opacity-[0.08] blur-3xl transition duration-500 group-hover:opacity-[0.15]" />

          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs font-medium text-[var(--color-text-muted)]">
                {project.name} / Project Preview
              </span>
            </div>

            <img
              src={project.image}
              alt={`${project.name} project screenshot`}
              className="h-auto max-h-[650px] w-full object-contain object-top transition duration-700 group-hover:scale-[1.01]"
            />
          </div>
        </div>

        {/* Technology stack */}
        <div className="mb-16">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
              <Layers3 size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
                Technology Stack
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Tools and technologies used to build this project
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-soft)] md:p-8">
            <div className="flex flex-wrap gap-3">
              {project.tech.map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2.5 text-sm font-medium capitalize text-[var(--color-text-secondary)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent-dark)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Challenges and improvements */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Challenges */}
          <div className="group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-7 shadow-[0_8px_30px_rgba(0,0,0,0.025)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(13,148,136,0.08)] md:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--color-accent)] opacity-[0.06] blur-3xl transition group-hover:opacity-[0.12]" />

            <div className="relative">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-accent-border)] bg-white text-[var(--color-accent)] shadow-sm">
                <Target size={23} />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                The process
              </span>

              <h2 className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]">
                Challenges Faced
              </h2>

              <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
                {project.challenges}
              </p>
            </div>
          </div>

          {/* Future improvements */}
          <div className="group relative overflow-hidden rounded-3xl border border-[var(--color-accent-border)] bg-white p-7 shadow-[0_8px_30px_rgba(13,148,136,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(13,148,136,0.12)] md:p-9">
            <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-3xl transition group-hover:opacity-[0.14]" />

            <div className="relative">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] text-[var(--color-accent)]">
                <Rocket size={23} />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                What's next
              </span>

              <h2 className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]">
                Future Improvements
              </h2>

              <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)]">
                {project.improvements}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[var(--color-accent)] p-8 text-center shadow-[0_15px_40px_rgba(13,148,136,0.18)] md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Lightbulb size={24} />
            </div>

            <h2 className="text-2xl font-semibold text-white md:text-3xl">
              Interested in my work?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/80">
              Explore more projects and discover what I've been building.
            </p>

            <a
              href="https://github.com/MMunim90"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-accent-dark)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Explore More Projects
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
