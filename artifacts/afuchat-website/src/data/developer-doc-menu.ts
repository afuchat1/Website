const DOCS_ROOT = '/developers/docs';

export const DEVELOPER_DOC_MENU_GROUPS = [
  {
    title: 'Products',
    href: `${DOCS_ROOT}/products`,
    items: [
      { title: 'AfuChat', href: `${DOCS_ROOT}/products/afuchat` },
      { title: 'Engagera', href: `${DOCS_ROOT}/products/engagera` },
      { title: 'Cloud', href: `${DOCS_ROOT}/products/cloud` },
      { title: 'Mail', href: `${DOCS_ROOT}/products/mail` },
      { title: 'Identity', href: `${DOCS_ROOT}/products/identity` },
      { title: 'Search', href: `${DOCS_ROOT}/products/search` },
      { title: 'Mini', href: `${DOCS_ROOT}/products/mini` },
      { title: 'Movies', href: `${DOCS_ROOT}/products/movies` },
      { title: 'Desk', href: `${DOCS_ROOT}/products/desk` },
      { title: 'BOS', href: `${DOCS_ROOT}/products/bos` },
      { title: 'Mall', href: `${DOCS_ROOT}/products/mall` },
      { title: 'Ads', href: `${DOCS_ROOT}/products/ads` },
      { title: 'Payments', href: `${DOCS_ROOT}/products/payments` },
    ],
  },
  {
    title: 'Build',
    href: `${DOCS_ROOT}/apis`,
    items: [
      { title: 'APIs', href: `${DOCS_ROOT}/apis` },
      { title: 'SDKs', href: `${DOCS_ROOT}/sdks` },
      { title: 'Integrations', href: `${DOCS_ROOT}/integrations` },
      { title: 'Guides', href: `${DOCS_ROOT}/guides` },
    ],
  },
  {
    title: 'Platform',
    href: `${DOCS_ROOT}/architecture`,
    items: [
      { title: 'Architecture', href: `${DOCS_ROOT}/architecture` },
      { title: 'Infrastructure', href: `${DOCS_ROOT}/infrastructure` },
      { title: 'Technologies', href: `${DOCS_ROOT}/technologies` },
    ],
  },
] as const;
