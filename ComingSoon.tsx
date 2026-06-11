import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="about" className="px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>About</SectionLabel>
        <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr] md:items-start">
          <p className="text-[11px] uppercase tracking-mood text-ink/35">Natural / quiet / playful</p>
          <div className="reveal max-w-4xl">
            <p className="text-3xl font-normal leading-[1.55] tracking-[-.04em] text-ink sm:text-5xl sm:leading-[1.35]">
              白Tとデニムのように、日常へ自然と溶け込むもの。
              静かな存在感と、小さな遊び心を届けます。
            </p>
            <p className="mt-10 max-w-xl text-sm leading-8 text-ink/55">
              飾りすぎない。けれど、何もないわけではない。ふと触れたシルバーの冷たさや、旅先の古いホテルキーのような記憶を、日常の輪郭にそっと重ねるブランドです。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
