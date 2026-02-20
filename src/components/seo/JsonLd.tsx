export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MG Menuiserie Charpente",
    description:
      "Menuiserie et charpente artisanales sur mesure. Escaliers, agencements, terrasses bois en Finistère, Bretagne.",
    url: "https://mgmenuiserie.fr",
    telephone: "+33630257302",
    email: "mg.menuiseriecharpente@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7 Rue des Aubépines",
      addressLocality: "Trégunc",
      postalCode: "29910",
      addressRegion: "Finistère",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.8474,
      longitude: -3.8475,
    },
    hasMap: "https://www.google.com/maps/place/Tr%C3%A9gunc,+29910",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    priceRange: "€€€",
    image: "https://mgmenuiserie.fr/images/services/cuisine-moderne.jpg",
    founder: {
      "@type": "Person",
      name: "Michel Gourul",
      jobTitle: "Menuisier Charpentier",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 47.8474,
        longitude: -3.8475,
      },
      geoRadius: "80000",
    },
    knowsAbout: [
      "Menuiserie sur mesure",
      "Charpente bois",
      "Escaliers design",
      "Agencements intérieurs",
      "Terrasses bois",
      "Poses et finitions",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
