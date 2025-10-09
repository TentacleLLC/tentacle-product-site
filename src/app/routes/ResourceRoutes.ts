export const RESOURCES_ROUTES = {
  BLOG: {
    title: 'Tentacle Blog',
    path: 'blog',
  },
  ARTICLE: {
    title: 'Blog Article',
    path: 'blog/post/:id',
  },
  CASE_STUDIES: {
    title: 'Case Studies',
    path: 'case-studies',
  },
  GDPR_LIBRARY: {
    title: 'GDPR Documentation',
    path: 'resources/gdpr',
  },
  FREQUENTLY_ASKED: {
    title: 'Frequently Asked Questions',
    path: 'resources/frequently-asked-questions',
  },
  TERMS_AND_DEFS: {
    title: 'Terms & Definitions',
    path: 'resources/terms-and-definitions',
  },
  GUIDES: {
    title: 'InfoSec Guides',
    path: 'resources/guides',
  },
  GUIDE: {
    title: 'Tentacle Guides',
    path: 'resources/guides/guide/:id',
  },
};

export const RESOURCES_NAVBAR_DROPDOWN = {
  title: 'Resources',
  listRoutes: [
    RESOURCES_ROUTES.BLOG,
    RESOURCES_ROUTES.CASE_STUDIES,
    RESOURCES_ROUTES.GUIDES,
    RESOURCES_ROUTES.TERMS_AND_DEFS,
    RESOURCES_ROUTES.GDPR_LIBRARY,
  ],
};
