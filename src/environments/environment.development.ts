const apiBaseUrl = 'https://api.xmdigitals.com';
const imageCdnBaseUrl = 'https://xmdigitals.com/cdn-image';
const serviceV1 = 'v1';

export const environment = {
  production: true,
  imageCdnBaseUrl,
  useImageTransform: true,
  apiBaseUrl,
  
  serviceV1,
  serviceContactUs: `${apiBaseUrl}/api/${serviceV1}/contact-us`,
};