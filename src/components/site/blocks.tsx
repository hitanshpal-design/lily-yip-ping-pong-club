import { ArrowUpRight, Clock } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b bg-hero">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold uppercase leading-none md:text-6xl">{title}</h1>
        {children ? <div className="mt-5 max-w-3xl text-lg text-muted-foreground">{children}</div> : null}
      </div>
    </section>
  );
}

export function Section({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("mx-auto max-w-6xl px-4 pt-12 md:pt-16", className)}>
      {title ? (
        <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold uppercase md:text-4xl">
          <span className="h-7 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-xl border bg-card p-6 shadow-card", className)}>{children}</div>;
}

export function ExternalButton({
  href,
  children,
  variant = "default",
}: {
  href: string;
  children: ReactNode;
  variant?: "default" | "outline" | "secondary";
}) {
  return (
    <Button asChild variant={variant} className="h-auto min-h-10 whitespace-normal py-2 font-semibold">
      <a href={href} target="_blank" rel="noreferrer">
        {children}
        <ArrowUpRight className="size-4 shrink-0" />
      </a>
    </Button>
  );
}

export function ToBeAdded({ what }: { what: string }) {
  return (
    <p className="mt-4 flex items-start gap-2 rounded-md border border-dashed px-3 py-2 text-sm text-muted-foreground">
      <Clock className="mt-0.5 size-4 shrink-0" />
      <span>{what} — to be added.</span>
    </p>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
