import { memo } from "react";
import Image from "next/image";
import { NumberTicker } from "@/hangry/components/number-ticker";
const seed = [
  { label: "Review time saved", value: 32, suffix: "%" },
  { label: "Teams onboarded", value: 8, suffix: "" },
  { label: "Launches", value: 24, suffix: "" },
];
export const CaseStudy = memo(function CaseStudy({
  title = "Rebuilding our launch workflow",
  cover = "/2.webp",
  results = seed,
}: Readonly<{ title?: string; cover?: string; results?: typeof seed }>) {
  return (
    <article className="grid w-full max-w-4xl gap-6">
      <p className="typography-caption">Case study · Studio North</p>
      <h1 className="typography-page-title">{title}</h1>
      <Image
        width={960}
        height={320}
        src={cover}
        alt=""
        className="aspect-3/1 w-full rounded-2xl object-cover"
      />
      <dl className="flex flex-wrap justify-between gap-5">
        {results.map((r) => (
          <div key={r.label} className="flex flex-col-reverse">
            <dt className="typography-caption">{r.label}</dt>
            <dd className="typography-section-title">
              <NumberTicker value={r.value} suffix={r.suffix} />
            </dd>
          </div>
        ))}
      </dl>
      <h2 className="typography-section-title">One shared checklist</h2>
      <p className="typography-body">
        Each release used to involve three spreadsheets. We moved milestones, owners and sign-off
        into a single view so a producer could spot an outstanding review in seconds.
      </p>
    </article>
  );
});
