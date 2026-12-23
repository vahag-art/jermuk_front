import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
import { notFound } from "next/navigation";
import DiseaseDashboard from "@/components/Dashboard/disease";

export default async function DiseasePage({ params }) {
  const { locale, category = [] } = await params;
  const [categoryId] = category;
  if (category.length > 1 || (categoryId && !/^[a-f0-9]{24}$/i.test(categoryId))) notFound();

  const basePath = (locale === "hy" ? "" : "/" + locale) + "/dashboard/disease";

  return (
    <>
      <SignedIn>
        <DiseaseDashboard key={categoryId ?? "categories"} categoryId={categoryId} basePath={basePath} />
      </SignedIn>
      <SignedOut>
        <div className="d-flex justify-content-center align-items-center min-vh-100">
          <SignIn routing="hash" fallbackRedirectUrl={categoryId ? basePath + "/" + categoryId : basePath} />
        </div>
      </SignedOut>
    </>
  );
}
