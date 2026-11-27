import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, FileDown, Mail } from "lucide-react";
import { useLanguage } from "@/components/LanguageSwitcher";
import { Reveal } from "@/components/Reveal";
import { Seo, SITE_URL } from "@/components/Seo";
import { findSku, relatedSkus, skuApplication, skuName, skuPath } from "@/lib/products";
import { productContentFor } from "@/lib/product-content";

export default function ProductPage() {
  const { t, lang } = useLanguage();
  const { categoryId = "", slug = "" } = useParams();
  const match = findSku(categoryId, slug);

  if (!match) return <Navigate to="/products" replace />;
  const { sku, category } = match;
  const related = relatedSkus(category, sku.code);
  // Expanded long-form copy (35 bodies + 32 cert-based spec overviews), reviewed
  // and approved by the owner 2026-11-23. zh shows the approved Chinese text;
  // the other 7 languages use the approved English text (no review for other
  // translations exists, so we do not invent them).
  const content = productContentFor(sku.code, lang);

  const path = skuPath(category, sku);
  // SEO 文案随界面语言走：本地语言搜索（如西语 "mascarilla laríngea"）才能命中本页。
  const description = `${skuName(sku, lang)} (${sku.code}) — Qiantong Global: ${skuApplication(sku, lang)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        {
          "@type": "ListItem",
          position: 3,
          name: t(category.titleKey),
          item: `${SITE_URL}/products/${category.id}`,
        },
        { "@type": "ListItem", position: 4, name: skuName(sku, lang), item: `${SITE_URL}${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: skuName(sku, lang),
      sku: sku.code,
      description: skuApplication(sku, lang),
      category: category.name,
      brand: { "@type": "Brand", name: "Qiantong Global" },
      url: `${SITE_URL}${path}`,
      ...(sku.image ? { image: `${SITE_URL}${sku.image}` } : {}),
    },
  ];

  const mailto = `mailto:${t("cta_email")}?subject=${encodeURIComponent(`Quotation request — ${sku.name} (${sku.code})`)}`;
  const quoteHref = `/?code=${encodeURIComponent(sku.code)}#contact`;

  return (
    <div>
      <Seo
        title={`${skuName(sku, lang)} — ${sku.code}`}
        description={description}
        path={path}
        jsonLd={jsonLd}
      />

      {/* Breadcrumb */}
      <section className="bg-white pt-28 md:pt-32">
        <div className="container-custom">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted-foreground"
          >
            <Link to="/" className="hover:text-foreground transition-colors">
              {t("nav_home")}
            </Link>
            <ChevronRight size={12} className="text-[#B4C2BE]" />
            <Link to="/products" className="hover:text-foreground transition-colors">
              {t("nav_products")}
            </Link>
            <ChevronRight size={12} className="text-[#B4C2BE] hidden sm:block" />
            {/* The category crumb leads to the category landing page
                (/products/<category>/). The old /products#<id> anchors keep
                working for existing links; ScrollManager still honours hashes. */}
            <Link
              to={`/products/${category.id}`}
              className="hidden sm:inline hover:text-foreground transition-colors"
            >
              {t(category.titleKey)}
            </Link>
            <ChevronRight size={12} className="text-[#B4C2BE] hidden sm:block" />
            <span className="text-foreground">{skuName(sku, lang)}</span>
          </nav>
        </div>
      </section>

      {/* Head */}
      <section className="bg-white pt-8 pb-14 md:pt-10 md:pb-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
            <div className="min-w-0 lg:order-2">
              <span className="eyebrow">{t(category.titleKey)}</span>
              <h1 className="h2-section mt-3 max-w-[26ch]">{skuName(sku, lang)}</h1>
              <p className="mt-5 text-[16px] md:text-[17px] text-muted-foreground leading-[1.72] max-w-[62ch]">
                {skuApplication(sku, lang)}
              </p>

              <dl className="mt-8 border-t border-[#E2E8E6] max-w-[30rem]">
                {[
                  { label: t("product_code"), value: sku.code, mono: true },
                  { label: t("product_category"), value: t(category.titleKey) },
                  { label: t("product_cert"), value: sku.cert ?? "CE MDR 2017/745" },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-6 py-3.5 border-b border-[#EDF1F0]"
                  >
                    <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                    <dd
                      className={`text-[13.5px] text-foreground text-right ${
                        fact.mono ? "font-mono tabular-nums tracking-[0.02em]" : "font-medium"
                      }`}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {sku.certNote && (
                <p className="mt-2 max-w-[30rem] text-[11.5px] leading-[1.6] text-muted-foreground">
                  * {lang === "zh" && sku.certNoteZh ? sku.certNoteZh : sku.certNote}
                </p>
              )}

              {/* Every quote request now lands in the one form, carrying the
                  product code so the buyer never has to retype it. Email stays
                  as a secondary route for people who prefer their own client. */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  to={quoteHref}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white text-[13.5px] font-semibold rounded-sm hover:bg-[#00594F] transition-colors"
                >
                  {t("request_quote")}
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-[#D2DBD8] text-foreground text-[13.5px] font-medium rounded-sm hover:bg-[#F5F9F8] transition-colors"
                >
                  {t("product_back")}
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="/qiantong-global-catalogue-2026.pdf"
                  download="Qiantong-Global-Catalogue-2026.pdf"
                  className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-primary"
                >
                  <FileDown size={14} className="shrink-0" />
                  {t("catalogue_dl")}
                  <span className="font-mono text-[11px] tracking-[0.06em]">· {t("catalogue_meta")}</span>
                </a>
                <a
                  href={mailto}
                  className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail size={14} className="shrink-0" />
                  {t("cta_email")}
                </a>
              </div>
            </div>

            {/* Product plate: real single-SKU photos from the 2026 catalogue
                wherever they exist. SKUs without one keep the code plate, so
                the page never borrows a category photo that would misrepresent
                a specific product. The plate layout stays identical either way.
                Owner-supplied cut-outs are on pure white, so the plate is white
                too; transparent catalogue shots blend into it just as well. */}
            <div className="lg:order-1 lg:sticky lg:top-24">
              <div className="relative bg-white rounded-t-sm overflow-hidden aspect-[4/3] flex items-center justify-center ring-1 ring-inset ring-[#E9E7DF]">
                {sku.image ? (
                  <img
                    src={sku.image}
                    alt={skuName(sku, lang)}
                    width={sku.imageW}
                    height={sku.imageH}
                    className="w-[86%] h-[86%] object-contain object-center"
                  />
                ) : (
                  <span className="font-mono text-[1.5rem] md:text-[1.75rem] text-[#0B2F2A]/85 tracking-[0.04em] tabular-nums">
                    {sku.code}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 bg-[#0B2F2A] rounded-b-sm px-5 py-3.5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-white/[0.5] uppercase">
                  {t("product_catalogue")}
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-white/[0.75] tabular-nums">
                  {sku.code} · {category.no}
                </span>
              </div>
              <p className="mt-3 text-[12px] text-muted-foreground leading-[1.6]">
                {t("product_spec_note")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Long-form product copy — approved 2026-11-23. Each SKU gets a 3-paragraph
          body; the 32 SKUs with cert-based evidence also get a short range-only
          spec overview. Specs are ranges, never model numbers / cert IDs. */}
      {content && (
        <section className="bg-white py-12 md:py-16">
          <div className="container-custom">
            <div className="max-w-[62ch]">
              {content.bodyEn.map((para, i) => (
                <p
                  key={i}
                  className="mt-5 first:mt-0 text-[15px] md:text-[15.5px] text-muted-foreground leading-[1.8]"
                >
                  {lang === "zh" ? content.bodyZh[i] : para}
                </p>
              ))}
              {content.specEn.length > 0 && (
                <div className="mt-8 border-t border-[#E2E8E6] pt-6">
                  <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-primary">
                    {lang === "zh" ? "规格概述" : "Range overview"}
                  </h2>
                  <p className="mt-3 text-[14.5px] text-muted-foreground leading-[1.75]">
                    {lang === "zh" ? content.specZh[0] : content.specEn[0]}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Ordering notes */}
      <section className="bg-[#F7F9F8] py-14 md:py-16">
        <div className="container-custom">
          <Reveal>
            <h2 className="h3-card">{t("product_notes_title")}</h2>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[t("product_note_1"), t("product_note_2"), t("product_note_3")].map((note) => (
                <li key={note} className="border-t border-[#D9E2DF] pt-4">
                  <p className="text-[14px] text-muted-foreground leading-[1.7]">{note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-custom">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="h3-card">{t("product_related")}</h2>
              <Link
                to="/products"
                className="text-[13px] font-semibold text-primary hover:underline underline-offset-4"
              >
                {t("product_back")}
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.code}
                  to={skuPath(category, item)}
                  className="group border border-[#E2E8E6] rounded-sm p-5 hover:border-[#C3D3CE] hover:bg-[#FAFCFB] transition-colors"
                >
                  <div className="font-mono text-[11px] text-[#0A5B51]/85 tabular-nums">{item.code}</div>
                  <div className="mt-2 text-[14.5px] font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
                    {skuName(item, lang)}
                  </div>
                  <p className="mt-2 text-[12.5px] text-muted-foreground leading-[1.6] line-clamp-3">
                    {skuApplication(item, lang)}
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
