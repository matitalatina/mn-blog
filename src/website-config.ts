import { SITE_URL } from '../site.mjs';

export interface WebsiteConfig {
  title: string;
  coverImage?: string;
  logo: string;
  lang: string;
  siteUrl: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
  showSubscribe: boolean;
  mailchimpAction?: string;
  mailchimpName?: string;
  mailchimpEmailFieldName?: string;
  googleSiteVerification?: string;
  umamiScriptUrl?: string;
  umamiWebsiteId?: string;
  footer?: string;
}

const config: WebsiteConfig = {
  title: 'Mattia Natali',
  coverImage: 'img/blog-cover.jpg',
  logo: 'img/ghost-logo.png',
  lang: 'it',
  siteUrl: SITE_URL.replace(/\/$/, ''),
  facebook: 'https://www.facebook.com/mattianatali.dev/',
  twitter: 'https://twitter.com/matitalatina',
  linkedin: 'https://www.linkedin.com/in/mattian/',
  github: 'https://github.com/matitalatina/',
  showSubscribe: true,
  mailchimpAction:
    'https://gmail.us4.list-manage.com/subscribe/post?u=a8dbd77c4662328d660883c64&id=31345af945',
  mailchimpName: 'b_a8dbd77c4662328d660883c64_31345af945',
  mailchimpEmailFieldName: 'EMAIL',
  googleSiteVerification: 'GoogleCode',
  umamiScriptUrl: 'https://umami.serina.mattianatali.com/script.js',
  umamiWebsiteId: '666e17cb-d94b-4640-9fe4-00dd58d496ae',
  footer: '',
};

export default config;
