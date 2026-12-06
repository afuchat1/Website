import { illSvcAfucloud } from '@/data/illustrations';

export type DocsSection = {
  id: string;
  title: string;
  body: string;
  bullets?: string[];
};

export type DeveloperDoc = {
  title: string;
  pageTitle?: string;
  href: string;
  description: string;
  group: string;
  status: 'Coming soon' | 'Conceptual';
  breadcrumbs: string[];
  sections: DocsSection[];
  illustration?: string;
  illustrationAlt?: string;
};

type CatalogItem = {
  slug: string;
  title: string;
  description: string;
  owner?: string;
  capabilities?: string[];
};

const DOCS_ROOT = '/developers/docs';
const toHref = (group: string, slug: string) => `${DOCS_ROOT}/${group}/${slug}`;

function section(id: string, title: string, body: string, bullets?: string[]): DocsSection {
  return { id, title, body, ...(bullets ? { bullets } : {}) };
}

function createProductDoc(item: CatalogItem): DeveloperDoc {
  const name = item.title;
  const isPayments = item.slug === 'payments';
  const isCloud = item.slug === 'cloud';
  const title = isPayments ? 'Payments' : name;
  const capabilities = item.capabilities ?? [];

  return {
    title,
    ...(isCloud ? { pageTitle: 'AfuCloud' } : {}),
    href: toHref('products', item.slug),
    description: isCloud
      ? 'Your files, everywhere. Secure, reliable, and blazingly fast cloud storage for all your devices.'
      : item.description,
    group: 'Products',
    status: 'Coming soon',
    breadcrumbs: ['Products', title],
    illustration: item.slug === 'afuchat'
      ? '/assets/developer-docs/platform-map-clean.png'
      : isCloud ? illSvcAfucloud : undefined,
    ...(isCloud ? { illustrationAlt: 'AfuCloud product illustration' } : {}),
    sections: [
      section(
        'overview',
        'Overview',
        isCloud
          ? 'AfuCloud is AfuChat’s cloud-storage product for keeping files available across devices. Its product description emphasizes secure, reliable storage and the promise “Your files, everywhere.” Developer integrations remain conceptual; no production API contract is published.'
          : `${item.description} This page describes the product direction and integration concepts; it does not represent a production API contract.`,
        isCloud
          ? ['Product features: Auto Sync, Zero Knowledge Encryption, and Smart Organization.', 'Intended users include people managing files across devices and developers evaluating future integrations.']
          : ['Intended users: developers, product teams, and organizations evaluating the AfuChat ecosystem.', `Owning product: ${isPayments ? 'Payments' : name}.`],
      ),
      section(
        'capabilities',
        'Capabilities',
        isCloud
          ? 'AfuCloud lists the features below. Their exact behavior, supported clients, limits, and technical contracts have not been published.'
          : `The following areas describe the intended scope of ${title}. Availability and exact behavior must be confirmed before implementation.`,
        isCloud
          ? [
              'Auto Sync — automatic file syncing is a named product feature; sync timing and supported clients are not specified.',
              'Zero Knowledge Encryption — listed as a product feature; key handling, recovery, and sharing behavior are not specified.',
              'Smart Organization — listed as a product feature; organization rules and metadata are not specified.',
              'File storage, sharing, and access controls are part of the documented Cloud scope; no production data model is published.',
            ]
          : capabilities,
      ),
      section(
        'workflows',
        'Workflows and architecture',
        isCloud
          ? 'AfuCloud is positioned around keeping files accessible across devices. Auto Sync and Smart Organization are listed product capabilities; exact file-selection, sharing, synchronization, and organization behavior is not documented.'
          : isPayments
          ? 'Payments is one unified product. Balance funding, payment processing, transfers, commerce, utilities, and travel booking are documented as capabilities within Payments—not as separate products or API families.'
          : `A typical ${title} integration is expected to connect an application to the relevant AfuChat capability, handle authorization and user intent, then present a clear result. The detailed flow, supported clients, and service boundaries are not yet published.`,
        isCloud
          ? ['Treat any developer workflow as conceptual until a verified Cloud reference is published.', 'Do not infer sync timing, selective-sync behavior, upload steps, or sharing permission rules.']
          : isPayments
          ? [
              'External providers may fund a user’s existing AfuChat payment balance.',
              'Travel bookings must be paid from that existing balance at the point of booking; an external provider must not replace it as the booking payment source.',
              'Collections, transfers, bills, commerce, and booking records remain within the unified Payments product.',
            ]
          : ['Conceptual architecture only; service boundaries are not yet a published contract.', 'Use the related guides and APIs as planning material until an availability notice changes.'],
      ),
      section(
        'resources-and-events',
        'Resources and events',
        isCloud
          ? 'No file identifiers, object schemas, upload or download contracts, event names, size limits, retention rules, or versioning behavior have been published.'
          : 'Resource names, data fields, event payloads, delivery guarantees, and retention rules have not been published. Do not build against assumed schemas.',
        isCloud
          ? ['Cloud API and Storage API entries are conceptual references only.', 'Do not build against assumed file metadata or event payloads.']
          : ['No production resource model is specified here.', 'Event and notification behavior is subject to a future technical reference.'],
      ),
      section(
        'security',
        'Security and permissions',
        isCloud
          ? 'The public product listing names Zero Knowledge Encryption. This developer documentation does not specify algorithms, key ownership, recovery, access scopes, or sharing permissions.'
          : 'Integrations should follow least-privilege access, secure credential handling, and clear user consent. Exact scopes, authorization flows, and compliance details will be documented when available.',
        isCloud
          ? ['Do not infer encryption or key-management implementation details.', 'Protect credentials and user files in any future integration.']
          : ['Do not place credentials in client-side code.', 'Treat conceptual examples as planning guidance, not security certification.'],
      ),
      section(
        'availability',
        'Availability',
        isCloud
          ? 'AfuCloud has a product listing, but this developer page does not confirm public API or SDK availability. No launch date, pricing, country coverage, endpoint, package, or credential is published here.'
          : 'This product documentation is a forward-looking overview. It does not confirm production availability, launch dates, pricing, country coverage, or provider agreements.',
        ['Status: Coming soon.', 'No production endpoints, package names, or credentials are provided.'],
      ),
    ],
  };
}

const productCatalog: CatalogItem[] = [
  {
    slug: 'afuchat',
    title: 'AfuChat',
    description: 'A social and messaging experience bringing conversations, communities, updates, and connected services together.',
    capabilities: ['Direct and group conversations', 'Community and social experiences', 'Real-time communication concepts', 'Connected product experiences'],
  },
  {
    slug: 'engagera',
    title: 'Engagera',
    description: 'Engagera by AfuChat is the ecosystem’s AI product and assistant experience.',
    capabilities: ['AI-assisted experiences', 'Context-aware interactions', 'Agent and automation concepts', 'Responsible integration patterns'],
  },
  {
    slug: 'cloud',
    title: 'Cloud',
    description: 'AfuCloud provides secure cloud storage for files across your devices.',
    capabilities: [
      'Auto Sync',
      'Zero Knowledge Encryption',
      'Smart Organization',
      'File storage, sharing, and access controls',
    ],
  },
  {
    slug: 'mail',
    title: 'Mail',
    description: 'Mail covers email experiences and the related developer communication concepts.',
    capabilities: ['Email workflows', 'SMTP concepts', 'Message delivery and notifications', 'Identity-aware communication'],
  },
  {
    slug: 'identity',
    title: 'Identity',
    description: 'Identity covers account identity, authentication concepts, and access across connected products.',
    capabilities: ['Account and identity concepts', 'Authentication standards', 'Authorization and permissions', 'Organization identity'],
  },
  {
    slug: 'search',
    title: 'Search',
    description: 'Search describes discovery across content and services in the AfuChat ecosystem.',
    capabilities: ['Search and discovery concepts', 'Query and result modeling', 'Content discovery', 'Relevance and safety considerations'],
  },
  {
    slug: 'mini',
    title: 'Mini',
    description: 'Mini documents the concept of lightweight program experiences connected to AfuChat.',
    capabilities: ['Mini program concepts', 'Embedded experiences', 'Capability boundaries', 'Application lifecycle concepts'],
  },
  {
    slug: 'movies',
    title: 'Movies',
    description: 'Movies documents media discovery and viewing concepts within the AfuChat ecosystem.',
    capabilities: ['Media discovery concepts', 'Catalog and metadata concepts', 'Playback integrations', 'User preference concepts'],
  },
  {
    slug: 'desk',
    title: 'Desk',
    description: 'Desk covers support and service workflow concepts for people and organizations.',
    capabilities: ['Service workflow concepts', 'Customer communication', 'Case and request handling', 'Operational notifications'],
  },
  {
    slug: 'bos',
    title: 'BOS',
    description: 'BOS describes business operating and organization workflow concepts.',
    capabilities: ['Organization workflows', 'Business operations concepts', 'Roles and permissions', 'Operational reporting concepts'],
  },
  {
    slug: 'mall',
    title: 'Mall',
    description: 'Mall documents marketplace and commerce concepts across sellers, products, and orders.',
    capabilities: ['Marketplace concepts', 'Seller and catalog workflows', 'Order and commerce concepts', 'Payments integration'],
  },
  {
    slug: 'ads',
    title: 'Ads',
    description: 'Ads describes advertising and campaign concepts across the AfuChat ecosystem.',
    capabilities: ['Campaign and placement concepts', 'Audience and consent considerations', 'Measurement concepts', 'Brand safety'],
  },
  {
    slug: 'payments',
    title: 'Payments',
    description: 'Payments is the single product home for balances, funding, transactions, commerce, utilities, and booking payments.',
    capabilities: [
      'Payment processing, provider connections, collections, and disbursements',
      'Balances, funding, transfers, records, statements, and receipts',
      'Merchant, order, marketplace, payment-link, and QR payment concepts',
      'Bills and utilities, including electricity, water, internet, airtime, data, and television',
      'Travel discovery and booking workflows with payment from the existing AfuChat balance',
      'Payment status, confirmations, reconciliation, refunds, recurring payments, and notifications',
    ],
  },
];

const apiCatalog: CatalogItem[] = [
  { slug: 'account', title: 'Account API', description: 'Conceptual account-related operations and resource boundaries.', owner: 'Identity' },
  { slug: 'authentication', title: 'Authentication API', description: 'Authentication concepts and access lifecycle responsibilities.', owner: 'Identity' },
  { slug: 'identity', title: 'Identity API', description: 'Identity resources, verification concepts, and permissions.', owner: 'Identity' },
  { slug: 'social', title: 'Social API', description: 'Social content and relationship concepts.', owner: 'AfuChat' },
  { slug: 'messaging', title: 'Messaging API', description: 'Messaging workflows and conversation concepts.', owner: 'AfuChat' },
  { slug: 'communication', title: 'Communication API', description: 'Cross-channel communication concepts.', owner: 'AfuChat' },
  { slug: 'real-time', title: 'Real-Time API', description: 'Real-time delivery concepts, including WebSockets and server-sent events.', owner: 'Shared infrastructure' },
  { slug: 'ai', title: 'AI API', description: 'AI product integration concepts for Engagera by AfuChat.', owner: 'Engagera' },
  { slug: 'agents', title: 'Agents API', description: 'Agent and automation integration concepts.', owner: 'Engagera' },
  { slug: 'payments', title: 'Payments API', description: 'The unified API family for balances, funding, transfers, transactions, merchants, QR payments, refunds, bills, and booking payments.', owner: 'Payments' },
  { slug: 'bills-utilities', title: 'Bills and Utilities API', description: 'Utility payment concepts organized under the unified Payments API family.', owner: 'Payments' },
  { slug: 'travel-booking', title: 'Travel and Booking API', description: 'Travel discovery and booking concepts with payment from an existing AfuChat balance.', owner: 'Payments' },
  { slug: 'email', title: 'Email API', description: 'Email workflow and delivery concepts.', owner: 'Mail' },
  { slug: 'smtp', title: 'SMTP API', description: 'SMTP integration concepts and email transport responsibilities.', owner: 'Mail' },
  { slug: 'cloud', title: 'Cloud API', description: 'Cloud product integration concepts.', owner: 'Cloud' },
  { slug: 'hosting', title: 'Hosting API', description: 'Hosting and application runtime concepts.', owner: 'Cloud' },
  { slug: 'deployment', title: 'Deployment API', description: 'Deployment lifecycle and status concepts.', owner: 'Cloud' },
  { slug: 'storage', title: 'Storage API', description: 'File, object, and storage access concepts.', owner: 'Cloud' },
  { slug: 'database', title: 'Database API', description: 'Database connectivity and data access concepts.', owner: 'Shared infrastructure' },
  { slug: 'search', title: 'Search API', description: 'Search and discovery integration concepts.', owner: 'Search' },
  { slug: 'media', title: 'Media API', description: 'Media processing and delivery concepts.', owner: 'Shared infrastructure' },
  { slug: 'notifications', title: 'Notifications API', description: 'Notification preferences and delivery concepts.', owner: 'Shared infrastructure' },
  { slug: 'webhooks', title: 'Webhooks API', description: 'Event notification and webhook integration concepts.', owner: 'Shared infrastructure' },
  { slug: 'commerce', title: 'Commerce API', description: 'Commerce and order workflow concepts.', owner: 'Mall' },
  { slug: 'marketplace', title: 'Marketplace API', description: 'Marketplace and seller workflow concepts.', owner: 'Mall' },
  { slug: 'subscription', title: 'Subscription API', description: 'Subscription lifecycle and commerce concepts.', owner: 'Payments' },
  { slug: 'analytics', title: 'Analytics API', description: 'Analytics and measurement concepts.', owner: 'Shared infrastructure' },
  { slug: 'monitoring', title: 'Monitoring API', description: 'Monitoring and observability concepts.', owner: 'Shared infrastructure' },
  { slug: 'security', title: 'Security API', description: 'Security-related integration concepts and boundaries.', owner: 'Shared infrastructure' },
  { slug: 'developer', title: 'Developer API', description: 'Developer-platform concepts and future reference areas.', owner: 'Developer platform' },
  { slug: 'mini-program', title: 'Mini Program API', description: 'Mini program lifecycle and capability concepts.', owner: 'Mini' },
  { slug: 'location', title: 'Location API', description: 'Location and geospatial service concepts.', owner: 'Shared infrastructure' },
  { slug: 'integration', title: 'Integration API', description: 'Integration lifecycle and connected-service concepts.', owner: 'Shared infrastructure' },
  { slug: 'automation', title: 'Automation API', description: 'Automation workflow concepts.', owner: 'Engagera' },
  { slug: 'organization', title: 'Organization API', description: 'Organization, membership, and role concepts.', owner: 'BOS' },
];

const sdkCatalog: CatalogItem[] = [
  ['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['node-js', 'Node.js'],
  ['react', 'React'], ['react-native', 'React Native'], ['python', 'Python'],
  ['php', 'PHP'], ['flutter', 'Flutter'], ['dart', 'Dart'], ['android', 'Android'],
  ['kotlin', 'Kotlin'], ['java', 'Java'], ['ios', 'iOS'], ['swift', 'Swift'],
  ['go', 'Go'], ['ruby', 'Ruby'], ['dotnet-csharp', '.NET / C#'], ['rust', 'Rust'],
].map(([slug, title]) => ({
  slug,
  title: `${title} SDK`,
  description: `SDK planning notes for developers building with ${title}. No published package or version is confirmed.`,
  owner: 'Developer platform',
}));

const technologyCatalog: CatalogItem[] = [
  ['rest', 'REST architecture', 'Resource-oriented API design concepts.'],
  ['websockets', 'WebSockets', 'Persistent bidirectional communication concepts.'],
  ['server-sent-events', 'Server-sent events', 'Server-to-client event stream concepts.'],
  ['webhooks', 'Webhooks', 'Event delivery to developer-managed endpoints.'],
  ['oauth-2', 'OAuth 2.0', 'Delegated authorization concepts and security considerations.'],
  ['openid-connect', 'OpenID Connect', 'Identity layer concepts built on authorization standards.'],
  ['authentication-standards', 'Authentication standards', 'Authentication and identity standards used in application design.'],
  ['event-driven-architecture', 'Event-driven architecture', 'Events, consumers, and service boundaries.'],
  ['api-versioning', 'API versioning', 'Compatibility and evolution concepts for APIs.'],
  ['error-handling', 'Error handling', 'Reliable error communication and recovery concepts.'],
  ['json-data-formats', 'JSON and data formats', 'Data representation and interchange concepts.'],
  ['file-transfer', 'File transfer', 'File and object transfer concepts.'],
  ['real-time-communication', 'Real-time communication', 'Real-time delivery patterns and tradeoffs.'],
  ['idempotency', 'Idempotency', 'Duplicate-safe request processing concepts.'],
  ['pagination', 'Pagination', 'Large collection navigation concepts.'],
  ['rate-limiting', 'Rate limiting', 'Fair-use and request-volume control concepts.'],
  ['security-practices', 'Security practices', 'Baseline secure integration practices.'],
  ['integration-lifecycle', 'Integration lifecycle', 'Planning, implementation, and operational readiness for integrations.'],
].map(([slug, title, description]) => ({ slug, title, description, owner: 'Shared infrastructure' }));

const integrationCatalog: CatalogItem[] = [
  ['afuchat-products', 'AfuChat products', 'Conceptual connections between AfuChat products.'],
  ['external-applications', 'External applications', 'Integration concepts for independent developer applications.'],
  ['business', 'Business integrations', 'Business workflow and organization integration concepts.'],
  ['payment-providers', 'Payment providers', 'Provider connections are conceptual; no agreements or supported providers are confirmed.'],
  ['cloud-infrastructure', 'Cloud infrastructure', 'Cloud deployment and infrastructure integration concepts.'],
  ['ai', 'AI integrations', 'AI service integration concepts for Engagera by AfuChat.'],
  ['communication', 'Communication integrations', 'Messaging and communications integration concepts.'],
  ['commerce', 'Commerce integrations', 'Commerce and marketplace integration concepts.'],
  ['travel', 'Travel integrations', 'Travel discovery and booking integration concepts.'],
  ['data-storage', 'Data and storage integrations', 'Data, file, and storage integration concepts.'],
].map(([slug, title, description]) => ({ slug, title, description, owner: 'Shared infrastructure' }));

const guideCatalog: CatalogItem[] = [
  ['understand-the-ecosystem', 'Understanding the ecosystem', 'A map of AfuChat products and shared infrastructure.'],
  ['architecture', 'AfuChat architecture', 'How to reason about product and shared-infrastructure boundaries.'],
  ['product-integrations', 'Product integration concepts', 'Planning integrations without assuming unpublished contracts.'],
  ['authentication', 'Authentication concepts', 'Identity and access considerations for future integrations.'],
  ['webhooks', 'Webhook concepts', 'Event delivery, verification, and safe consumer design.'],
  ['real-time-communication', 'Real-time communication', 'Choosing between real-time delivery patterns.'],
  ['security', 'Integration security', 'A practical baseline for secure integration planning.'],
  ['payments', 'Payments integration concepts', 'An overview of the unified Payments product.'],
  ['payment-balances', 'Payment balances and funding', 'How funding and balances fit into the Payments ecosystem.'],
  ['transactions-commerce', 'Transactions and commerce', 'Commerce and transaction concepts within Payments.'],
  ['bills-utilities', 'Bills and utilities', 'Utility payment capabilities documented under Payments.'],
  ['travel-booking', 'Travel and booking payments', 'Travel booking payment flow using the existing AfuChat balance.'],
  ['ai-integration', 'AI integration concepts', 'Planning AI and agent integrations with Engagera by AfuChat.'],
  ['cloud-deployment', 'Cloud deployment concepts', 'Cloud and deployment planning for future integrations.'],
  ['storage', 'Storage concepts', 'File, object, and media storage considerations.'],
  ['best-practices', 'Developer best practices', 'General principles for reliable and maintainable integrations.'],
  ['troubleshooting', 'Troubleshooting', 'A structured approach to diagnosing integration issues.'],
].map(([slug, title, description]) => ({ slug, title, description, owner: 'Developer platform' }));

const architectureCatalog: CatalogItem[] = [
  ['ecosystem', 'AfuChat ecosystem', 'Conceptual view of products and shared infrastructure.'],
  ['product-relationships', 'Product relationships', 'How product areas relate without creating duplicate identities.'],
  ['shared-infrastructure', 'Shared infrastructure', 'Conceptual services that support multiple products.'],
  ['afuchat', 'AfuChat architecture', 'Conceptual messaging and social application boundaries.'],
  ['engagera', 'Engagera architecture', 'Conceptual AI and agent system boundaries.'],
  ['cloud', 'Cloud architecture', 'Conceptual storage and cloud infrastructure boundaries.'],
  ['mail', 'Mail architecture', 'Conceptual email workflow and service boundaries.'],
  ['payments', 'Unified Payments architecture', 'One product model for payment capabilities.'],
  ['payment-processing-funding', 'Payment processing and funding', 'Conceptual external funding flow into an AfuChat balance.'],
  ['balances-transfers', 'Balances and transfers', 'Conceptual balance and transfer relationships.'],
  ['merchant-qr-payments', 'Merchant and QR payments', 'Commerce payment concepts within Payments.'],
  ['bills-utilities', 'Bills and utilities', 'Utility payment concepts within Payments.'],
  ['travel-booking-payments', 'Travel and booking payments', 'Booking payment flow using the existing AfuChat balance.'],
  ['identity', 'Identity', 'Conceptual identity and authorization boundaries.'],
  ['mini', 'Mini', 'Conceptual mini program boundaries.'],
  ['search-engagera', 'Search and Engagera', 'Conceptual discovery and AI product relationships.'],
  ['mall-commerce', 'Mall and commerce', 'Conceptual marketplace and commerce relationships.'],
  ['desk-bos', 'Desk and BOS', 'Conceptual service workflow and business operations relationships.'],
  ['external-applications', 'External developer applications', 'Conceptual external application integration path.'],
  ['gateway-authentication', 'Authentication and API gateway', 'Conceptual identity-aware gateway flow.'],
  ['webhooks-events', 'Webhooks and event delivery', 'Conceptual event producer and consumer flow.'],
  ['storage-media', 'Storage and media infrastructure', 'Conceptual storage and media delivery relationships.'],
].map(([slug, title, description]) => ({ slug, title, description, owner: 'Shared infrastructure' }));

const infrastructureCatalog: CatalogItem[] = [
  ['unified-accounts', 'Unified accounts and authentication', 'Account and authentication concepts shared across product experiences.'],
  ['api-gateway', 'API gateway', 'A conceptual entry point for API traffic, identity, and policy.'],
  ['real-time', 'Real-time communication', 'Shared real-time delivery concepts across products.'],
  ['websockets-sse', 'WebSockets and server-sent events', 'Two real-time communication patterns and their conceptual roles.'],
  ['webhooks-events', 'Webhooks and event delivery', 'Shared event delivery and consumer concepts.'],
  ['data-infrastructure', 'Database and data infrastructure', 'Conceptual shared data services and ownership boundaries.'],
  ['storage-files', 'Storage and file management', 'File, object, and access-control concepts.'],
  ['search-discovery', 'Search and discovery', 'Shared discovery and indexing concepts across product areas.'],
  ['media-processing', 'Media processing and delivery', 'Conceptual processing and distribution of media assets.'],
  ['security-permissions', 'Security and permissions', 'Shared identity, permissions, and security principles.'],
  ['analytics-observability', 'Analytics and observability', 'Conceptual monitoring, measurement, and observability capabilities.'],
  ['commerce-subscriptions', 'Commerce and subscriptions', 'Commerce and subscription concepts connected to Payments.'],
  ['maps-geospatial', 'Maps and geospatial services', 'Conceptual location and geospatial capabilities.'],
  ['developer-productivity', 'Developer productivity', 'Tools and workflow concepts that support developers.'],
  ['ai-agents-automation', 'AI agents and automation', 'AI, agent, and automation concepts associated with Engagera.'],
  ['internationalization', 'Internationalization and localization', 'Language, locale, and regionalization concepts.'],
].map(([slug, title, description]) => ({ slug, title, description, owner: 'Shared infrastructure' }));

function createApiDoc(item: CatalogItem): DeveloperDoc {
  const owner = item.owner ?? 'Shared infrastructure';
  const paymentApi = item.slug === 'payments';
  return {
    title: item.title,
    href: toHref('apis', item.slug),
    description: item.description,
    group: 'APIs',
    status: 'Coming soon',
    breadcrumbs: ['APIs', item.title],
    sections: [
      section('purpose', 'Purpose and ownership', `${item.description} This category is assigned to ${owner}; it is a documentation grouping, not a published API contract.`, ['Owner: ' + owner, 'Status: Coming soon.']),
      section('workflows', 'Intended workflows', 'The API family is intended to organize related developer workflows. Exact operations, request methods, parameters, and response bodies have not been published.', paymentApi ? ['Payment processing, balances, funding, transfers, transactions, merchant and QR payment concepts, refunds, bills, and travel bookings belong to Payments.', 'Do not split out Wallet, ACoin, Merchant, or QR Payments API identities.', 'Travel bookings use the user’s existing AfuChat payment balance at booking time.'] : ['Use this page to understand intended boundaries only.', 'Wait for a verified reference before building a production integration.']),
      section('resources', 'Conceptual resources and events', 'Resource names, fields, identifiers, event names, payloads, delivery guarantees, and retention periods are not specified. Do not infer schemas from this overview.', ['No production HTTP endpoints or methods are listed.', 'No credentials, request examples, or response examples are invented.']),
      section('security', 'Authentication and security', 'Authentication and authorization details depend on the published API contract. Apply least privilege, protect credentials, and obtain user consent in any future implementation.', ['Scopes and token lifetimes are not yet published.', 'Do not expose secrets in browser code.']),
      section('related', 'Related documentation', `Explore the ${owner} product page, shared technology references, and guides for planning context. These materials remain conceptual until a page is explicitly marked available.`),
      section('availability', 'Availability', 'This API category is not confirmed as publicly available. No production endpoint, release date, pricing, or country coverage is asserted.'),
    ],
  };
}

function createSdkDoc(item: CatalogItem): DeveloperDoc {
  const sdkName = item.title.replace(/ SDK$/, '');
  return {
    title: item.title,
    href: toHref('sdks', item.slug),
    description: item.description,
    group: 'SDKs',
    status: 'Coming soon',
    breadcrumbs: ['SDKs', item.title],
    sections: [
      section('overview', 'Overview', `${item.description} This page outlines the intended developer audience and planning considerations only.`),
      section('capabilities', 'Intended capabilities', `A future ${sdkName} SDK reference may describe supported products, initialization, resource helpers, and error handling after packages and contracts are published.`, ['No package name or version is confirmed.', 'No installation command is provided.']),
      section('authentication', 'Authentication considerations', 'Authentication should follow the official product’s authorization model and keep credentials out of client bundles. Exact flows and supported scopes are not yet documented.'),
      section('related', 'Related documentation', 'Review the relevant product and API family pages for conceptual context. Do not treat those pages as a substitute for a published SDK reference.'),
      section('availability', 'Availability', 'Status: Coming soon. No published SDK, release date, or support matrix is confirmed.'),
    ],
  };
}

function createTechnologyDoc(item: CatalogItem, group = 'Technologies'): DeveloperDoc {
  return {
    title: item.title,
    href: toHref('technologies', item.slug),
    description: item.description,
    group,
    status: 'Conceptual',
    breadcrumbs: ['Technologies', item.title],
    sections: [
      section('overview', 'Overview', `${item.description} This reference gives general integration guidance and does not claim a specific AfuChat implementation.`),
      section('design', 'Design considerations', 'Choose clear contracts, define failure behavior, document trust boundaries, and make state changes observable. Validate these choices against the product’s eventual published API reference.', ['Keep compatibility and versioning in mind.', 'Use explicit timeouts, retries, and error handling appropriate to the protocol.', 'Avoid assumptions about unpublished service behavior.']),
      section('security', 'Security considerations', 'Apply secure defaults, validate untrusted input, limit permissions, and protect user data. Product-specific requirements will be documented with verified implementation details.'),
      section('availability', 'Status', 'Conceptual technical guidance. This page does not imply an AfuChat endpoint or service is available.'),
    ],
  };
}

function createIntegrationDoc(item: CatalogItem): DeveloperDoc {
  return {
    title: item.title,
    href: toHref('integrations', item.slug),
    description: item.description,
    group: 'Integrations',
    status: 'Coming soon',
    breadcrumbs: ['Integrations', item.title],
    sections: [
      section('overview', 'Overview', `${item.description} This directory distinguishes integration concepts from verified, available connections.`),
      section('boundaries', 'Integration boundaries', 'A production integration needs a verified provider, explicit data flows, clear ownership, and documented failure and support behavior. Those details are not confirmed here.', ['No provider agreement or supported vendor is asserted.', 'Payment-related integrations belong under the unified Payments product.']),
      section('security', 'Security and data handling', 'Assess permissions, consent, data minimization, retention, and credential handling before implementing an integration. Confirm legal and operational requirements with the relevant provider.'),
      section('availability', 'Availability', 'Status: Coming soon. This entry is a planning category, not a confirmation that a connector exists.'),
    ],
  };
}

function createGuideDoc(item: CatalogItem): DeveloperDoc {
  const isTravel = item.slug === 'travel-booking';
  const isPayment = ['payments', 'payment-balances', 'transactions-commerce', 'bills-utilities', 'travel-booking'].includes(item.slug);
  return {
    title: item.title,
    href: toHref('guides', item.slug),
    description: item.description,
    group: 'Guides',
    status: 'Conceptual',
    breadcrumbs: ['Guides', item.title],
    illustration: item.slug === 'architecture' ? '/assets/developer-docs/integration-flow-clean.png' : undefined,
    sections: [
      section('overview', 'Overview', `${item.description} This guide explains the concepts to consider before a verified integration reference is available.`),
      section('plan', 'Plan the integration', 'Start by identifying the owning product, the user outcome, the information that must move between systems, and the trust boundary. Confirm availability and contract details before implementation.', ['Choose the product and API family that own the capability.', 'Map user consent, permissions, and failure states.', 'Do not infer endpoints, package names, or data schemas.']),
      section('workflow', 'Workflow and architecture', isTravel
        ? 'Travel booking payment source: the user’s existing AfuChat payment balance. The user funds that balance before booking. An external payment provider may help fund the balance, but it does not replace the balance as the payment source during booking.'
        : isPayment
          ? 'Payment capabilities are organized within the single Payments product. Balance funding, transactions, commerce, utilities, and booking flows should not create separate product identities.'
          : 'Keep the integration loosely coupled, make state transitions explicit, and design for retries and partial failures. Confirm the exact workflow with the published product reference before implementation.'),
      section('security', 'Security and reliability', 'Use least privilege, secure secret storage, explicit timeouts, and auditable error handling. Product-specific scopes, retry guarantees, and service-level commitments are not yet published.'),
      section('availability', 'Status', 'Conceptual guidance only. No production endpoint, launch date, price, country coverage, or provider agreement is implied.'),
    ],
  };
}

function createArchitectureDoc(item: CatalogItem): DeveloperDoc {
  const payment = ['payments', 'payment-processing-funding', 'balances-transfers', 'merchant-qr-payments', 'bills-utilities', 'travel-booking-payments'].includes(item.slug);
  const flows: Record<string, string[]> = {
    ecosystem: ['Developers and organizations', 'Documentation and future APIs', 'AfuChat product families', 'Shared infrastructure', 'People and teams'],
    'product-relationships': ['AfuChat products', 'Product-owned capabilities', 'Shared infrastructure', 'Connected user experiences'],
    'shared-infrastructure': ['User and organization identity', 'Gateway and shared services', 'Product-owned systems', 'Events and observability'],
    afuchat: ['AfuChat client', 'Identity and permissions', 'Messaging and social capabilities', 'Real-time delivery concepts'],
    engagera: ['Engagera experience', 'Agent orchestration concepts', 'Authorized tools and services', 'User-facing result'],
    cloud: ['Developer or product client', 'Access and permissions', 'Cloud storage concepts', 'File and media delivery'],
    mail: ['Application workflow', 'Mail product concepts', 'Delivery and status concepts', 'Notifications and records'],
    payments: ['Payment request or user action', 'Unified Payments capabilities', 'Balance and transaction records', 'Confirmation and notifications'],
    'payment-processing-funding': ['External provider may fund balance', 'Funding verification concepts', 'Existing AfuChat payment balance', 'Payments records and notifications'],
    'balances-transfers': ['Source balance', 'Authorization and validation', 'Destination balance', 'Payments transaction records'],
    'merchant-qr-payments': ['Merchant or order context', 'QR or payment link', 'Payment from AfuChat balance', 'Merchant confirmation'],
    'bills-utilities': ['User selects a bill', 'Provider and bill verification concepts', 'Payment from AfuChat balance', 'Receipt and status notification'],
    'travel-booking-payments': ['User funds existing AfuChat balance', 'User selects a travel booking', 'Booking is paid from AfuChat balance', 'Confirmation and Payments records'],
    identity: ['Account identity', 'Authentication concepts', 'Authorization and permissions', 'Product access'],
    mini: ['AfuChat experience', 'Mini program boundary', 'Permissioned capability', 'Connected product services'],
    'search-engagera': ['User query', 'Search and discovery concepts', 'Engagera assistance (conceptual)', 'Relevant response'],
    'mall-commerce': ['Marketplace discovery', 'Seller and order concepts', 'Payments for checkout', 'Fulfilment updates'],
    'desk-bos': ['Service request', 'Desk workflow concepts', 'BOS organization operations', 'Status and communication'],
    'external-applications': ['External developer application', 'Identity-aware gateway', 'Product API family', 'Events and webhook concepts'],
    'gateway-authentication': ['User or application identity', 'Authentication and consent', 'Gateway policy concepts', 'Product capability'],
    'webhooks-events': ['Product event', 'Event delivery service', 'Retry and delivery status concepts', 'Developer-managed consumer'],
    'storage-media': ['Client upload or request', 'Storage access policy', 'Media processing concepts', 'Authorized delivery'],
  };
  const flow = flows[item.slug] ?? ['Developer or product client', 'Identity and gateway concepts', 'Product capability', 'Events and shared services'];

  return {
    title: item.title,
    href: toHref('architecture', item.slug),
    description: item.description,
    group: 'Architecture',
    status: 'Conceptual',
    breadcrumbs: ['Architecture', item.title],
    sections: [
      section('overview', 'Overview', `${item.description} This diagram is conceptual and does not represent a verified deployment topology.`),
      section('diagram', 'Conceptual flow', 'The following stages describe the relationship at a high level. Names and boundaries are illustrative; production systems and contracts are not confirmed.', flow),
      section('boundaries', 'System boundaries', payment
        ? 'All payment processing, balances, funding, transfers, commerce, utility, and booking-payment capabilities belong to the unified Payments product. The architecture must not introduce separate Wallet or ACoin product/API identities.'
        : 'Treat each product as an independently owned capability connected through shared infrastructure where appropriate. Specific service boundaries, data stores, and network topology are not published.'),
      section('availability', 'Status', 'Conceptual architecture only. This diagram does not confirm production availability, integrations, or provider relationships.'),
    ],
  };
}

const overviewDoc: DeveloperDoc = {
  title: 'Overview',
  href: `${DOCS_ROOT}/overview`,
  description: 'A guide to the AfuChat developer ecosystem, its product families, and the status of technical references.',
  group: 'Start here',
  status: 'Conceptual',
  breadcrumbs: ['Start here', 'Overview'],
  illustration: '/assets/developer-docs/platform-map-clean.png',
  sections: [
    section('ecosystem', 'The ecosystem', 'AfuChat Developers is the technical knowledge and future integration platform for AfuChat Technologies Limited. It organizes product concepts, shared infrastructure, API families, SDK plans, and integration guides.'),
    section('how-to-use', 'How to use these docs', 'Start with a product or guide to understand the intended capability. Use API and SDK pages for planning only until they are marked available and provide a verified technical contract.'),
    section('availability', 'Availability labels', 'Coming soon means public availability is not confirmed. Conceptual marks architecture or general technical guidance that should not be read as a live implementation.', ['No production endpoints, credentials, packages, pricing, dates, provider agreements, or coverage claims are invented.']),
    section('payments', 'Payments model', 'Payments is the single product home for payment processing, balances, funding, transfers, transactions, commerce, bills and utilities, and travel booking. Travel bookings are paid from the user’s existing AfuChat balance at booking time.'),
  ],
};

const updatesDoc: DeveloperDoc = {
  title: 'Updates',
  href: `${DOCS_ROOT}/updates`,
  description: 'Developer announcements and changes to AfuChat documentation and integration availability.',
  group: 'Updates',
  status: 'Coming soon',
  breadcrumbs: ['Updates'],
  sections: [
    section('announcements', 'Announcements', 'Developer announcements will be published here when verified updates are available. No launch dates, release commitments, or provider announcements are implied.'),
    section('changes', 'Documentation changes', 'This area is intended to summarize changes to published guides, product references, and API documentation.'),
    section('availability', 'Availability', 'Status: Coming soon. There are no verified developer releases to announce at this time.'),
  ],
};

function createCategoryDoc(
  title: string,
  slug: string,
  group: string,
  description: string,
  entries: CatalogItem[],
  status: DeveloperDoc['status'] = 'Conceptual',
): DeveloperDoc {
  return {
    title,
    href: `${DOCS_ROOT}/${slug}`,
    description,
    group,
    status,
    breadcrumbs: [title],
    sections: [
      section('overview', `About ${title}`, description),
      section(
        'directory',
        `${title} directory`,
        `Browse the ${entries.length} documentation pages in this collection. Each entry describes an intended capability and its current documentation status.`,
        entries.map((entry) => entry.title),
      ),
      section(
        'availability',
        'Availability and accuracy',
        'A category page is an index, not a production commitment. Follow the status on each page and use only verified technical contracts when they are published.',
        ['No production endpoint, package, credential, launch date, pricing, coverage, or provider agreement is implied.'],
      ),
    ],
  };
}

const categoryDocs: DeveloperDoc[] = [
  createCategoryDoc('Products', 'products', 'Products', 'Product documentation for the AfuChat ecosystem.', productCatalog, 'Coming soon'),
  createCategoryDoc('APIs', 'apis', 'APIs', 'API families organized by the products and shared capabilities that own them.', apiCatalog, 'Coming soon'),
  createCategoryDoc('SDKs', 'sdks', 'SDKs', 'Language-specific SDK plans for future AfuChat integrations.', sdkCatalog, 'Coming soon'),
  createCategoryDoc('Infrastructure', 'infrastructure', 'Infrastructure', 'Shared capabilities that support multiple products across the ecosystem.', infrastructureCatalog),
  createCategoryDoc('Technologies', 'technologies', 'Technologies', 'Technical references for protocols, architecture patterns, and secure integration practices.', technologyCatalog),
  createCategoryDoc('Integrations', 'integrations', 'Integrations', 'Conceptual and future connections between AfuChat products, developer applications, and external services.', integrationCatalog, 'Coming soon'),
  createCategoryDoc('Guides', 'guides', 'Guides', 'Practical planning guides for developers exploring products and integration concepts.', guideCatalog),
  createCategoryDoc('Architecture', 'architecture', 'Architecture', 'Conceptual diagrams and system relationships for the AfuChat ecosystem.', architectureCatalog),
];

export const DEVELOPER_DOCS: DeveloperDoc[] = [
  overviewDoc,
  updatesDoc,
  ...categoryDocs,
  ...productCatalog.map(createProductDoc),
  ...apiCatalog.map(createApiDoc),
  ...sdkCatalog.map(createSdkDoc),
  ...infrastructureCatalog.map((item) => createTechnologyDoc(item, 'Infrastructure')),
  ...technologyCatalog.map((item) => createTechnologyDoc(item)),
  ...integrationCatalog.map(createIntegrationDoc),
  ...guideCatalog.map(createGuideDoc),
  ...architectureCatalog.map(createArchitectureDoc),
];

export const DOC_NAV_SECTIONS = [
  { title: 'Start here', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Start here') },
  { title: 'Products', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Products') },
  { title: 'APIs', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'APIs') },
  { title: 'SDKs', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'SDKs') },
  { title: 'Technologies', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Technologies') },
  { title: 'Infrastructure', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Infrastructure') },
  { title: 'Updates', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Updates') },
  { title: 'Integrations', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Integrations') },
  { title: 'Guides', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Guides') },
  { title: 'Architecture', items: DEVELOPER_DOCS.filter((doc) => doc.group === 'Architecture') },
].filter((group) => group.items.length > 0);

export const DEVELOPER_DOCS_HOME = DOCS_ROOT;

export function getDeveloperDoc(slug: string[] = []): DeveloperDoc | undefined {
  if (slug.length === 0) return undefined;
  const path = `${DOCS_ROOT}/${slug.join('/')}`;
  return DEVELOPER_DOCS.find((doc) => doc.href === path);
}

export function getDeveloperDocStaticParams() {
  return [{ slug: [] }, ...DEVELOPER_DOCS.map((doc) => ({ slug: doc.href.slice(`${DOCS_ROOT}/`.length).split('/') }))];
}

export function getDeveloperDocTitleFromHref(href: string) {
  return DEVELOPER_DOCS.find((doc) => doc.href === href)?.title;
}
