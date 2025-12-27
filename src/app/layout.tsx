import ErrorBoundary from "@/utils/ErrorBoundry";
import type { Metadata } from "next";
import "react-toastify/dist/ReactToastify.css";
import "slick-carousel/slick/slick.css";
import "../../src/index.css";
import { I18nProvider } from "./i18n/i18n-context";
import { detectLanguage } from "./i18n/server";
export const metadata: Metadata = {
  title: "RedEyeCreation",
};

import { Figtree } from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lng = await detectLanguage();
  return (
    <I18nProvider language={lng}>
      <html lang='en'>
        <head>
          <link rel='shortcut icon' href='/images/favicon/favicon.ico' />
        </head>
        <body className={figtree.className}>
          <ErrorBoundary>{children}</ErrorBoundary>
        </body>
      </html>
    </I18nProvider>
  );
}
