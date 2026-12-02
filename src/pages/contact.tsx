import { Link } from "react-router-dom";
import { Mail, MessageCircle, Clock, MapPin, ExternalLink } from "lucide-react";
import { Seo, SITE_URL } from "@/components/Seo";
import { useLanguage } from "@/components/LanguageSwitcher";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "./index";

/**
 * Standalone Contact page. Contact channels are exactly the ones already
 * published on the home page and footer — info@, the +852 WhatsApp, the
 * Facebook page, 24-hour response and Changyuan. No jason@ or extra phone
 * number is exposed anywhere, and the form is the existing ContactForm with
 * no new fields.
 */
export default function ContactPage() {
  const { t, lang } = useLanguage();

  const channels = [
    { icon: Mail, label: "contact_email", value: "info@qiantongglobal.com", href: "mailto:info@qiantongglobal.com" },
    { icon: MessageCircle, label: "contact_whatsapp", value: "+852 5709 8985", href: "https://wa.me/85257098985" },
    { icon: Clock, label: "contact_response", value: "contact_response_val" },
    { icon: MapPin, label: "contact_location", value: "contact_location_val" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Seo
        title={t("ctp_seo_title")}
        description={t("ctp_seo_desc")}
        path="/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: t("contact_title"),
          description: t("ctp_seo_desc"),
          inLanguage: lang,
          url: `${SITE_URL}/contact`,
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

      <header className="border-b border-[#E4EBE8] bg-[#F7FAF9]">
        <div className="container-custom pt-28 md:pt-36 pb-12 md:pb-16">
          <div className="index-row">
            <span className="index-no">02</span>
            <span className="index-rule" />
            <span className="eyebrow">{t("ctp_eyebrow")}</span>
          </div>

          <h1 className="mt-6 max-w-[22ch] font-display text-[2rem] md:text-[3.1rem] leading-[1.14] tracking-[-0.025em] text-foreground [text-wrap:balance]">
            {t("contact_title")}
          </h1>

          <p className="mt-6 max-w-[64ch] text-[16px] md:text-[17px] leading-[1.8] text-foreground/85 [text-wrap:pretty]">
            {t("ctp_lead")}
          </p>
        </div>
      </header>

      <div className="container-custom py-14 md:py-20">
        <div className="mx-auto grid max-w-[78rem] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* Left: channels + self-selection guidance */}
          <Reveal>
            <div className="min-w-0">
              <h2 className="meta-label">{t("contact_get")}</h2>

              <ul className="mt-5 border-t border-[#E2E8E6]">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <li key={ch.label} className="flex items-start gap-4 border-b border-[#E2E8E6] py-4">
                      <Icon size={17} strokeWidth={1.5} className="mt-[3px] shrink-0 text-[#0A5B51]/60" />
                      <div className="min-w-0">
                        <div className="text-[12.5px] uppercase tracking-[0.09em] text-[#5F716D]">{t(ch.label)}</div>
                        <div className="mt-1 text-[15px] text-foreground">
                          {ch.href ? (
                            <a
                              href={ch.href}
                              target={ch.href.startsWith("http") ? "_blank" : undefined}
                              rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="hover:text-primary transition-colors"
                            >
                              {ch.value.startsWith("contact_") ? t(ch.value) : ch.value}
                            </a>
                          ) : t(ch.value)}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/85257098985"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#0E6B4A]/35 px-5 py-3 text-[14.5px] font-semibold text-[#0E6B4A] transition-colors hover:bg-[#0E6B4A] hover:text-white"
                >
                  <MessageCircle size={17} />
                  {t("contact_whatsapp_btn")}
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61589986566230"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#DCE5E1] px-5 py-3 text-[14.5px] font-semibold text-foreground transition-colors hover:border-[#B9CFC9]"
                >
                  <ExternalLink size={16} />
                  {t("footer_facebook")}
                </a>
              </div>

              <div className="mt-12 border-t border-[#E1E8E5] pt-8">
                <h2 className="meta-label">{t("ctp_when_title")}</h2>
                <ol className="mt-5 space-y-6">
                  {[
                    { no: "01", title: "ctp_when1_title", desc: "ctp_when1_desc" },
                    { no: "02", title: "ctp_when2_title", desc: "ctp_when2_desc" },
                    { no: "03", title: "ctp_when3_title", desc: "ctp_when3_desc" },
                  ].map((item) => (
                    <li key={item.no} className="flex gap-4">
                      <span className="mt-[3px] w-6 shrink-0 font-mono text-[11px] tracking-[0.1em] text-[#8F6519] tnum">
                        {item.no}
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-foreground">{t(item.title)}</h3>
                        <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.7] text-muted-foreground">
                          {t(item.desc)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-10 max-w-[54ch] border-l-2 border-[#8F6519] bg-[#F7FAF9] px-5 py-4 text-[13.5px] leading-[1.7] text-foreground/80">
                {t("ctp_note")}
              </p>
            </div>
          </Reveal>

          {/* Right: existing form, unchanged fields */}
          <Reveal className="reveal-right">
            <div className="min-w-0">
              <ContactForm />
              <p className="mt-4 text-[13px] leading-[1.6] text-[#5F716D]">
                <Link to="/privacy" className="underline decoration-[#C9A96A]/70 underline-offset-[4px] hover:text-primary">
                  {t("cookie_link")}
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
