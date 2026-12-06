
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
        "service_gnqik3t",
        "template_8ddilyn",
        form.current,
        "RaoYyjQ-t5KstnekQ"
      )
      .then(
        () => {
          setLoading(false);
          Swal.fire({
            icon: "success",
            title: "Message Sent!",
            text: "Your message has been sent successfully.",
            confirmButtonColor: "#0D9488",
          });
          form.current.reset();
        },
        (error) => {
          setLoading(false);
          Swal.fire({
            icon: "error",
            title: "Failed to Send",
            text: "Something went wrong. Please try again.",
            confirmButtonColor: "#DC2626",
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
            <div className="flex h-full flex-col rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-7 md:p-9">
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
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

              <div className="space-y-3">
                {contactItems.map((item, index) => {
                  const content = (
                    <>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-[var(--color-accent)] shadow-sm transition duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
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
                      className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition duration-300 hover:border-[var(--color-border)] hover:bg-white"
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

              <div className="mt-auto pt-10">
                <div className="rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-accent-light)] p-5">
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
              className="h-full rounded-3xl border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-soft)] md:p-10"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--color-text-primary)]">
                    Send me a message
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Fill in the form below. I'll get back to you soon.
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)] sm:flex">
                  <Send size={21} />
                </div>
              </div>

              <div className="space-y-6">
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
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-3.5 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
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
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-3.5 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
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
                    className="w-full resize-y rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-3.5 text-sm leading-6 text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[var(--color-accent-light)]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[var(--color-accent-hover)] hover:shadow-lg hover:shadow-teal-900/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <FaPaperPlane className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-[var(--color-text-muted)]">
                Your information will only be used to respond to your message.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-center text-xs text-[var(--color-text-muted)] sm:flex-row sm:text-left">
          <p>Have a great idea? Let's build something meaningful.</p>
          <p className="font-mono">Dhaka, Bangladesh · 2026</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
