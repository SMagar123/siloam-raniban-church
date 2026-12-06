import { Hero } from "@/components/templates/Home/Hero"

import { ServiceInfoSection } from "@/components/templates/Home/ServiceInfo"
import { PastorMessageSection } from "@/components/templates/Home/PastorMessage"
import { AboutCommunitySection } from "@/components/templates/Home/AboutCommunity"
import { NextStepsSection } from "@/components/templates/Home/NextSteps"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo/metadata"
import { serviceInfo } from "@/lib/data/service-info"

export const metadata = pageMetadata({
  title: "Church in Raniban, Kathmandu",
  description:
    "Join Siloam Raniban Church in Kathmandu for weekly worship, prayer, fellowship, and a warm welcome.",
  path: "/",
})

export default function Page() {
  const siteJsonLd = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
            description:
              "A Christian church community serving Raniban, Kathmandu, Nepal.",
            logo: new URL("/logo.png", SITE_URL).toString(),
            image: new URL("/images/home/home-img.jpg", SITE_URL).toString(),
            address: {
              "@type": "PostalAddress",
              streetAddress: serviceInfo.location.address,
              addressLocality: "Kathmandu",
              addressCountry: "NP",
            },
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: "en-NP",
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ],
      }
    : null

  return (
    <>
      {siteJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <div>
        <Hero />
        <ServiceInfoSection />
        <PastorMessageSection />
        <AboutCommunitySection />
        <NextStepsSection />
      </div>
    </>
  )
}
