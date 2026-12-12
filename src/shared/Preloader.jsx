
import { useEffect, useState } from "react";
import { Code2, Terminal } from "lucide-react";
import logo from "../assets/logo.png";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let progressInterval;
    let loadTimeout;
    let exitTimeout;

    const startLoading = () => {
      const startTime = Date.now();
      const minimumDuration = 2000;

      progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const nextProgress = Math.min(
          90,
          Math.floor((elapsed / minimumDuration) * 90)
        );

        setProgress(nextProgress);
      }, 30);

      const handleLoad = () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, minimumDuration - elapsed);

        loadTimeout = setTimeout(() => {
          clearInterval(progressInterval);
          setProgress(100);
          setIsExiting(true);

          exitTimeout = setTimeout(() => {
            setIsLoading(false);
          }, 5000);
        }, remaining);
      };

      if (document.readyState === "complete") {
        handleLoad();
      } else {
        window.addEventListener("load", handleLoad, { once: true });
      }

      return () => {
        window.removeEventListener("load", handleLoad);
      };
    };

    const cleanupLoadListener = startLoading();

    return () => {
      cleanupLoadListener?.();
      clearInterval(progressInterval);
      clearTimeout(loadTimeout);
      clearTimeout(exitTimeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`preloader-overlay fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--color-bg-primary)] ${
        isExiting ? "preloader-exit" : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
      aria-live="polite"
    >
      <div className="w-full max-w-sm px-8">
        {/* Brand */}
        <div className="mb-12 flex items-center justify-center gap-3">
          <img src={logo} alt="MMunim" className="w-9 h-9 object-contain" />

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
              MUNIM<span className="text-[var(--color-accent)]">.</span>
            </h1>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
              Developer Portfolio
            </p>
          </div>
        </div>

        {/* Main Loader */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[var(--color-accent-border)]" />

          <div className="absolute inset-2 animate-spin rounded-full border-[3px] border-[var(--color-accent-light)] border-t-[var(--color-accent)]" />

          <div className="absolute inset-5 rounded-full bg-[var(--color-bg-secondary)]" />

          <img
            src={logo}
            alt="Munim Logo"
            className="relative z-10 h-12 w-12 object-contain"
          />

          <span className="absolute -right-1 top-3 h-3 w-3 rounded-full border-2 border-white bg-[var(--color-accent)]" />
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Terminal
              size={14}
              className="text-[var(--color-accent)]"
            />
            <p className="font-mono text-xs text-[var(--color-text-secondary)]">
              Initializing portfolio...
            </p>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-bg-muted)]">
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
              LOADING EXPERIENCE
            </span>

            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent)]">
              {progress}%
            </span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-14 text-center font-mono text-[10px] tracking-wide text-[var(--color-text-muted)]">
          Designed & built with curiosity.
        </p>
      </div>
    </div>
  );
};

export default Preloader;
