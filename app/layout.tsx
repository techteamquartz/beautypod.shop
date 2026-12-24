import type { Metadata } from "next";
import { Manrope} from "next/font/google";
import "./globals.scss";
import "./tailwind.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import MuiThemeProvider from "@/theme/provider/ThemeProvider";
import HomeLayout from "@/layouts/home-layout/HomeLayout";
import { GoogleAnalytics } from "@next/third-parties/google";
import CSPostHogProvider from "@/components/PostHog/PostHog";
import { ReduxStateProviders } from "@/redux/provider";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd, SITE_URL } from "@/utils/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BeautyPod | Shop Skincare Online in India",
    template: "%s | BeautyPod",
  },
  description:
    "Shop genuine skincare from leading brands online at BeautyPod, with skincare kits, AI skin analysis and treatments.",
};

const manropeFont = Manrope({ subsets: ["latin"] });


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
      </head>
      <CSPostHogProvider>
        <body className={manropeFont.className} style={{ position: "relative" }}>
          <JsonLd data={organizationJsonLd} />
          <ReduxStateProviders>
            <AppRouterCacheProvider>
              <MuiThemeProvider>
                <HomeLayout>{children}</HomeLayout>
              </MuiThemeProvider>
            </AppRouterCacheProvider>
          </ReduxStateProviders>
        </body>
        <GoogleAnalytics gaId="G-0CZC9L085R" />
      </CSPostHogProvider>
    </html>
  );
}
