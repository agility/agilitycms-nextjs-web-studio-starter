import LoadingWidget from "components/common/LoadingWidget"
import PreviewBar from "components/common/PreviewBar"
import SiteFooter from "components/common/SiteFooter"
import SiteHeader from "components/common/SiteHeader"

import { useAgilityContext } from "lib/cms/useAgilityContext"
import { Inter } from "next/font/google"

import "/styles/globals.css"

import { getHeaderContent } from "lib/cms-content/getHeaderContent"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { locale, sitemap, isDevelopmentMode, isPreview } = useAgilityContext()

  const header = await getHeaderContent({ sitemap, locale })

  return (
    <html lang="en" className={inter.className}>
      <body data-agility-guid={process.env.AGILITY_GUID}>
        <div id="site-wrapper">
          <div id="site">
            <PreviewBar
              {...{ isDevelopmentMode, isPreview }}
            />

            <div className="flex flex-col min-h-screen">
              <SiteHeader {...{ header }} />

              <main className={`flex-grow`}>{children}</main>
              <SiteFooter />
            </div>
          </div>
        </div>
      </body>
      {/*
        Agility Web Studio SDK: in-context editing inside Agility CMS.
        Loaded only in preview (draft mode, entered from Agility CMS with a valid preview key)
        and in local development, never for visitors to the live site.
        It works with the data-agility-* attributes on the page and components.
      */}
      {isPreview && <Script src="https://unpkg.com/@agility/web-studio-sdk@latest/dist/index.js" />}
    </html>
  )
}
