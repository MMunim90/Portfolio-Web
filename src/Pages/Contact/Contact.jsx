
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaPaperPlane,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import {
  ArrowUpRight,
  CheckCircle2,
  Send,
  MessageCircle,
} from "lucide-react";
import Swal from "sweetalert2";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");

    emailjs
      .sendForm(
        "service_wx7bn1g",
        "template_8ddilyn",
        form.current,
        "RaoYyjQ-t5KstnekQ"
      )
      .then(
        // Success
() => {
  setLoading(false);

  Swal.fire({
    icon: "success",
    title: "Message Sent!",
    text: "Thanks for reaching out. I'll get back to you as soon as possible.",
    confirmButtonText: "Awesome!",
    confirmButtonColor: "var(--color-accent)",
    customClass: {
      popup: "swal2-popup",
    },
  });

  form.current.reset();
},

// Error
(error) => {
  setLoading(false);

  Swal.fire({
    icon: "error",
    title: "Oops! Message Not Sent",
    text: "Something went wrong. Please try again in a moment.",
    confirmButtonText: "Try Again",
    confirmButtonColor: "#DC2626",
    customClass: {
      popup: "swal2-popup",
    },
  });

  console.error(error);
}
      );
  };

  const contactItems = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "shahan.al.munim@gmail.com",
      href: "mailto:shahan.al.munim@gmail.com",
    },
    {
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: "+8801705-620458",
      href: "tel:+8801705620458",
    },
    {
      icon: <FaWhatsapp />,
      label: "WhatsApp",
      value: "Let's chat",
      href: "https://wa.me/8801705620458",
      external: true,
    },
    {
      icon: <FaLocationDot />,
      label: "Location",
      value: "Dhaka, Bangladesh",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--color-bg-primary)] px-6 py-24 md:px-12 lg:px-24"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[var(--color-accent-light)] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[var(--color-accent-light)] opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] px-4 py-2 text-sm font-medium text-[var(--color-accent-dark)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            Get in touch
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] md:text-5xl lg:text-6xl">
            Let's start a
            <span className="text-[var(--color-accent)]"> conversation.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--color-text-secondary)] md:text-lg">
            Have a project idea, a question, or just want to connect?
            I'd love to hear from you. Send me a message and let's talk.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Contact information */}
          
<div className="lg:col-span-2">
  <div className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-accent-border)] bg-[var(--color-bg-secondary)] p-7 shadow-[0_12px_40px_rgba(13,148,136,0.08)] transition-all duration-500 hover:shadow-[0_20px_55px_rgba(13,148,136,0.15)] md:p-9">

    {/* Decorative background glow */}
    <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[var(--color-accent)] opacity-[0.08] blur-3xl transition-all duration-700 group-hover:opacity-[0.15]" />

    <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-64 w-64 rounded-full bg-teal-300 opacity-[0.10] blur-3xl transition-all duration-700 group-hover:opacity-[0.20]" />

    <div className="pointer-events-none absolute right-1/3 top-1/2 -z-10 h-40 w-40 rounded-full bg-[var(--color-accent-light)] opacity-60 blur-3xl" />

    {/* Contact heading */}
    <div className="relative">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-accent-border)] bg-white text-[var(--color-accent)] shadow-sm transition duration-300 group-hover:scale-105">
        <MessageCircle size={23} />
      </div>

      <h3 className="text-2xl font-semibold text-[var(--color-text-primary)]">
        Contact information
      </h3>

      <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">
        Choose your preferred way to reach me. I'm always open to
        meaningful conversations and collaboration.
      </p>
    </div>

    <div className="my-8 h-px bg-[var(--color-border)]" />

    {/* Contact methods */}
    <div className="relative space-y-3">
      {contactItems.map((item, index) => {
        const content = (
          <>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-lg text-[var(--color-accent)] shadow-sm transition duration-300 group-hover:border-[var(--color-accent-border)] group-hover:bg-[var(--color-accent)] group-hover:text-white">
              {item.icon}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                {item.label}
              </p>
              <p className="mt-1 break-all text-sm font-medium text-[var(--color-text-primary)] transition group-hover:text-[var(--color-accent)]">
                {item.value}
              </p>
            </div>

            {item.href && (
              <ArrowUpRight
                size={17}
                className="shrink-0 text-[var(--color-text-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-accent)]"
              />
            )}
          </>
        );

        return item.href ? (
          <a
            key={index}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition duration-300 hover:border-[var(--color-accent-border)] hover:bg-white/80 hover:shadow-[0_4px_15px_rgba(13,148,136,0.06)]"
          >
            {content}
          </a>
        ) : (
          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl p-3"
          >
            {content}
          </div>
        );
      })}
    </div>

    {/* Availability card */}
    <div className="relative mt-auto pt-10">
      <div className="rounded-2xl border border-[var(--color-accent-border)] bg-white/70 p-5 shadow-[0_5px_20px_rgba(13,148,136,0.06)] backdrop-blur-sm transition duration-300 hover:shadow-[0_8px_25px_rgba(13,148,136,0.12)]">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-dark)]">
          <CheckCircle2 size={17} />
          Available for opportunities
        </div>

        <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
          Open to interesting projects, collaborations, and
          learning opportunities.
        </p>
      </div>
    </div>
  </div>
</div>


          {/* Contact form */}
          
<div className="lg:col-span-3">
  <form
    ref={form}
    onSubmit={sendEmail}
    className="group relative isolate h-full overflow-hidden rounded-3xl border border-[var(--color-accent-border)] bg-[var(--color-bg-primary)] p-7 shadow-[0_15px_45px_rgba(13,148,136,0.07)] transition-all duration-500 hover:shadow-[0_20px_55px_rgba(13,148,136,0.12)] md:p-10"
  >
    {/* Decorative background */}
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_5%,rgba(13,148,136,0.12),transparent_35%),radial-gradient(circle_at_0%_100%,rgba(45,212,191,0.10),transparent_35%)]" />

    {/* Subtle dot pattern */}
    <div
      className="pointer-events-none absolute right-0 top-0 -z-10 h-52 w-52 opacity-[0.16]"
      style={{
        backgroundImage:
          "radial-gradient(var(--color-accent) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
        maskImage:
          "linear-gradient(to bottom left, black, transparent 85%)",
      }}
    />

    {/* Decorative circle */}
    <div className="pointer-events-none absolute -bottom-24 -right-16 -z-10 h-72 w-72 rounded-full border-[35px] border-[var(--color-accent-light)] opacity-70 transition-transform duration-700 group-hover:scale-110" />

    {/* Form heading */}
    <div className="relative mb-8 flex items-start justify-between gap-4">
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-white/80 px-3 py-1.5 text-xs font-medium text-[var(--color-accent-dark)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          Let's connect
        </div>

        <h3 className="text-2xl font-semibold text-[var(--color-text-primary)]">
          Send me a message
        </h3>

        <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
          Fill in the form below. I'll get back to you soon.
        </p>
      </div>

      <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-accent-border)] bg-white/80 text-[var(--color-accent)] shadow-sm backdrop-blur-sm sm:flex">
        <Send size={22} />
      </div>
    </div>

    {/* Form fields */}
    <div className="relative space-y-6">
      <div>
        <label
          htmlFor="contact-name"
          className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
        >
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder="John Doe"
          required
          className="w-full rounded-xl border border-[var(--color-border)] bg-white/85 px-4 py-3.5 text-sm text-[var(--color-text-primary)] shadow-sm outline-none backdrop-blur-sm transition duration-300 placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-accent-border)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
        >
          Email address
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="john@example.com"
          required
          className="w-full rounded-xl border border-[var(--color-border)] bg-white/85 px-4 py-3.5 text-sm text-[var(--color-text-primary)] shadow-sm outline-none backdrop-blur-sm transition duration-300 placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-accent-border)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
        >
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me about your project or idea..."
          rows="6"
          required
          className="w-full resize-y rounded-xl border border-[var(--color-border)] bg-white/85 px-4 py-3.5 text-sm leading-6 text-[var(--color-text-primary)] shadow-sm outline-none backdrop-blur-sm transition duration-300 placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-accent-border)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
        />
      </div>
    </div>

    {/* Submit button */}
    <button
      type="submit"
      disabled={loading}
      className="group/button relative mt-7 flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[var(--color-accent)] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition duration-300 hover:bg-[var(--color-accent-hover)] hover:shadow-xl hover:shadow-teal-900/15 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/button:translate-x-full" />

      {loading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Sending message...
        </>
      ) : (
        <>
          Send message
          <FaPaperPlane className="transition duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1" />
        </>
      )}
    </button>

    <p className="relative mt-4 text-center text-xs text-[var(--color-text-muted)]">
      Your information will only be used to respond to your message.
    </p>
  </form>
</div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
