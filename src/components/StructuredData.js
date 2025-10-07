import { useEffect } from 'react';
import PropTypes from 'prop-types';

/**
 * StructuredData Component
 * Injects JSON-LD structured data for SEO
 * Supports single schema or array of schemas
 *
 * @param {Object} props
 * @param {Object|Array} props.data - Schema.org structured data object or array of objects
 */
const StructuredData = ({ data }) => {
  useEffect(() => {
    const schemas = Array.isArray(data) ? data : [data];
    const scriptIds = [];

    // Create a script tag for each schema
    schemas.forEach((schema, index) => {
      const scriptId = `structured-data-script-${index}`;
      scriptIds.push(scriptId);

      let script = document.getElementById(scriptId);

      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }

      script.textContent = JSON.stringify(schema, null, 2);
    });

    return () => {
      // Clean up on unmount
      scriptIds.forEach((id) => {
        const existingScript = document.getElementById(id);
        if (existingScript) {
          existingScript.remove();
        }
      });
    };
  }, [data]);

  return null;
};

StructuredData.propTypes = {
  data: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
};

/**
 * Predefined structured data templates
 */

// Sports Organization Schema
export const getSportsOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'SportsOrganization',
  name: 'Tercer Tiempo FC',
  alternateName: 'Tercer Tiempo Fútbol Club',
  description:
    'Equipo de fútbol amateur de Despeñaderos, Córdoba. La banda que juega por pasión, amistad y amor al deporte.',
  url: 'https://tercertiempofc.com',
  logo: 'https://tercertiempofc.com/escudo-v2.png',
  image: 'https://tercertiempofc.com/escudo-v2.png',
  sport: 'Fútbol',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Despeñaderos',
    addressRegion: 'Córdoba',
    addressCountry: 'AR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'General Inquiries',
    availableLanguage: 'Spanish',
  },
  sameAs: [
    // Add social media URLs when available
    // 'https://www.instagram.com/tercertiempofc',
    // 'https://www.facebook.com/tercertiempofc'
  ],
  foundingDate: '2025-01',
  memberOf: {
    '@type': 'SportsOrganization',
    name: 'Liga Amateur de Córdoba',
  },
});

// Local Business Schema
export const getLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Tercer Tiempo FC',
  image: 'https://tercertiempofc.com/escudo-v2.png',
  '@id': 'https://tercertiempofc.com',
  url: 'https://tercertiempofc.com',
  telephone: '+54-9-XXX-XXXXXX', // Update with actual phone
  address: {
    '@type': 'PostalAddress',
    streetAddress: '',
    addressLocality: 'Despeñaderos',
    addressRegion: 'Córdoba',
    postalCode: '',
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -31.8, // Update with actual coordinates
    longitude: -64.3,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Wednesday'],
    opens: '18:00',
    closes: '21:00',
  },
});

// Breadcrumb Schema
export const getBreadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `https://tercertiempofc.com${item.path}`,
  })),
});

// Website Schema
export const getWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Tercer Tiempo FC',
  url: 'https://tercertiempofc.com',
  description:
    'Sitio web oficial de Tercer Tiempo FC, equipo de fútbol amateur de Despeñaderos, Córdoba',
  publisher: {
    '@type': 'Organization',
    name: 'Tercer Tiempo FC',
    logo: {
      '@type': 'ImageObject',
      url: 'https://tercertiempofc.com/escudo-v2.png',
    },
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://tercertiempofc.com/?s={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
});

export default StructuredData;
