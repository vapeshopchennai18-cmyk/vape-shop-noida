import Link from "next/link";
import Image from "next/image";
import { FiClock, FiArrowRight, FiBookOpen } from "react-icons/fi";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/data/siteConfig";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = {
  title: "Vape Guides & Noida Buyer Insights | Vape Shop Noida",
  description:
    "Read verified 2027 vaping guides: best disposable vapes in Noida, scratch QR fake vs original checks, IQOS TEREA flavors, and sector delivery times.",
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
  openGraph: {
    title: "Vape Guides & Noida Buyer Insights | Vape Shop Noida",
    description:
      "Authenticity verification steps, 2027 disposable vape comparisons, IQOS TEREA flavor guides, and Noida express delivery timings.",
    url: `${SITE_URL}/guides`,
    siteName: "Vape Shop Noida",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/herobanner/banner3.webp`,
        width: 1600,
        height: 658,
        alt: "Vape Shop Noida Buyer Guides & Insights",
      },
    ],
  },
};

export default function GuidesHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/guides#webpage`,
        url: `${SITE_URL}/guides`,
        name: "Vape Guides & Noida Buyer Insights",
        description:
          "Curated buying guides, QR authenticity checklists, flavor comparisons, and express delivery timelines for Noida buyers.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          ],
        },
      },
      {
        "@type": "ItemList",
        name: "Vape Shop Noida Guides",
        itemListElement: guides.map((g, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: g.h1,
          url: `${SITE_URL}/guides/${g.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-6 sm:py-10">
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-6 sm:space-y-8">
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-10 text-center">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-3 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-[#325f98] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Guides</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[#325f98] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            <FiBookOpen className="w-3.5 h-3.5" />
            Vaping Knowledge Hub
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Vape Guides &amp; <span className="text-[#325f98]">Noida Buyer Insights</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Practical comparisons, scratch-off QR authenticity verification steps, IQOS TEREA flavor charts, and live Noida express delivery timelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group bg-white rounded-3xl border border-gray-200/85 hover:border-[#325f98]/40 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative w-full aspect-[16/9] bg-slate-900 overflow-hidden">
                <Image
                  src={guide.image}
                  alt={guide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-slate-950/30" />
                <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${guide.categoryColor}`}>
                  {guide.category}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md">
                  <FiClock className="w-3 h-3" />
                  {guide.readTime}
                </span>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 font-medium mb-1.5">
                    {guide.dateLabel} • {guide.author}
                  </p>
                  <h2 className="text-base sm:text-xl font-extrabold text-gray-900 group-hover:text-[#325f98] transition-colors leading-snug mb-2">
                    {guide.h1}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {guide.intro}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#325f98]">
                  <span>Read Full Guide</span>
                  <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
