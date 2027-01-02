import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { guides, getGuideBySlug } from "@/data/guides";
import { LiveWhatsAppLink } from "@/components/LiveContact";
import { SITE_URL } from "@/data/siteConfig";
import JsonLd from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide Not Found | Vape Shop Noida",
      description: "Browse practical vape buying and authenticity guides for Noida.",
    };
  }
  const pageUrl = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      url: pageUrl,
      siteName: "Vape Shop Noida",
      locale: "en_IN",
      type: "article",
      images: [
        {
          url: `${SITE_URL}${guide.image}`,
          width: 1200,
          height: 675,
          alt: guide.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.metaDescription,
      images: [`${SITE_URL}${guide.image}`],
    },
  };
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const pageUrl = `${SITE_URL}/guides/${guide.slug}`;
  const otherGuides = guides.filter((g) => g.slug !== guide.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: guide.h1,
        description: guide.metaDescription,
        image: `${SITE_URL}${guide.image}`,
        datePublished: guide.datePublished,
        dateModified: guide.datePublished,
        author: {
          "@type": "Organization",
          name: "Vape Shop Noida",
          url: SITE_URL,
        },
        publisher: {
          "@id": `${SITE_URL}/#store`,
        },
        mainEntityOfPage: pageUrl,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: guide.h1, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <article className="min-h-screen bg-[#f8fafc] py-6 sm:py-10">
      <JsonLd data={articleSchema} />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <div className="relative w-full aspect-[16/9] bg-slate-900">
            <Image
              src={guide.image}
              alt={guide.alt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover opacity-95"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-slate-950/25" />
            <span className={`absolute top-4 left-4 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wide ${guide.categoryColor}`}>
              {guide.category}
            </span>
          </div>

          <div className="p-5 sm:p-8 md:p-10 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-gray-400 flex flex-wrap items-center gap-1.5">
              <Link href="/" className="hover:text-[#325f98]">Home</Link>
              <span>/</span>
              <Link href="/guides" className="hover:text-[#325f98]">Guides</Link>
              <span>/</span>
              <span className="text-gray-800 font-semibold truncate">{guide.category}</span>
            </nav>

            <header className="space-y-3 border-b border-gray-100 pb-5">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-950 tracking-tight leading-tight">
                {guide.h1}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-medium">
                <span>{guide.dateLabel}</span>
                <span>•</span>
                <span>{guide.author}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <FiClock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed pt-1">
                {guide.intro}
              </p>
            </header>

            {guide.highlights && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {guide.highlights.map((h) => (
                  <div key={h.label} className="bg-blue-50/60 border border-blue-100 rounded-2xl p-3">
                    <span className="block text-[10px] font-bold text-[#325f98] uppercase tracking-wider mb-1">
                      {h.label}
                    </span>
                    <span className="text-xs font-bold text-gray-900 leading-snug block">
                      {h.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {guide.comparisonRows && (
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3">Model / Zone</th>
                      <th className="px-4 py-3">Capacity / ETA</th>
                      <th className="px-4 py-3">Highlights</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {guide.comparisonRows.map((row) => (
                      <tr key={row.device}>
                        <td className="px-4 py-3 font-semibold">
                          <Link href={row.href} className="text-[#325f98] hover:underline">
                            {row.device}
                          </Link>
                        </td>
                        <td className="px-4 py-3 font-bold text-emerald-700 whitespace-nowrap">
                          {row.puffs}
                        </td>
                        <td className="px-4 py-3 text-gray-600">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="space-y-6">
              {guide.sections.map((section) => (
                <section key={section.heading} className="space-y-2.5">
                  <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="rounded-2xl bg-linear-to-r from-[#0b192e] to-[#173357] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold">
                  Need 100% Original Stock in Noida Today?
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  30–45 min free discreet delivery • Scratch QR verified • Instant UPI
                </p>
              </div>
              <LiveWhatsAppLink
                text={`Hi Vape Shop Noida, I just read "${guide.h1}" and want to check stock & prices.`}
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full shrink-0 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </LiveWhatsAppLink>
            </div>

            <section className="space-y-3 pt-2 border-t border-gray-100">
              <h2 className="text-lg font-extrabold text-gray-900">Frequently Asked Questions</h2>
              <div className="space-y-2.5">
                {guide.faqs.map((faq) => (
                  <div key={faq.q} className="bg-gray-50 rounded-2xl border border-gray-200/80 p-4">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 flex items-start gap-2">
                      <FiCheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{faq.q}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1.5 pl-6 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-4 border-t border-gray-100">
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                Helpful Next Steps
              </span>
              <div className="flex flex-wrap gap-2">
                {guide.relatedLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white hover:bg-[#325f98] text-gray-700 hover:text-white border border-gray-200 hover:border-[#325f98] transition-colors"
                  >
                    <span>{item.label}</span>
                    <FiArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-gray-900">More Noida Vape Guides</h2>
            <Link href="/guides" className="inline-flex items-center gap-1 text-xs font-bold text-[#325f98] hover:underline">
              <FiArrowLeft className="w-3.5 h-3.5" />
              <span>All Guides</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="p-3.5 rounded-2xl border border-gray-200 hover:border-[#325f98]/50 hover:bg-blue-50/30 transition-colors"
              >
                <span className="text-[10px] font-bold text-[#325f98] uppercase tracking-wider">
                  {g.category}
                </span>
                <h3 className="text-xs font-bold text-gray-900 mt-1 line-clamp-2 leading-snug">
                  {g.h1}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
