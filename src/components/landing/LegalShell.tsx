import type { ReactNode } from "react";
import { Header, Footer } from "./Sections";

export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main>
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">
            {updated}
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy-deep sm:text-5xl">
            {title}
          </h1>
          <div className="mt-8 h-px gold-rule" />
          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-muted-foreground">
            {children}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-navy-deep">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}

function Dot() {
  return <span className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-gold" />;
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  );
}
