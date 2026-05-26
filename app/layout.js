import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ahcinterior.com.au"),
  title: "AHC INTERIOR | Residential Engineering & Construction Support Sydney NSW",
  description:
    "AHC INTERIOR provides residential structural engineering, construction support, granny flat engineering, house extension engineering, retaining wall engineering, refurbishment support and renovation engineering across Sydney and NSW.",
  keywords: [
    "Structural Engineer Sydney",
    "Residential Structural Engineer Sydney",
    "Residential Engineering Company NSW",
    "Granny Flat Structural Engineer",
    "House Extension Engineer Sydney",
    "Structural Engineer For Renovation",
    "Retaining Wall Engineer Sydney",
    "Construction Support Sydney",
    "Engineering & Construction Support",
    "Residential Construction Engineering",
    "Duplex Structural Engineer",
    "Beam Design Engineer Sydney",
    "Structural Alteration Engineer",
    "Footing And Slab Engineer",
    "Residential Building Engineer",
    "NSW Structural Engineering Consultancy",
    "House Renovation Structural Engineer",
    "Construction Stage Inspection Sydney",
    "Structural Certification Sydney",
    "Residential Structural Design NSW",
    "Engineering Consultant Sydney",
    "Structural Engineering Services Sydney",
    "Residential Builder Engineering Support",
    "Small Residential Projects Sydney",
    "Granny Flat Engineering Design",
    "House Structural Design Sydney",
    "Sydney Engineering Consultancy",
    "Residential Construction Support",
    "Australian Standards Structural Design",
    "Rouse Hill Structural Engineer",
    "Hills District Structural Engineer",
    "Kellyville Structural Engineer",
    "Castle Hill Structural Engineer",
    "Blacktown Structural Engineer",
    "Residential Structural Consultant Sydney",
    "Engineering Design Sydney NSW",
    "House Extension Structural Design",
    "Residential Retaining Wall Design",
    "Sydney House Renovation Engineer",
    "Bathroom Refurbishment Engineering Sydney",
    "Public Facility Refurbishment Support",
    "Healthcare Refurbishment Construction Support",
    "Staged Facility Upgrade Engineering Support",
    "Refurbishment Structural Engineer NSW",
    "Construction Support Company Sydney",
    "Residential Engineering Consultant NSW",
    "Structural Engineering Consultancy Rouse Hill"
  ],
  openGraph: {
    title: "AHC INTERIOR | Residential Engineering & Construction Support Sydney NSW",
    description:
      "Residential structural engineering and practical construction support for houses, granny flats, renovations, retaining walls, refurbishment and small residential projects across Sydney NSW.",
    url: "https://ahcinterior.com.au",
    siteName: "AHC INTERIOR",
    locale: "en_AU",
    type: "website",
  },
  alternates: {
    canonical: "https://ahcinterior.com.au",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EngineeringCompany",
    name: "AHC INTERIOR",
    description:
      "Residential engineering and construction support company in Sydney NSW.",
    telephone: "0402766466",
    email: "office@ahcinterior.com.au",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Unit G01, 5 Money Close",
      addressLocality: "Rouse Hill",
      addressRegion: "NSW",
      postalCode: "2155",
      addressCountry: "AU"
    },
    areaServed: ["Sydney", "New South Wales", "Rouse Hill", "Hills District", "Blacktown", "Kellyville", "Castle Hill"],
    serviceType: [
      "Residential Structural Engineering",
      "Construction Support",
      "Granny Flat Structural Design",
      "House Extension Engineering",
      "Retaining Wall Engineering",
      "Structural Alterations",
      "Refurbishment Engineering Support"
    ]
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
