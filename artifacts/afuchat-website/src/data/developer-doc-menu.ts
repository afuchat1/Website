const DOCS_ROOT = '/developers/docs';

export const DEVELOPER_DOC_MENU = [
  { title: 'Overview', href: `${DOCS_ROOT}/overview` },
  { title: 'Products', href: `${DOCS_ROOT}/products` },
  { title: 'APIs', href: `${DOCS_ROOT}/apis` },
  { title: 'SDKs', href: `${DOCS_ROOT}/sdks` },
  { title: 'Integrations', href: `${DOCS_ROOT}/integrations` },
  { title: 'Guides', href: `${DOCS_ROOT}/guides` },
  { title: 'Architecture', href: `${DOCS_ROOT}/architecture` },
  { title: 'Infrastructure', href: `${DOCS_ROOT}/infrastructure` },
  { title: 'Technologies', href: `${DOCS_ROOT}/technologies` },
  { title: 'Updates', href: `${DOCS_ROOT}/updates` },
] as const;
