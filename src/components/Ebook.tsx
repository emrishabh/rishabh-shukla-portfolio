import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ebook } from "@/lib/content";
import { asset } from "@/lib/site";
import { Reveal, SectionHeading } from "./ui";

export function Ebook() {
  return (
    <section id="ebook" className="relative border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="04"
          label="eBook"
          title={
            <>
              Meta Ads Mastery, <span className="font-serif font-normal italic text-cyan">written and sold by me</span>.
            </>
          }
          intro="A beginner's guide to Facebook and Instagram ads for Indian entrepreneurs. I wrote the book, built the sales page and set up the checkout."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <a
              href={ebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-2xl border border-line bg-panel"
              aria-label="Open the Meta Ads Mastery eBook page (opens in a new tab)"
            >
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="size-2.5 shrink-0 rounded-full bg-white/10" />
                <span className="size-2.5 shrink-0 rounded-full bg-white/10" />
                <span className="size-2.5 shrink-0 rounded-full bg-white/10" />
                <span className="ml-3 truncate font-mono text-xs text-cyan">{ebook.label}</span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={asset("/projects/meta-ads-ebook.jpg")}
                  alt="Meta Ads Mastery sales page with the book cover, format and price"
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </a>
            <p className="mt-3 font-mono text-[11px] text-dim">Screenshot of the live page, captured December 2026.</p>
          </Reveal>

          <Reveal delay={0.05}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {ebook.facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end bg-ink-2 px-4 py-4">
                  <dt className="mt-1.5 text-xs text-muted">{f.label}</dt>
                  <dd className="font-serif text-3xl italic leading-none text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 flex items-center gap-3 text-lg font-medium tracking-tight">
              <BookOpen className="size-5 text-cyan" aria-hidden />
              What the book covers
            </h3>
            <ul className="mt-4 space-y-2.5">
              {ebook.covers.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-fg/85">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-cyan" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
            <a
              href={ebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white"
            >
              View the eBook
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
            Product <span className="font-serif font-normal italic text-cyan">analysis</span>
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            How I approached the eBook as a product, from audience to checkout, and what I would test next.
          </p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {ebook.analysis.map((a) => (
              <div key={a.title} className="bg-ink-2 p-7">
                <dt className="text-lg font-medium tracking-tight">{a.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{a.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
