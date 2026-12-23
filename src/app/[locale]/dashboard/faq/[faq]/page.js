import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
import SingleFaqPost from "@/components/Dashboard/faq/components/SingleFaqPost";

export default async function FaqEditorPage({ params }) {
  const { locale, faq } = await params;
  const prefix = locale === "hy" ? "" : `/${locale}`;

  return (
    <>
      <SignedIn>
        <SingleFaqPost />
      </SignedIn>
      <SignedOut>
        <div style={{ width: "100vw", height: "100vh", alignContent: "center" }}>
          <div style={{ width: "fit-content", margin: "auto" }}>
            <SignIn
              routing="hash"
              fallbackRedirectUrl={`${prefix}/dashboard/faq/${encodeURIComponent(faq)}`}
            />
          </div>
        </div>
      </SignedOut>
    </>
  );
}
