import type { LegalDoc } from "@/lib/legal-content";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <section className="w-full px-5 md:px-8 xl:px-[56px] 2xl:px-[80px] pt-[120px] md:pt-[170px] pb-[80px]">
      <div className="max-w-[860px]">
        <div className="mb-[18px] h-[3px] w-[72px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
        <h1 className="font-manrope text-[36px] sm:text-[48px] xl:text-[64px] font-light uppercase leading-[110%] text-white">
          {doc.title}
        </h1>
        <p className="mt-[12px] font-montserrat text-[13px] font-light text-[#9a9a9a]">{doc.updated}</p>
        <p className="mt-[28px] font-montserrat text-[15px] md:text-[17px] font-light leading-[160%] text-white/90">
          {doc.intro}
        </p>
        <div className="mt-[40px] flex flex-col gap-[32px]">
          {doc.sections.map((s) => (
            <div key={s.h} className="border-t border-white/10 pt-[24px]">
              <h2 className="font-manrope text-[20px] md:text-[24px] font-light uppercase leading-[120%] text-white">
                {s.h}
              </h2>
              {s.p?.map((t) => (
                <p key={t} className="mt-[12px] font-montserrat text-[14px] md:text-[15px] font-light leading-[165%] text-white/80">
                  {t}
                </p>
              ))}
              {s.list && (
                <ul className="mt-[12px] flex flex-col gap-[8px]">
                  {s.list.map((t) => (
                    <li key={t} className="relative pl-[20px] font-montserrat text-[14px] md:text-[15px] font-light leading-[165%] text-white/80 before:absolute before:left-0 before:top-[10px] before:h-[6px] before:w-[6px] before:bg-[#ff2b1f]">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
