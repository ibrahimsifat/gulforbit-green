import { HOME_V1 as H } from "@/content/home";
import type { Locale } from "@/lib/i18n";
import { DripLine } from "./DripLine";
import { IconBoq, IconCameraLeaf, IconClipboardCheck, IconTag, IconTruckTree } from "./icons";

const FLOW_ICONS = { boq: IconBoq, tag: IconTag, camera: IconCameraLeaf, truck: IconTruckTree, clipboard: IconClipboardCheck } as const;

/** The five-step drip-line process (home, service pages, quote page). */
export function ProcessTimeline({ locale, headingLevel = "h3" }: { locale: Locale; headingLevel?: "h3" | "h4" }) {
  const Hn = headingLevel;
  return (
    <div className="relative">
      <DripLine className="absolute inset-x-0 top-[34px] hidden lg:block" />
      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
        {H.flow.map((st, i) => {
          const Icon = FLOW_ICONS[st.icon as keyof typeof FLOW_ICONS];
          return (
            <li key={st.t.en} className="relative flex gap-4 lg:block" data-reveal style={{ ["--i" as string]: i }}>
              <span className="relative z-10 grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border-2 border-sap-500 bg-sand-100 text-sap-600">
                <Icon className="h-8 w-8" />
                <span className="num absolute -end-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-forest-900 text-xs font-bold text-white">{i + 1}</span>
              </span>
              {i < H.flow.length - 1 && <span className="absolute start-[33px] top-[72px] h-[calc(100%-36px)] border-s-2 border-dotted border-sap-500/60 lg:hidden" aria-hidden />}
              <div className="lg:mt-5">
                <Hn className="font-display text-lg font-semibold">{st.t[locale]}</Hn>
                <p className="mt-1.5 text-sm text-bark-700">{st.s[locale]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
