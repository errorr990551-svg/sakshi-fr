// Single source for the business name, address and phone (NAP) used in visible text and schema.
// Matches the Google Business Profile exactly (checked 2026-10-31); change it here only if the
// profile changes, so the website and Google never disagree.
export const PHONE = '+91 82913 66340';
export const EMAIL = 'info@steelmanufacturer.in';

export const ADDRESS = {
  street: 'Shop No. 05, Ground Floor, 113/117, Dr. MG Mahimtura Marg, 3rd Kumbharwada',
  locality: 'Mumbai',
  region: 'Maharashtra',
  postalCode: '400004',
  country: 'IN',
};
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`;

// Google Business Profile: "SAKSHI FORGE - Flanges | electropolished pipes manufacturer"
export const GBP = {
  placeId: 'ChIJ-fU4ZJTP5zsRonffjwIkJAc',
  mapsUrl: 'https://maps.google.com/?cid=514575850849400738',
  reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJ-fU4ZJTP5zsRonffjwIkJAc',
  writeReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ-fU4ZJTP5zsRonffjwIkJAc',
  // Google's own embed: shows the listing card with its live star rating and review count
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m2!2m1!1sSAKSHI+FORGE+-+Flanges+%7C+electropolished+pipes+manufacturer,+Kumbharwada,+Mumbai+400004!3m1!1sen!5m1!1sen',
  geo: { latitude: 18.9594407, longitude: 72.8273853 },
};

export const postalAddressSchema = () => ({
  "@type": "PostalAddress",
  "streetAddress": ADDRESS.street,
  "addressLocality": ADDRESS.locality,
  "addressRegion": ADDRESS.region,
  "postalCode": ADDRESS.postalCode,
  "addressCountry": ADDRESS.country,
});

const DESCRIPTION = 'Sakshi Forge, Mumbai, makes electropolished stainless steel pipes and tubes and supplies flanges, forged and butt weld fittings, stainless, duplex and nickel alloy pipes, round bars and fasteners to buyers across India. Electropolished pipe is also exported. Quality management system certified to ISO 9001:2015.';

// Office hours as on the contact page (confirmed by the owner, 24 Dec 2026)
const OFFICE_HOURS = {
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  "opens": "09:00",
  "closes": "19:00",
};

// Company node. `full` adds the details a buyer or an AI assistant asks for; the home, about and
// contact pages carry them, every other page repeats only the short node with the same @id.
export const organizationSchema = (baseUrl, full = false) => ({
  "@type": "Organization",
  "@id": `${baseUrl}/#org`,
  "name": "Sakshi Forge",
  "url": `${baseUrl}/`,
  "logo": `${baseUrl}/favicon.svg`,
  "sameAs": [GBP.mapsUrl],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": PHONE,
    "contactType": "sales",
    "email": EMAIL,
    ...(full && {
      "url": `${baseUrl}/contact-us/`,
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"],
      "hoursAvailable": OFFICE_HOURS,
    }),
  },
  ...(full && {
    "description": DESCRIPTION,
    "image": `${baseUrl}/sakshi-forge-banner.webp`,
    "telephone": PHONE,
    "email": EMAIL,
    "address": postalAddressSchema(),
    "areaServed": { "@type": "Country", "name": "India" },
    "hasCertification": { "@type": "Certification", "name": "ISO 9001:2015" },
    "knowsAbout": [
      "Electropolished stainless steel pipes and tubes",
      "Stainless steel, duplex and nickel alloy flanges",
      "Forged pipe fittings",
      "Butt weld pipe fittings",
      "Stainless steel, duplex and nickel alloy pipes",
      "Round bars",
      "Fasteners",
    ],
  }),
});

// LocalBusiness node (same @id on every page that carries it)
export const localBusinessSchema = (baseUrl, extra = {}) => ({
  "@type": "LocalBusiness",
  "@id": `${baseUrl}/#local`,
  "name": "Sakshi Forge",
  "description": DESCRIPTION,
  "url": `${baseUrl}/`,
  "logo": `${baseUrl}/favicon.svg`,
  "image": `${baseUrl}/sakshi-forge-banner.webp`,
  "telephone": PHONE,
  "email": EMAIL,
  "address": postalAddressSchema(),
  "geo": { "@type": "GeoCoordinates", "latitude": GBP.geo.latitude, "longitude": GBP.geo.longitude },
  "hasMap": GBP.mapsUrl,
  "openingHoursSpecification": [OFFICE_HOURS],
  "priceRange": "Price on request",
  "areaServed": { "@type": "Country", "name": "India" },
  "sameAs": [GBP.mapsUrl],
  "parentOrganization": { "@id": `${baseUrl}/#org` },
  ...extra,
});
