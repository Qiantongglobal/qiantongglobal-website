import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Seo, SITE_URL } from "@/components/Seo";
import { useLanguage } from "@/components/LanguageSwitcher";
import { Reveal } from "@/components/Reveal";

/**
 * Standalone About page. The home page keeps its own About section as a
 * conversion block; this route exists so search engines and buyers who were
 * sent a direct link get a full page rather than a mid-page anchor.
 *
 * All copy comes from the owner-approved draft (2026-12-02) and reuses the
 * site's existing claims: 7+3 years of team experience, Changyuan, 30+
 * partner factories, five product directions, the three working principles,
 * and the neutral documentation statement. No legal entity, no price, no
 * specification and no product-specific OEM promise.
 */
export default function AboutPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <Seo
        title={t("abt_seo_title")}
        description={t("abt_seo_desc")}
        path="/about"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: t("about_title"),
          description: t("abt_seo_desc"),
          inLanguage: lang,
          url: `${SITE_URL}/about`,
          mainEntity: {
            "@type": "Organization",
            name: "Qiantong Global",
            url: SITE_URL,
            email: "info@qiantongglobal.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Changyuan",
              addressRegion: "Henan",
              addressCountry: "CN",
            },
          },
        }}
      />

      {/* Page head */}
      <header className="border-b border-[#E4EBE8] bg-[#F7FAF9]">
        <div className="container-custom pt-28 md:pt-36 pb-12 md:pb-16">
          <div className="index-row">
            <span className="index-no">01</span>
            <span className="index-rule" />
            <span className="eyebrow">{t("abt_eyebrow")}</span>
          </div>

          <h1 className="mt-6 max-w-[24ch] font-display text-[2rem] md:text-[3.1rem] leading-[1.14] tracking-[-0.025em] text-foreground [text-wrap:balance]">
            {t("about_title")}
          </h1>

          <p className="mt-6 max-w-[64ch] text-[16px] md:text-[17px] leading-[1.8] text-foreground/85 [text-wrap:pretty]">
            {t("abt_lead")}
          </p>
        </div>
      </header>

      <div className="container-custom py-14 md:py-20">
        <div className="mx-auto max-w-[68rem]">
          {/* 1 — where / what */}
          <Reveal>
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
              <h2 className="font-display text-[1.42rem] md:text-[1.7rem] leading-[1.3] tracking-[-0.015em] text-foreground lg:pt-1">
                {t("abt_s1_title")}
              </h2>
              <p className="max-w-[62ch] text-[15.5px] md:text-[16px] leading-[1.85] text-foreground/85 [text-wrap:pretty]">
                {t("abt_s1_p")}
              </p>
            </section>
          </Reveal>

          {/* 2 — how we work: the three site-wide advantages, reused verbatim */}
          <Reveal>
            <section className="mt-14 border-t border-[#E1E8E5] pt-12 md:mt-16 md:pt-14 grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
              <h2 className="font-display text-[1.42rem] md:text-[1.7rem] leading-[1.3] tracking-[-0.015em] text-foreground lg:pt-1">
                {t("abt_s2_title")}
              </h2>
              <div>
                {[
                  { no: "01", title: "feat1_title", desc: "feat1_desc" },
                  { no: "02", title: "feat2_title", desc: "feat2_desc" },
                  { no: "03", title: "feat3_title", desc: "feat3_desc" },
                ].map((step) => (
                  <div key={step.no} className="flex gap-5 border-b border-[#E1E8E5] py-5 first:pt-0 last:border-0">
                    <span className="mt-1 w-6 shrink-0 font-mono text-[11px] tracking-[0.1em] text-[#8F6519] tnum">
                      {step.no}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold text-foreground">{t(step.title)}</h3>
                      <p className="mt-2 max-w-[60ch] text-[14.5px] leading-[1.75] text-muted-foreground [text-wrap:pretty]">
                        {t(step.desc)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 3 — documents & compliance */}
          <Reveal>
            <section className="mt-14 border-t border-[#E1E8E5] pt-12 md:mt-16 md:pt-14 grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
              <h2 className="font-display text-[1.42rem] md:text-[1.7rem] leading-[1.3] tracking-[-0.015em] text-foreground lg:pt-1">
                {t("abt_s3_title")}
              </h2>
              <p className="max-w-[62ch] text-[15.5px] md:text-[16px] leading-[1.85] text-foreground/85 [text-wrap:pretty]">
                {t("abt_s3_p")}
              </p>
            </section>
          </Reveal>

          {/* 4 — who we serve */}
          <Reveal>
            <section className="mt-14 border-t border-[#E1E8E5] pt-12 md:mt-16 md:pt-14 grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
              <h2 className="font-display text-[1.42rem] md:text-[1.7rem] leading-[1.3] tracking-[-0.015em] text-foreground lg:pt-1">
                {t("abt_s4_title")}
              </h2>
              <p className="max-w-[62ch] text-[15.5px] md:text-[16px] leading-[1.85] text-foreground/85 [text-wrap:pretty]">
                {t("abt_s4_p")}
              </p>
            </section>
          </Reveal>

          <div className="mt-14 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-[#E1E8E5] pt-9">
            <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
              {t("abt_cta_products")}
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="btn-outline inline-flex items-center justify-center gap-2">
              {t("abt_cta_contact")}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
