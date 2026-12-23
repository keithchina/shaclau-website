import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";
import Footer from "@/components/Footer";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Shaclau Enterprise Ltd",
  image: "https://www.shaclauenterpriseltd.co.ke/og-image.jpg",
  url: "https://www.shaclauenterpriseltd.co.ke",
  telephone: "+254759388987",
  email: "shaclaultd@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ambwere Plaza",
    addressLocality: "Kitale",
    addressRegion: "Trans-Nzoia County",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 1.0149396439395928,
    longitude: 35.00065476779693,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "15:00",
    },
  ],
  areaServed: [
    "Trans-Nzoia County",
    "North Rift",
    "Western Kenya",
    "Kenya",
  ],
  sameAs: [
    "https://www.facebook.com/shaclaultd/",
    "https://instagram.com/shaclaultd",
    "https://x.com/shaclaultd",
    "https://www.tiktok.com/@shaclaultd",
  ],
  description:
    "Land surveying, GIS and spatial analytics, structural engineering, and land advisory services across Kenya.",
};

// Both fonts are stored in src/fonts, so a build never has to download them from Google.
const archivo = localFont({
  src: "../fonts/archivo-latin.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

const ibmPlexSans = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-ibm-plex-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shaclauenterpriseltd.co.ke"),
  title: {
    default: "Shaclau Enterprise Ltd | Land Surveying, GIS & Structural Engineering in Kitale",
    template: "%s | Shaclau Enterprise Ltd",
  },
  description:
    "Licensed land surveying, GIS mapping, structural engineering and land advisory from Kitale, Trans-Nzoia — serving the North Rift, Western Kenya and nationwide.",
  openGraph: {
    title: "Shaclau Enterprise Ltd",
    description: "Precision land surveying, structural engineering, and geospatial intelligence across Kenya.",
    url: "https://www.shaclauenterpriseltd.co.ke",
    siteName: "Shaclau Enterprise Ltd",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shaclau Enterprise Ltd... Precision Land Surveying, Structural Engineering & Geospatial Intelligence",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaclau Enterprise Ltd",
    description: "Precision land surveying, structural engineering, and geospatial intelligence across Kenya.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: browser extensions add attributes to <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <body className={`${archivo.variable} ${ibmPlexSans.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <Script
          id="tYoSBnkCqPDQ-Kl0HTCBR"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                if(!window.chatbase||window.chatbase("getState")!=="initialized"){
                  window.chatbase=(...arguments)=>{
                    if(!window.chatbase.q){window.chatbase.q=[]}
                    window.chatbase.q.push(arguments)
                  };
                  window.chatbase=new Proxy(window.chatbase,{
                    get(target,prop){
                      if(prop==="q"){return target.q}
                      return(...args)=>target(prop,...args)
                    }
                  })
                }
                const onLoad=function(){
                  const script=document.createElement("script");
                  script.src="https://www.chatbase.co/embed.min.js";
                  script.id="tYoSBnkCqPDQ-Kl0HTCBR";
                  script.domain="www.chatbase.co";
                  document.body.appendChild(script)
                };
                if(document.readyState==="complete"){onLoad()}
                else{window.addEventListener("load",onLoad)}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}