const baseUrl = 'https://xmdigitals.com';
const apiBaseUrl = 'https://api.xmdigitals.com';
const imageCdnBaseUrl = 'https://xmdigitals.com/cdn-image';
const serviceV1 = 'v1';

export const Environment = {
  production: false,
  imageCdnBaseUrl,
  useImageTransform: true,
  apiBaseUrl,
  
  serviceV1,
  serviceContactUs: `${apiBaseUrl}/api/${serviceV1}/contact-us`,
  serviceAiEstimator: `${apiBaseUrl}/api/${serviceV1}/ai-estimator`,
  serviceSitemap: `${baseUrl}/sitemap.xml`,
  serviceInsight: `${apiBaseUrl}/api/${serviceV1}/insight`,
};