import { ArrowUpRight, BarChart3, Bike, ClipboardList, LayoutDashboard, Utensils } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";
import { PageLayout } from "../components/layout";
import { FAQ, ServiceHero, useLocalizedPath } from "../components/shared";
import dashboard from "../assets/kundenportal/dashboard.webp";
import drivers from "../assets/kundenportal/drivers.webp";
import waiters from "../assets/kundenportal/waiters.webp";
import analyticsOverview from "../assets/kundenportal/analytics-overview.webp";
import analyticsSales from "../assets/kundenportal/analytics-sales.webp";
import analyticsProducts from "../assets/kundenportal/analytics-products.webp";
import analyticsCustomers from "../assets/kundenportal/analytics-customers.webp";
import analyticsReservations from "../assets/kundenportal/analytics-reservations.webp";
import menu from "../assets/menumanagement.png";

const analyticsScreenshots = [
  analyticsOverview,
  analyticsSales,
  analyticsProducts,
  analyticsCustomers,
  analyticsReservations,
];

const sections = [
  { id: "dashboard", Icon: LayoutDashboard },
  { id: "drivers", image: drivers, Icon: Bike },
  { id: "waiters", image: waiters, Icon: Utensils },
  { id: "analytics", Icon: BarChart3 },
  { id: "menu", image: menu, Icon: ClipboardList },
];

export default function MenuManagement() {
  const { t } = useTranslation();
  const tr = (key, options) => t(`menuManagement.${key}`, options);

  return (
    <PageLayout title={tr("seo.title")} description={tr("seo.description")} path="/kundenportal">
      <ServiceHero
        badge={tr("hero.badge")}
        headingLine1={tr("hero.headingLine1")}
        headingLine2={tr("hero.headingLine2")}
        description={tr("hero.description")}
        ctaLabel={tr("hero.cta")}
        ctaTarget="portal-dashboard"
        image={dashboard}
        compactImage
      />
      <nav aria-label={tr("navigation")} className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 px-4 py-5 sm:px-6 sm:py-6">
        {sections.map(({ id, Icon }) => (
          <a key={id} href={`#portal-${id}`} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600">
            <Icon size={16} aria-hidden="true" className="shrink-0" />
            {tr(`sections.${id}.title`)}
          </a>
        ))}
      </nav>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-4 pb-12 sm:gap-6 sm:px-6 sm:pb-16 lg:grid-cols-2">
        {sections.map(({ id, image, Icon }) => {
          const section = tr(`sections.${id}`, { returnObjects: true });
          const wide = id !== "drivers" && id !== "waiters";
          return (
            <section
              key={id}
              id={`portal-${id}`}
              aria-labelledby={`portal-${id}-title`}
              className={`flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:rounded-3xl sm:p-8 ${wide ? "lg:col-span-2" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-100 text-red-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 id={`portal-${id}-title`} className="min-w-0 text-xl font-black wrap-break-word text-gray-900 sm:text-3xl">
                  {section.title}
                </h2>
              </div>
              <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">{section.description}</p>
              <ul className={`mb-6 mt-4 grid grid-cols-1 list-disc gap-2 pl-5 text-base leading-relaxed text-gray-700 marker:text-red-600 ${wide ? "md:grid-cols-2 md:gap-x-8" : ""}`}>
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {image && (
                <a href={image} target="_blank" rel="noreferrer" className="group relative mt-auto block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-red-600">
                  <img src={image} alt={section.imageAlt} loading="lazy" decoding="async" className={`block w-full ${id === "menu" ? "max-h-96 object-contain" : ""}`} />
                  <ArrowUpRight size={18} aria-hidden="true" className="absolute right-3 top-3 box-content rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm group-hover:text-red-700" />
                </a>
              )}
              {section.screenshots && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                  {analyticsScreenshots.map((screenshot, index) => (
                    <figure key={screenshot} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:first:col-span-2">
                      <a href={screenshot} target="_blank" rel="noreferrer" className="group relative block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-600">
                        <img src={screenshot} alt={section.screenshots[index]} loading="lazy" decoding="async" className={`block h-auto w-full ${index > 0 ? "md:aspect-[2/1] md:object-contain md:object-top" : ""}`} />
                        <ArrowUpRight size={18} aria-hidden="true" className="absolute right-3 top-3 box-content rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm group-hover:text-red-700" />
                      </a>
                      <figcaption className="mt-auto border-t border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800">
                        {section.screenshots[index]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
      <FAQ />
    </PageLayout>
  );
}

// Preserve links to the former menu management URL.
export function MenuManagementRedirect() {
  return <Navigate to={useLocalizedPath("/kundenportal")} replace />;
}
