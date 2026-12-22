"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useId, useSyncExternalStore } from "react";

const choices = ["light", "dark", "system"] as const;

// The client snapshot becomes available after hydration; it needs no event source.
const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

function ThemeIcon({ theme }: { theme: (typeof choices)[number] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 shrink-0"
    >
      {theme === "light" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </>
      )}
      {theme === "dark" && (
        <path d="M20.5 13.3A8.5 8.5 0 0 1 10.7 3.5a8.5 8.5 0 1 0 9.8 9.8Z" />
      )}
      {theme === "system" && (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8m-4-4v4" />
        </>
      )}
    </svg>
  );
}

export function ThemePicker() {
  const t = useTranslations("appearance");
  const { theme, setTheme } = useTheme();
  const id = useId();
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot,
  );

  return (
    <fieldset aria-describedby={`${id}-description`}>
      <legend className="text-h3 font-semibold">{t("title")}</legend>
      <p id={`${id}-description`} className="mt-2 text-body text-muted">
        {t("description")}
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {choices.map((choice) => (
          <label
            key={choice}
            className="flex min-h-24 cursor-pointer flex-col justify-between gap-3 rounded-control border border-border bg-surface p-3 text-text transition-colors duration-150 has-checked:border-primary has-checked:bg-primary-soft has-checked:text-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary motion-reduce:transition-none sm:p-4"
          >
            <span className="flex items-center justify-between gap-2">
              <ThemeIcon theme={choice} />
              <input
                type="radio"
                name={`${id}-theme`}
                value={choice}
                checked={hydrated && theme === choice}
                disabled={!hydrated}
                onChange={() => setTheme(choice)}
                className="size-4 shrink-0 accent-primary"
              />
            </span>
            <span className="text-small font-semibold">{t(choice)}</span>
          </label>
        ))}
      </div>

      <p className="mt-4 text-small text-muted">{t("saved")}</p>
    </fieldset>
  );
}
