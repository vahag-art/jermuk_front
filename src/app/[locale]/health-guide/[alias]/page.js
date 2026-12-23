import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Content from "@/components/BlogSingle/components/Content";
import Footer from "@/components/Common/Footer";
import Navbar from "@/components/Common/Navbar";
import Hero from "@/components/Faq/components/Hero";
import translations from "@/data/translations";

export const dynamic = "force-dynamic";

const serverUrl = process.env.SERVER_URL || "http://localhost:3004";
const getDisease = cache(async (alias) => {
  const endpoint = serverUrl.replace(/\/+$/, "") + "/disease/alias/" + encodeURIComponent(alias);
  const response = await fetch(endpoint, { cache: "no-store" });

  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Could not load the disease page.");
  return response.json();
});

function diseaseTitle(disease, locale) {
  return disease.title?.[locale] || disease.title?.hy || disease.alias;
}

export async function generateMetadata({ params }) {
  const { alias, locale } = await params;
  const title = diseaseTitle(await getDisease(alias), locale) + " | Moselle Armenia";

  return { title, openGraph: { title }, twitter: { title } };
}

export default async function DiseasePage({ params }) {
  const { alias, locale } = await params;
  const disease = await getDisease(alias);
  const guidePath = locale === "hy" ? "/health-guide" : "/" + locale + "/health-guide";
  const description = disease.description?.[locale] || disease.description?.hy || "";

  return (
    <>
      <Navbar />
      <Hero title={diseaseTitle(disease, locale)} />
      <main>
        <div className="bg-light" style={{ paddingBlock: "12px" }}>
          <div className="container">
            <Link
              href={guidePath}
              style={{ color: "#5f5f5f", fontSize: "20px", fontWeight: 600, textDecoration: "underline" }}
            >
              {translations[locale].menuHealthGuide}
            </Link>

          </div>
        </div>
        <Content descriptionHtml={description} />
      </main>
      <Footer />
    </>
  );
}
