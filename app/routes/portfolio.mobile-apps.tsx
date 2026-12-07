import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import Header from "~/components/Header";
import Footer from "~/components/Footer";
import { buildPageMeta, SITE_URL } from "~/components/SectionPageLayout";
import { MobileProjectShowcase } from "~/components/MobileApps";
import { WHATSAPP_URL } from "~/config/contact";
import { MOBILE_APPS_PATH, mobileAppListings, mobileProjects } from "~/data/mobileApps";

const PAGE_URL = `${SITE_URL}${MOBILE_APPS_PATH}`;
const TITLE = "Mobile App Portfolio | iOS & Android Apps Built in Guyana — Kevon Cadogan";
const DESCRIPTION = `iOS and Android apps designed, built and published by Kevon Cadogan in Georgetown, Guyana: ${mobileProjects
  .map((project) => `${project.name} (${project.category.toLowerCase()})`)
  .join(" and ")}. Live on the App Store and Google Play.`;

export const meta: MetaFunction = () =>
  buildPageMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: MOBILE_APPS_PATH,
    keywords:
      "mobile app developer Guyana, iOS app development Georgetown, Android app developer Guyana, ride-hailing app Guyana, Links 592, SmartWasteGY, mobile app portfolio",
  });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/portfolio#webpage` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${PAGE_URL}#apps` },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#apps`,
      name: "Mobile apps by Kevon Cadogan",
      numberOfItems: mobileAppListings.length,
      itemListElement: mobileAppListings.map(({ project, app }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "MobileApplication",
          name: app.name,
          description: project.tagline,
          applicationCategory: app.applicationCategory,
          operatingSystem: [app.appStoreUrl && "iOS", app.googlePlayUrl && "Android"]
            .filter(Boolean)
            .join(", "),
          image: `${SITE_URL}${app.icon}`,
          screenshot: app.screenshots.map((shot) => `${SITE_URL}${shot.src}`),
          downloadUrl: app.appStoreUrl ?? app.googlePlayUrl,
          sameAs: [app.appStoreUrl, app.googlePlayUrl].filter(Boolean),
          creator: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
        { "@type": "ListItem", position: 3, name: "Mobile apps", item: PAGE_URL },
      ],
    },
  ],
};

export default function MobileAppsPortfolioPage() {
  const appCount = mobileAppListings.length;

  return (
    <div className="relative min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main className="pt-16">
        {/* Hero */}
        <section className="bg-dark pb-12 pt-10 xs:pb-16 xs:pt-12">
          <div className="container mx-auto max-w-5xl px-3 xs:px-4">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400 xs:text-sm">
                <li>
                  <Link to="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/portfolio" className="transition-colors hover:text-primary">
                    Portfolio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-gray-300" aria-current="page">
                  Mobile apps
                </li>
              </ol>
            </nav>

            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary xs:text-sm">
              iOS &amp; Android
            </p>
            <h1 className="mb-4 font-raleway text-3xl font-bold text-white xs:text-4xl sm:text-5xl">
              Mobile App Portfolio
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-gray-300 xs:text-lg">
              Apps I&apos;ve designed, built and published for businesses in Guyana, from a
              two-sided ride-hailing platform to on-demand waste collection. Every one is live
              on the stores, so you can download it and try it for yourself.
            </p>

            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 text-center">
              {[
                { label: "Live apps", value: String(appCount) },
                { label: "Products", value: String(mobileProjects.length) },
                { label: "Platforms", value: "2" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse rounded-lg border border-gray-700 px-2 py-3"
                >
                  <dt className="text-[11px] uppercase tracking-wide text-gray-400 xs:text-xs">
                    {stat.label}
                  </dt>
                  <dd className="text-lg font-bold text-white xs:text-2xl">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <nav aria-label="Jump to app" className="mt-8 flex flex-wrap gap-3">
              {mobileProjects.map((project) => (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-600 py-1.5 pl-1.5 pr-4 text-sm font-medium text-gray-200 transition-colors hover:border-primary hover:text-primary"
                >
                  <img
                    src={project.apps[0].icon}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full"
                    decoding="async"
                  />
                  {project.name}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Projects */}
        <section className="bg-gray-50 py-12 xs:py-16">
          <div className="container mx-auto max-w-5xl space-y-16 px-3 xs:space-y-20 xs:px-4">
            {mobileProjects.map((project, index) => (
              <MobileProjectShowcase key={project.id} project={project} priority={index === 0} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-12 xs:py-16">
          <div className="container mx-auto max-w-3xl px-3 text-center xs:px-4">
            <h2 className="mb-3 font-raleway text-2xl font-bold text-gray-800 xs:text-3xl">
              Have an app idea?
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-gray-600 xs:text-base">
              I take apps from first sketch to the App Store and Google Play, including the
              backend, admin tools and store submission.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover xs:text-base"
              >
                Let&apos;s talk about your app
              </a>
              <Link
                to="/mobile-app-development-guyana"
                className="inline-block rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white xs:text-base"
              >
                Mobile app development
              </Link>
              <Link
                to="/portfolio"
                className="inline-block rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary xs:text-base"
              >
                Web projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
