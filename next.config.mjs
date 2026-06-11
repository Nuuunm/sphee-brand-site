import { SectionLabel } from "./SectionLabel";

export function ComingSoon() {
  return (
    <section id="soon" className="px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-ink/10 bg-white/35 px-6 py-16 shadow-2xl shadow-ink/[.04] backdrop-blur sm:px-12 sm:py-24">
        <SectionLabel>Coming soon</SectionLabel>
        <div className="reveal grid gap-12 md:grid-cols-[1fr_.85fr] md:items-end">
          <h2 className="max-w-4xl text-[clamp(3.6rem,11vw,10rem)] font-normal uppercase leading-[.86] tracking-[-.09em]">
            First<br />release<br />soon.
          </h2>
          <div className="max-w-sm md:pb-4">
            <p className="text-2xl leading-relaxed tracking-[-.04em] text-ink sm:text-3xl">
              現在コレクションを準備中です。
            </p>
            <p className="mt-6 text-sm leading-8 text-ink/55">
              最初のリリースを楽しみにお待ちください。Instagramにて、少しずつ世界観をお届けします。
            </p>
            <a href="mailto:hello@example.com" className="mt-10 inline-flex border-b border-ink/30 pb-2 text-[11px] uppercase tracking-mood text-ink transition-opacity hover:opacity-55">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
