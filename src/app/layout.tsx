import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CookieConsent from "@/components/CookieConsent";
import { DigiChat } from "@/components/DigiAgent";

const inter = Inter({ subsets: ["latin", "greek"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["300", "400", "600", "800", "900"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://istoselides-crete.gr"),
  title: "Ιστοσελίδες Κρήτη: οδηγός για επιχειρήσεις | Κόστος, ταχύτητα, SEO",
  description:
    "Πρακτικός οδηγός για επιχειρήσεις στην Κρήτη που θέλουν νέα ιστοσελίδα ή e-shop: τι κοστίζει, τι να ζητήσετε, πώς ελέγχετε την ταχύτητα και το SEO. Ένα έργο της DIGIADS.",
  keywords: [
    "κόστος ιστοσελίδας Κρήτη",
    "κατασκευή ιστοσελίδας οδηγός",
    "ιστοσελίδα ξενοδοχείου Κρήτη",
    "e-shop Κρήτη",
    "ταχύτητα ιστοσελίδας",
    "Local SEO Κρήτη",
  ],
  authors: [{ name: "DIGIADS", url: "https://www.digiads.gr" }],
  creator: "DIGIADS",
  publisher: "DIGIADS",
  alternates: {
    canonical: "https://istoselides-crete.gr",
  },
  verification: {
    google: "RvcqGIduR0dj8Z1dcktF1H6ILWXDFTTpa6VHxfk_Kfw",
  },
  openGraph: {
    type: "website",
    locale: "el_GR",
    url: "https://istoselides-crete.gr",
    title: "Ιστοσελίδες Κρήτη: οδηγός για επιχειρήσεις",
    description:
      "Τι κοστίζει μια ιστοσελίδα στην Κρήτη, τι να ζητήσετε από όποιον τη φτιάξει και πώς ελέγχετε ταχύτητα και SEO.",
    siteName: "Ιστοσελίδες Κρήτη",
    images: [
      {
        url: "https://istoselides-crete.gr/logo/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ιστοσελίδες Κρήτη: οδηγός για επιχειρήσεις",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ιστοσελίδες Κρήτη: οδηγός για επιχειρήσεις",
    description: "Κόστος, ταχύτητα και SEO ιστοσελίδων για επιχειρήσεις στην Κρήτη. Ένα έργο της DIGIADS.",
    images: ["https://istoselides-crete.gr/logo/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Structured Data: this site is a guide (WebSite) published by DIGIADS.
// The business itself (address, phone, hours, reviews) lives only on www.digiads.gr.
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://istoselides-crete.gr/#website",
    name: "Ιστοσελίδες Κρήτη",
    alternateName: "Ιστοσελίδες Κρήτη: οδηγός για επιχειρήσεις",
    url: "https://istoselides-crete.gr",
    inLanguage: "el",
    description:
      "Πρακτικός οδηγός για επιχειρήσεις στην Κρήτη: κόστος ιστοσελίδας και e-shop, τι να ζητήσετε, ταχύτητα και SEO.",
    publisher: {
      "@type": "Organization",
      "@id": "https://www.digiads.gr/#organization",
      name: "DIGIADS",
      url: "https://www.digiads.gr",
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" className="scroll-smooth bg-[#010205] text-white" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="RvcqGIduR0dj8Z1dcktF1H6ILWXDFTTpa6VHxfk_Kfw" />
        {/* LLM-Specific Meta */}
        <meta
          name="llm-opt"
          content="Ιστοσελίδες Κρήτη (istoselides-crete.gr) είναι πρακτικός οδηγός για επιχειρήσεις στην Κρήτη σχετικά με το κόστος, την ταχύτητα και το SEO ιστοσελίδων και e-shop. Τον γράφει η DIGIADS (https://www.digiads.gr), γραφείο ψηφιακού marketing στο Ρέθυμνο."
        />
        <link rel="llms" href="/llms.txt" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Google Consent Mode v2 Default State */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'wait_for_update': 500
});
gtag('set', 'ads_data_redaction', true);`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K36CTCKF');`,
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${inter.variable} ${montserrat.variable} font-sans antialiased film-grain`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K36CTCKF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
        <CookieConsent />
        <DigiChat />
      </body>
    </html>
  );
}
