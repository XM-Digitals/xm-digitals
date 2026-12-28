export type SchemaNode = Record<string, any>;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSchemaInput {
  path: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  extraNodes?: SchemaNode[];
  pageOverrides?: SchemaNode;
  includeLocalBusiness?: boolean;
}

export const SITE_URL = 'https://xmdigitals.com';
export const SITE_NAME = 'XM Digitals';
export const SITE_LOGO_URL = `${SITE_URL}/assets/images/xm-digitals-center.png`;
export const SITE_ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const SITE_LOCALBUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const SITE_WEBSITE_ID = `${SITE_URL}/#website`;

export function formatSeoTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

/**
 * Semua URL halaman non-root memakai trailing slash agar konsisten dengan
 * static hosting GitHub Pages, canonical, sitemap.xml, dan JSON-LD.
 */
export function toPageUrl(pathOrUrl: string): string {
  const cleanPath = pathOrUrl
    .replace(/^https?:\/\/[^/]+/i, '')
    .split(/[?#]/)[0]
    .replace(/^\/+|\/+$/g, '');

  return cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`;
}

export function toImageUrl(raw?: string, fallback = SITE_LOGO_URL): string {
  const value = (raw || fallback).trim();
  if (/^https?:\/\//i.test(value)) return value;

  const clean = value.replace(/^\/+/, '');
  if (
    clean.startsWith('assets/') ||
    clean.startsWith('insight/') ||
    clean.startsWith('client/')
  ) {
    return `${SITE_URL}/${clean}`;
  }
  return `${SITE_URL}/assets/images/${clean}`;
}

export function toOgImageUrl(imageUrl: string): string {
  return imageUrl.replace(/\.webp$/i, '.jpg');
}

export function organizationNode(): SchemaNode {
  return {
    '@type': 'Organization',
    '@id': SITE_ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: SITE_LOGO_URL,
      width: 600,
      height: 60,
    },
    description:
      'End-to-end digital solutions to help businesses build their online presence, operate efficiently, and grow sustainably.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jakarta',
      addressCountry: 'ID',
    },
    sameAs: [
      'https://twitter.com/xmdigitals-indonesia',
      'https://linkedin.com/company/xmdigitals-indonesia',
      'https://instagram.com/xmdigitals-indonesia',
    ],
  };
}

export function localBusinessNode(): SchemaNode {
  return {
    '@type': 'LocalBusiness',
    '@id': SITE_LOCALBUSINESS_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: SITE_LOGO_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jakarta',
      addressCountry: 'ID',
    },
    parentOrganization: { '@id': SITE_ORGANIZATION_ID },
  };
}

export function websiteNode(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': SITE_WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en',
    description:
      'Digital solutions for growing businesses — creative, technology, growth, and AI when needed.',
    publisher: { '@id': SITE_ORGANIZATION_ID },
  };
}

export function webPageNode(input: {
  path: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
  pageOverrides?: SchemaNode;
}): SchemaNode {
  const url = toPageUrl(input.path);

  return {
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: 'en',
    ...(input.image ? { image: input.image } : {}),
    isPartOf: { '@id': SITE_WEBSITE_ID },
    about: { '@id': SITE_ORGANIZATION_ID },
    ...(input.pageOverrides ?? {}),
  };
}

export function breadcrumbNode(items: BreadcrumbItem[]): SchemaNode {
  const pageUrl = toPageUrl(items[items.length - 1]?.path || '/');

  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toPageUrl(item.path),
    })),
  };
}

export function serviceNode(input: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  image: string;
}): SchemaNode {
  const url = toPageUrl(input.path);

  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    url,
    image: input.image,
    serviceType: input.serviceType,
    description: input.description,
    provider: { '@id': SITE_ORGANIZATION_ID },
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
  };
}

export function articleNode(input: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
}): SchemaNode {
  const url = toPageUrl(input.path);

  return {
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: input.headline,
    description: input.description,
    image: [input.image],
    inLanguage: 'en',
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { '@id': SITE_ORGANIZATION_ID },
    publisher: { '@id': SITE_ORGANIZATION_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  };
}

export function buildPageSchema(input: PageSchemaInput): SchemaNode {
  const nodes: SchemaNode[] = [organizationNode(), websiteNode()];
  if (input.includeLocalBusiness) nodes.push(localBusinessNode());

  const pageUrl = toPageUrl(input.path);
  const pageNode = webPageNode(input);
  if (input.breadcrumbs?.length) {
    pageNode['breadcrumb'] = { '@id': `${pageUrl}#breadcrumb` };
  }
  nodes.push(pageNode);

  if (input.breadcrumbs?.length) {
    nodes.push(breadcrumbNode(input.breadcrumbs));
  }
  if (input.extraNodes?.length) {
    nodes.push(...input.extraNodes);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
