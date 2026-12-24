// app/layout.js

import GlobalStyles from "@/helpers/GlobalStyles";
import Script from "next/script";
import Pwp from "@/helpers/pwp"; 
import { ClerkProvider } from "@clerk/nextjs";
 

const siteUrl = "https://mosellearmenia.com";
const localeUrls = { hy: siteUrl + "/", en: siteUrl + "/en", ru: siteUrl + "/ru" };

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    alternates: {
      canonical: localeUrls[locale] ?? localeUrls.hy,
      languages: { ...localeUrls, "x-default": localeUrls.hy },
    },
  };
}

export default function Layout({ children, locale }) {
  return (
    <>    
       
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NG35BC9R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        
        <ClerkProvider>
          <GlobalStyles />
          {children}
          <Pwp />
          <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive" />
          <Script src="/js/plugins.js" strategy="beforeInteractive" />
          <Script src="/js/luxex.js" strategy="beforeInteractive" />
        </ClerkProvider> 
    </>
  );
}
 