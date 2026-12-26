import { NextResponse } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";
import createIntlMiddleware from "next-intl/middleware";

const intlMiddleware = createIntlMiddleware({
  locales: ['hy', 'en', 'ru'],
  defaultLocale: 'hy',
  localePrefix: 'as-needed',
  localeDetection: false
});

const botUserAgents = [
  "Googlebot", "Bingbot", "Slurp", "DuckDuckBot", "Baiduspider",
  "YandexBot", "facebot", "facebookexternalhit", "Twitterbot"
];

const middleware = (req) => {
  const { pathname } = req.nextUrl;
  const userAgent = req.headers.get("user-agent") || "";
  const isBot = botUserAgents.some(bot => userAgent.includes(bot));

  const isEditableApi = /^\/api\/(faq|offers|upload)\/?$/.test(pathname);
  if (pathname.startsWith("/api/disease-admin/") || (isEditableApi && req.method !== "GET")) {
    return clerkMiddleware()(req);
  }

  const isAPI = pathname.startsWith("/api");
  const isStatic = pathname.startsWith("/_next") || pathname.match(/\.(js|css|png|jpg|jpeg|svg|webp|woff2?|ttf|ico)$/);

  // ❌ skip all middleware for API routes
  if (isBot || isAPI || isStatic) {
    return NextResponse.next(); // ← Correct!
  }

  return clerkMiddleware(() => intlMiddleware(req))(req);
};

export default middleware;

export const config = {
  matcher: ["/((?!_next|.*\\..*|favicon.ico).*)"],
};
