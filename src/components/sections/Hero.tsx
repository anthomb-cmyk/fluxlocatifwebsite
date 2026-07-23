"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { DashboardMockup } from "@/components/ui/dashboard-mockup";

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="hero"
      className="relative bg-white pt-20 pb-9 md:min-h-[125vh] md:pt-28 md:pb-0 lg:min-h-[135vh]"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#fbfdff_36%,#f7faff_100%)]" />
        <div className="absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(circle_at_center,transparent_24%,black_82%)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(110,140,190,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(110,140,190,0.08)_1px,transparent_1px)] bg-[size:58px_58px]" />
        </div>
        <div className="absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),transparent_75%)]" />
        {/* Ambient glows: full stack on sm+, trimmed + lighter blur on mobile to keep scroll paint cheap */}
        <div className="absolute left-[-18%] top-[18%] h-[22rem] w-[22rem] rounded-full bg-blue-200/25 blur-[70px] sm:h-[30rem] sm:w-[30rem] sm:blur-[130px]" />
        <div className="absolute right-[-18%] top-[18%] hidden h-[30rem] w-[30rem] rounded-full bg-blue-200/22 blur-[130px] sm:block" />
        <div className="absolute left-[-12%] bottom-[-14%] hidden h-[26rem] w-[42rem] rounded-full bg-blue-300/18 blur-[125px] sm:block" />
        <div className="absolute right-[-12%] bottom-[-14%] hidden h-[26rem] w-[42rem] rounded-full bg-blue-300/18 blur-[125px] sm:block" />
        <div className="absolute bottom-0 left-0 hidden h-[360px] w-[42%] opacity-40 [mask-image:linear-gradient(to_top,black,transparent)] sm:block">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(152deg,rgba(120,150,210,0.18)_0px,rgba(120,150,210,0.18)_1px,transparent_1px,transparent_24px)]" />
        </div>
        <div className="absolute bottom-0 right-0 hidden h-[360px] w-[42%] opacity-40 [mask-image:linear-gradient(to_top,black,transparent)] sm:block">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(28deg,rgba(120,150,210,0.18)_0px,rgba(120,150,210,0.18)_1px,transparent_1px,transparent_24px)]" />
        </div>
        <div className="absolute left-1/2 top-[42%] hidden h-[13rem] w-[34rem] -translate-x-1/2 rounded-full bg-white/90 blur-[85px] sm:block" />
        <div className="absolute left-1/2 bottom-[10%] h-[15rem] w-[38rem] -translate-x-1/2 rounded-full bg-blue-200/18 blur-[70px] sm:h-[20rem] sm:w-[58rem] sm:blur-[120px]" />
        <div className="absolute left-1/2 bottom-[4%] hidden h-[15rem] w-[42rem] -translate-x-1/2 rounded-full bg-white/90 blur-[72px] sm:block" />
      </div>

      <div className="container relative z-10 mx-auto px-6" style={{ position: "relative", zIndex: 10, overflow: "visible" }}>
        <div className="mx-auto max-w-[72rem] text-center">
          <div className="reveal-animation reveal-title inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/88 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary shadow-[0_14px_34px_rgba(15,23,42,0.06)] backdrop-blur-md font-body sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.24em]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("SERVICE LOCATIF EXTERNALISÉ", "OUTSOURCED LEASING SERVICE")}</span>
          </div>

          <h1 className="scroll-blur-in mx-auto mt-5 w-full max-w-[22rem] px-2 text-balance text-[2rem] font-medium leading-[1.08] tracking-[-0.045em] text-slate-950 sm:mt-7 sm:max-w-[32rem] sm:px-0 sm:text-[2.8rem] md:text-[3.5rem] lg:text-[4rem] font-headline">
            {t("On répond, on trie, on structure.", "We respond, we sort, we structure.")}
          </h1>

          <p className="reveal-animation reveal-title mx-auto mt-4 max-w-[21rem] text-pretty text-[15.5px] leading-[1.65] text-slate-500 sm:mt-6 sm:max-w-[28rem] sm:text-[19px] sm:leading-9 font-body">
            Moins de temps perdu sur les messages et plus de clarté dans le traitement des dossiers.
          </p>

          <div className="reveal-animation reveal-title mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-blue-500 to-blue-600 px-6 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(59,130,246,0.24)] transition duration-300 hover:scale-[1.01] hover:shadow-[0_20px_46px_rgba(59,130,246,0.3)] sm:h-14 sm:w-auto sm:px-8 sm:text-base font-body"
            >
              Démarrer le service
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-slate-200 bg-white/92 px-6 text-[15px] font-medium text-slate-700 shadow-[0_10px_26px_rgba(15,23,42,0.05)] backdrop-blur-sm transition duration-300 hover:bg-white hover:shadow-[0_14px_36px_rgba(15,23,42,0.08)] sm:h-14 sm:w-auto sm:px-8 sm:text-base font-body"
            >
              Réserver un appel
            </Link>
          </div>

        </div>

        <div
          id="hero-mockup"
          className="reveal-animation reveal-mockup relative mx-auto w-full max-w-[26.5rem] px-0 sm:max-w-[1160px] sm:px-1 md:px-4"
          style={{ marginTop: '2rem' }}
        >
          <div className="relative" style={{ paddingTop: '40px' }}>

            {/* Back placeholder card - narrowest, sticks up the most */}
            <div
              className="absolute left-6 right-6 top-0 h-full rounded-[18px] border border-slate-300/50 bg-gradient-to-b from-slate-100 to-slate-50 shadow-[0_2px_8px_rgba(0,0,0,0.04)] sm:left-12 sm:right-12 sm:rounded-[24px] md:left-16 md:right-16 md:rounded-[28px]"
              style={{ transform: 'translateY(-34px)', zIndex: 1, opacity: 0.5 }}
            >
              <div className="h-6 rounded-t-[18px] bg-slate-200/60 sm:h-9 sm:rounded-t-[24px] md:h-11 md:rounded-t-[28px]" />
            </div>

            {/* Middle placeholder card */}
            <div
              className="absolute left-3 right-3 top-0 h-full rounded-[20px] border border-slate-200/70 bg-gradient-to-b from-white to-slate-50/90 shadow-[0_4px_12px_rgba(0,0,0,0.05)] sm:left-6 sm:right-6 sm:rounded-[26px] md:left-8 md:right-8 md:rounded-[32px]"
              style={{ transform: 'translateY(-18px)', zIndex: 2, opacity: 0.75 }}
            >
              <div className="h-6 rounded-t-[20px] border-b border-slate-100 bg-slate-50/90 sm:h-9 sm:rounded-t-[26px] md:h-11 md:rounded-t-[32px]" />
            </div>

            {/* Front card - real dashboard */}
            <div
              className="relative overflow-hidden rounded-[24px] border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,250,252,0.9))] p-[3px] shadow-[0_28px_70px_rgba(15,23,42,0.10)] backdrop-blur-sm sm:rounded-[30px] md:rounded-[36px] md:p-3"
              style={{ zIndex: 3 }}
            >
              <div className="pointer-events-none absolute inset-0 rounded-[36px] ring-1 ring-slate-200/70" />
              <div className="relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white sm:rounded-[30px]">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.46),transparent_28%)]" />
                <div className="relative aspect-[1.08/1] w-full overflow-hidden sm:aspect-[1.24/1] md:aspect-[16/9]">
                  <DashboardMockup />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
