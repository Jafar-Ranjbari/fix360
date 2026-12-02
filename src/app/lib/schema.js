import { SITE } from './site';

const BASE_URL = SITE.url;

const BUSINESS = {
  name: SITE.name,
  phone: SITE.phone,
  url: BASE_URL,
  logo: `${BASE_URL}/logo.webp`,
  addressLocality: SITE.primaryCity,
  addressRegion: SITE.primaryRegion,
  addressCountry: SITE.country,
  lat: SITE.lat,
  lng: SITE.lng,
};

/**
 * buildSchema
 */
export function buildSchema({
  serviceName,
  serviceSlug,
  ogImg,
  offers = [],
  faqItems = [],
  comments = [],
}) {
  const pageUrl = `${BASE_URL}/services/${serviceSlug}`;

  const hasRealReviews = comments.length > 0;
  const avgRating = hasRealReviews
    ? (
      comments.reduce((sum, c) => sum + (c.rating ?? 5), 0) /
      comments.length
    ).toFixed(1)
    : null;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['AutoRepair', 'LocalBusiness'],
        '@id': `${BASE_URL}#business`,
        name: BUSINESS.name,
        url: BUSINESS.url,
        logo: {
          '@type': 'ImageObject',
          url: BUSINESS.logo,
        },
        image: ogImg,
        telephone: BUSINESS.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: BUSINESS.addressLocality,
          addressRegion: BUSINESS.addressRegion,
          addressCountry: BUSINESS.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: `https://maps.google.com/?q=${BUSINESS.lat},${BUSINESS.lng}`,
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday', 'Tuesday', 'Wednesday',
            'Thursday', 'Friday', 'Saturday', 'Sunday',
          ],
          opens: '00:00',
          closes: '24:00',
        },
        priceRange: '€€',
        areaServed: {
          '@type': 'Country',
          name: 'Finland',
        },
        ...(hasRealReviews && {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(avgRating),
            reviewCount: String(comments.length),
            bestRating: '5',
            worstRating: '1',
          },
        }),
      },

      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${serviceName} ${BUSINESS.addressLocality} | Wrench24 24/7`,
        isPartOf: { '@id': `${BASE_URL}#website` },
        about: { '@id': `${BASE_URL}#business` },
        inLanguage: 'fi',
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },

      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        serviceType: serviceName,
        provider: { '@id': `${BASE_URL}#business` },
        areaServed: {
          '@type': 'City',
          name: BUSINESS.addressLocality,
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          servicePhone: {
            '@type': 'ContactPoint',
            telephone: BUSINESS.phone,
            contactType: 'emergency',
            availableLanguage: 'Finnish',
            hoursAvailable: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday', 'Tuesday', 'Wednesday',
                'Thursday', 'Friday', 'Saturday', 'Sunday',
              ],
              opens: '00:00',
              closes: '23:59',
            },
          },
        },
        ...(offers.length > 0 && {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${serviceName} – palvelut ${BUSINESS.addressLocality}`,
            itemListElement: offers.map((offerName) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `${offerName} ${BUSINESS.addressLocality}`,
              },
            })),
          },
        }),
      },

      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Etusivu', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Palvelut', item: `${BASE_URL}/services` },
          {
            '@type': 'ListItem',
            position: 3,
            name: BUSINESS.addressLocality,
            item: `${BASE_URL}/services/${serviceSlug}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: serviceName,
            item: pageUrl,
          },
        ],
      },

      ...(faqItems.length > 0
        ? [
          {
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ]
        : []),
    ],
  };
}
