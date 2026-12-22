import Link from "next/link";

type Props = {
  title: string;
  description: string;
  backLabel: string;
  href: string;
};

export function NotFoundContent({
  title,
  description,
  backLabel,
  href,
}: Props) {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-card border border-border bg-surface p-6 shadow-card sm:p-10">
        <h1 className="text-display font-semibold">{title}</h1>
        <p className="mt-4 text-body text-muted">{description}</p>
        <Link
          href={href}
          className="mt-6 inline-flex min-h-11 items-center rounded-control bg-primary px-4 text-body font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {backLabel}
        </Link>
      </div>
    </main>
  );
}
