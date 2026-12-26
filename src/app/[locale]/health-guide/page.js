import Link from "next/link";
import Navbar from "@/components/Common/Navbar";
import Hero from "@/components/Faq/components/Hero";
import Footer from "@/components/Common/Footer";
import Accordion from "@/components/Common/Accordion";
import translations from "@/data/translations";
import { getData } from "@/helpers/db";
import sortByPosition from "@/helpers/sortFaqByPosition";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { title: translations[locale].menuHealthGuide + " | Moselle Armenia" };
}

export default async function HealthGuidePage({ params }) {
  const { locale } = await params;
  const labels = translations[locale];
  const guidePath = locale === "hy" ? "/health-guide" : "/" + locale + "/health-guide";
  const [categories, diseases] = await Promise.all([
    getData("/dcat"),
    getData("/disease"),
  ]);
  const loaded = Array.isArray(categories) && Array.isArray(diseases);
  const diseasesByCategory = new Map();

  if (loaded) {
    for (const disease of sortByPosition(diseases)) {
      const categoryId = disease.category_id;
      if (!diseasesByCategory.has(categoryId)) diseasesByCategory.set(categoryId, []);
      diseasesByCategory.get(categoryId).push(disease);
    }
  }

  return (
    <>
      <Navbar />
      <Hero title={labels.menuHealthGuide} />
      <main className="section-all bg-light">
        <div className="container">
          <div className="divider-l" />
          <div className="the-line" />
          <div className="divider-l" />
          {!loaded && <p role="alert">{labels.healthGuideUnavailable}</p>}
          {loaded && categories.length === 0 && <p>{labels.healthGuideEmpty}</p>}
          {loaded && categories.length > 0 && (
            <div className="panel-wrapper">
              <Accordion
                items={sortByPosition(categories).map((category) => {
                  const entries = diseasesByCategory.get(category._id) ?? [];
                  return {
                    _id: category._id,
                    title: { [locale]: category.title?.[locale] || category.title?.hy || category.alias },
                    content: entries.length ? (
                      <ul style={{ listStyle: "disc", paddingLeft: "3.5rem", textAlign: "left" }}>
                        {entries.map((disease) => (
                          <li key={disease._id}>
                            <Link href={guidePath + "/" + encodeURIComponent(disease.alias)} className="health-guide-disease-link">
                              {disease.title?.[locale] || disease.title?.hy || disease.alias}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : <p>{labels.healthGuideCategoryEmpty}</p>,
                  };
                })}
                locale={locale}
                idPrefix="health-guide"
                headingLevel="h2"
              />
            </div>
          )}
          <div className="divider-l" />
        </div>
      </main>
      <Footer />
    </>
  );
}
