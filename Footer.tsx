import { SectionLabel } from "./SectionLabel";

const cards = [
  { label: "silver", className: "md:col-span-4 h-72 md:h-[30rem] bg-[radial-gradient(circle_at_35%_30%,#ffffff,transparent_28%),linear-gradient(135deg,#d8d8d4,#f7f6f2_52%,#a8a8a3)]" },
  { label: "motel key", className: "md:col-span-3 h-60 md:h-80 bg-fog" },
  { label: "night air", className: "md:col-span-5 h-80 md:h-[34rem] bg-[radial-gradient(circle_at_72%_22%,rgba(255,255,255,.8)_0_2px,transparent_3px),linear-gradient(160deg,#151515,#3d4147_48%,#dce7ee)]" },
  { label: "cloud", className: "md:col-span-5 h-64 md:h-96 bg-[radial-gradient(circle_at_30%_52%,rgba(255,255,255,.9),transparent_24%),radial-gradient(circle_at_54%_45%,rgba(255,255,255,.65),transparent_20%),linear-gradient(180deg,#dce7ee,#f8f7f4)]" },
  { label: "white tee / denim", className: "md:col-span-7 h-72 md:h-[28rem] bg-[linear-gradient(90deg,#f8f7f4_0_48%,#c7d0d8_48%_52%,#1f2933_52%_100%)]" }
];

export function Mood() {
  return (
    <section id="mood" className="overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Mood board</SectionLabel>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {cards.map((card, index) => (
            <article key={card.label} className={`reveal relative overflow-hidden rounded-[1.7rem] border border-ink/10 shadow-2xl shadow-ink/[.04] ${card.className}`} style={{ animationDelay: `${index * 80}ms` }}>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(20,20,20,.16))]" />
              <p className="absolute bottom-5 left-5 text-[10px] uppercase tracking-mood text-white/80 mix-blend-difference">
                {card.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
