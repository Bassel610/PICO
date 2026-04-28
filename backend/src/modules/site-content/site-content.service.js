import { siteContentRepository } from './site-content.repository.js';

const DEFAULTS = {
  footer: {
    slug: 'footer',
    title: 'Footer',
    content: {
      tagline: 'Fresh organic produce delivered to your door.',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
      social: [],
      copyright: `© ${new Date().getFullYear()} Pico. All rights reserved.`,
    },
  },
  about: { slug: 'about', title: 'About', content: {} },
  contact: { slug: 'contact', title: 'Contact', content: {} },
  privacy: { slug: 'privacy', title: 'Privacy Policy', content: {} },
  terms: { slug: 'terms', title: 'Terms of Service', content: {} },
  'home-hero': { slug: 'home-hero', title: 'Hero', content: {} },
};

export const siteContentService = {
  async get(slug) {
    const doc = await siteContentRepository.findBySlug(slug);
    return doc ?? DEFAULTS[slug];
  },

  async list() {
    return siteContentRepository.listAll();
  },

  async upsert(slug, payload) {
    return siteContentRepository.upsert(slug, payload);
  },
};
