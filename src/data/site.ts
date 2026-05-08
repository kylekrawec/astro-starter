export interface Site {
  name: string;
  description: string;
  locale: string;
  image: string;
  imageAlt: string;
  email: string;
  phone: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
}

const site = {
  name: '',
  description: '',
  locale: 'en_US',
  image: 'https://example.com/og-image.png',
  imageAlt: 'Example site',
  email: '',
  phone: '',
  address: {
    streetAddress: '',
    addressLocality: '',
    addressRegion: '',
    postalCode: '',
    addressCountry: '',
  },
} as const satisfies Site;

export default site;
