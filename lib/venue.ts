export const VENUE_STREET_ADDRESS = "21530 NE Butler Market Road";
export const VENUE_CITY = "Bend";
export const VENUE_REGION = "OR";
export const VENUE_POSTAL_CODE = "97701";
export const VENUE_COUNTRY = "US";
export const VENUE_ADDRESS = `${VENUE_STREET_ADDRESS}, ${VENUE_CITY}, ${VENUE_REGION} ${VENUE_POSTAL_CODE}`;

export const VENUE_POSITION: [number, number] = [44.0875844, -121.2456824];
export const INTERNAL_DIRECTIONS_URL = "/event-details#directions";
export const GOOGLE_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE_ADDRESS)}`;

export const VENUE_STRUCTURED_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: VENUE_STREET_ADDRESS,
  addressLocality: VENUE_CITY,
  addressRegion: VENUE_REGION,
  postalCode: VENUE_POSTAL_CODE,
  addressCountry: VENUE_COUNTRY,
};
