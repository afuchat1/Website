import { PRODUCT_DATA } from '@/data/products';
import { AFUCHAT_GUIDE_GROUPS, AFUCHAT_GUIDE_PLANS } from '@/data/afuchat-guide-plans';

export type DocsSection = {
  id: string;
  title: string;
  body: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  afterBullets?: string[];
  links?: { label: string; href: string }[];
};

export type DeveloperDoc = {
  title: string;
  pageTitle?: string;
  tagline?: string;
  href: string;
  description: string;
  group: string;
  navGroup?: string;
  status: 'Coming soon' | 'Conceptual' | 'Production';
  breadcrumbs: string[];
  sections: DocsSection[];
  illustration?: string;
  illustrationAlt?: string;
};

type CatalogItem = {
  slug: string;
  title: string;
  pageTitle?: string;
  description: string;
  owner?: string;
  capabilities?: string[];
  marketingProductId?: string;
  details?: ProductDocDetails;
};

type ProductDocDetails = {
  overview?: string;
  overviewBullets?: string[];
  capabilities?: string[];
  capabilitiesDescription?: string;
  workflows?: string;
  workflowBullets?: string[];
  resources?: string;
  resourceBullets?: string[];
  security?: string;
  securityBullets?: string[];
  availability?: string;
  availabilityBullets?: string[];
  guideSections?: DocsSection[];
};

const DOCS_ROOT = '/developers/docs';
const toHref = (group: string, slug: string) => `${DOCS_ROOT}/${group}/${slug}`;
const productDocIllustrations: Record<string, string> = {
  engagera: '/illustrations/docs/afuai.webp',
  afucloud: '/illustrations/docs/afucloud.webp',
  afumail: '/illustrations/docs/afumail.webp',
  afumovies: '/illustrations/docs/afumovies.webp',
  afumall: '/illustrations/docs/afumall.webp',
};

function section(
  id: string,
  title: string,
  body: string,
  bullets?: string[],
  links?: DocsSection['links'],
  steps?: string[],
): DocsSection {
  return {
    id,
    title,
    body,
    ...(bullets ? { bullets } : {}),
    ...(links ? { links } : {}),
    ...(steps ? { steps } : {}),
  };
}

function proseSection(
  id: string,
  title: string,
  paragraphs: string[],
  bullets?: string[],
  steps?: string[],
  afterBullets?: string[],
): DocsSection {
  return {
    ...section(id, title, paragraphs[0] ?? '', bullets, undefined, steps),
    paragraphs,
    ...(afterBullets ? { afterBullets } : {}),
  };
}

function createProductDoc(item: CatalogItem): DeveloperDoc {
  const marketingProduct = item.marketingProductId
    ? PRODUCT_DATA.find((product) => product.id === item.marketingProductId)
    : undefined;
  const details = item.details ?? {};
  const isPayments = item.slug === 'payments';
  const isAfuChat = item.slug === 'afuchat';
  const isEngagera = item.slug === 'engagera';
  const isCloudHosting = item.slug === 'cloud-hosting';
  const title = isPayments ? 'Payments' : item.title;
  const pageTitle = item.pageTitle ?? marketingProduct?.name ?? title;
  const tagline = marketingProduct?.tagline;
  const description = isAfuChat ? item.description : marketingProduct?.description ?? item.description;
  const capabilities = details.capabilities ?? marketingProduct?.features ?? item.capabilities ?? [];
  const illustration = item.slug === 'afuchat'
    ? '/assets/afuchat-unified-brand-symbol.svg'
    : marketingProduct
      ? productDocIllustrations[marketingProduct.id] ?? marketingProduct.illustration
      : undefined;
  const illustrationAlt = item.slug === 'afuchat'
    ? 'AfuChat unified brand symbol'
    : marketingProduct ? `${marketingProduct.name} product illustration` : undefined;

  if (isCloudHosting) {
    return {
      title,
      href: toHref('products', item.slug),
      description,
      group: 'Products',
      status: 'Coming soon',
      breadcrumbs: ['Products', title],
      sections: details.guideSections ?? [],
    };
  }

  return {
    title,
    ...(pageTitle !== title ? { pageTitle } : {}),
    ...(tagline ? { tagline } : {}),
    href: toHref('products', item.slug),
    description,
    group: 'Products',
    status: isAfuChat || isEngagera ? 'Production' : 'Coming soon',
    breadcrumbs: ['Products', title],
    ...(illustration ? { illustration } : {}),
    ...(illustrationAlt ? { illustrationAlt } : {}),
    sections: [
      section(
        'overview',
        'Overview',
        details.overview ??
          `${description} This page describes the product direction and integration concepts; it does not represent a production API contract.`,
        details.overviewBullets ??
          ['Intended users: developers, product teams, and organizations evaluating the AfuChat ecosystem.', `Owning product: ${title}.`],
      ),
      section(
        'capabilities',
        'Capabilities',
        details.capabilitiesDescription ??
          (marketingProduct
            ? `${pageTitle} lists the product features below. Exact behavior, supported clients, and developer contracts are not published here.`
            : `The following areas describe the intended scope of ${title}. Availability and exact behavior must be confirmed before implementation.`),
        capabilities,
      ),
      section(
        'workflows',
        isAfuChat ? 'Using AfuChat' : 'Workflows and architecture',
        details.workflows ?? (isPayments
          ? 'Payments is one unified product. Balance funding, payment processing, transfers, commerce, utilities, and travel booking are documented as capabilities within Payments—not as separate products or API families.'
          : `A typical ${pageTitle} integration is expected to connect an application to the relevant AfuChat capability, handle authorization and user intent, then present a clear result. The detailed flow, supported clients, and service boundaries are not yet published.`),
        details.workflowBullets ?? (isPayments
          ? [
              'External providers may fund a user’s existing AfuChat payment balance.',
              'Travel bookings must be paid from that existing balance at the point of booking; an external provider must not replace it as the booking payment source.',
              'Collections, transfers, bills, commerce, and booking records remain within the unified Payments product.',
            ]
          : ['Conceptual architecture only; service boundaries are not yet a published contract.', 'Use the related guides and APIs as planning material until an availability notice changes.']),
      ),
      section(
        'resources-and-events',
        isAfuChat ? 'Messages, content, and data' : 'Resources and events',
        details.resources ??
          'Resource names, data fields, event payloads, delivery guarantees, and retention rules have not been published. Do not build against assumed schemas.',
        details.resourceBullets ?? ['No production resource model is specified here.', 'Event and notification behavior is subject to a future technical reference.'],
      ),
      section(
        'security',
        isAfuChat ? 'Privacy, safety, and account security' : 'Security and permissions',
        details.security ??
          'Integrations should follow least-privilege access, secure credential handling, and clear user consent. Exact scopes, authorization flows, and compliance details will be documented when available.',
        details.securityBullets ?? ['Do not place credentials in client-side code.', 'Treat conceptual examples as planning guidance, not security certification.'],
      ),
      section(
        'availability',
        isAfuChat ? 'Product and developer availability' : 'Availability',
        details.availability ??
          'This product documentation is a forward-looking overview. It does not confirm production availability, launch dates, pricing, country coverage, or provider agreements.',
        details.availabilityBullets ??
          ['Status: Coming soon.', 'No production endpoints, package names, or credentials are provided.'],
      ),
      ...(isAfuChat ? createAfuChatDirectorySections() : details.guideSections ?? []),
    ],
  };
}

const productCatalog: CatalogItem[] = [
  {
    slug: 'afuchat',
    title: 'AfuChat',
    pageTitle: 'The AfuChat platform',
    description: 'Understand how AfuChat connects conversations, communities, social content, discovery, services, and commerce—and open a detailed guide for each feature area.',
    capabilities: [
      'Direct and group chats, media sharing, and voice calls',
      'Communities, groups, and broadcast channels',
      'Posts, stories, articles, and short videos',
      'People and content discovery with AfuAI assistance',
      'Wallet, ACoins, transfers, and provider-backed services',
      'Shops, orders, business profiles, and professional tools',
      'AfuMatch, AfuFootball, gifts, and membership experiences',
      'Privacy, safety, notifications, data export, and account controls',
    ],
    marketingProductId: 'afuchat',
    details: {
      overview: 'AfuChat is our mobile social platform for everyday communication, shared-interest communities, social publishing, discovery, and useful services. It is designed around one account and profile that carry across these connected spaces: you can continue a conversation, join a community, publish an update, discover people or content, and open an available service without treating each as a separate app.',
      overviewBullets: [
        'Chats and voice calls are for private, direct communication; groups and channels bring people together around ongoing discussion or broadcasts.',
        'Discover, stories, posts, and short videos help people find and share updates beyond their existing conversations.',
        'Search and AfuAI add discovery and assistance to supported journeys.',
        'Apps, Wallet, shops, and business tools connect communication with services, transactions, and professional activity.',
      ],
      capabilities: [
        'Direct and group conversations with text and supported photo, video, voice-message, and file sharing.',
        'Community groups and one-to-many broadcast channels.',
        'Social posts, stories or moments, and short-form videos with sharing and interaction tools.',
        'Voice calls, AfuAI chat and writing assistance, and categorized search.',
        'Wallet and service flows for payments, ACoins, transfers, airtime, data bundles, bills, tickets, and hotel services where available.',
        'Account privacy and safety settings, notifications, data export, account deletion, and in-app support.',
      ],
      capabilitiesDescription: 'AfuChat is broader than messaging. Its feature areas share the account and app navigation while serving different tasks: communication, community participation, public content, discovery, services, commerce, and account management. The guides below explain each area as a practical user journey.',
      workflows: 'A typical AfuChat journey starts with your account and profile, then moves into the space that fits your goal: choose a person or community to communicate with, publish or explore content, or open an app or service. Before a public post, review its audience. Before a payment or order, review the recipient, amount, fees, and terms. After submitting, check the item’s status in its own conversation, feed, order, or transaction view.',
      workflowBullets: [
        'Use Chats for direct conversations and Communities for shared groups or broadcast channels.',
        'Use Discover, Search, Stories, and Shorts to explore people and content beyond your current chats.',
        'Use Apps and Wallet for supported services and payment actions; availability and provider terms are shown in-app.',
        'Use Settings to manage privacy, notifications, permissions, data export, and account closure.',
      ],
      resources: 'Your AfuChat account and profile connect the feature areas, while each space keeps its own context: a message belongs to a conversation, a post belongs to the social feed, a membership belongs to its plan, and a service or shop action has its own status. The guides explain where to start and how to complete each user-facing flow.',
      resourceBullets: ['Your data controls include an export of available profile, message, post, activity, and transaction categories.', 'Use the matching conversation, community, post, order, or transaction view to return to an item and check its status.'],
      security: 'AfuChat includes controls for account visibility, messaging, interactions, notifications, and unwanted contact. Your device also controls access to the microphone, camera, media library, and push notifications. Use the relevant setting for each choice and review the Privacy Policy and in-app disclosures. This guide does not make an end-to-end encryption guarantee.',
      securityBullets: ['Review a recipient and the audience setting before sending or publishing.', 'Never share your password or one-time verification code with another person.', 'Use report, block, and restricted-account controls when you need to manage unwanted interactions.'],
      availability: 'AfuChat is a production product. The mobile app brings the feature areas described here into one platform, while individual services and providers can vary by release, account, and region. The current app screens and confirmation details are the source of truth for availability, fees, eligibility, and status.',
      availabilityBullets: ['Product status: Production.', 'No public third-party API endpoints, SDK packages, authorization scopes, or webhook contracts are published in this product guide.', 'Review the in-app details before submitting a payment, order, or service request.'],
      guideSections: [
        section(
          'account-setup',
          'Create an account and sign in',
          'From the welcome screen, choose email, Google, or GitHub if the option is available to you. Email sign-up asks for an email address and password, age confirmation, and acceptance of the Terms of Service and Privacy Policy. Verify the email with the six-digit code sent to your inbox before continuing. Existing users should sign in to their current account rather than creating another one.',
          [
            'The email sign-up screen requires a password of at least eight characters and confirmation that you are 13 or older.',
            'If the verification email is missing, check spam or junk folders and use the in-app resend option.',
            'Forgot Password sends a recovery code to the account email; enter it in the app and choose a new password.',
            'Never send a password or verification code to support or to another user.',
          ],
        ),
        section(
          'profile-and-discovery',
          'Set up your profile and find people',
          'Complete the profile prompts after creating an account. Use Discover, Contacts, or Search to find people and open profiles. Search and profile visibility depend on the other person’s account and privacy settings; a result not appearing does not necessarily mean the account is unavailable.',
          [
            'Use the profile controls to review the information and visibility you share.',
            'Public group usernames can make a group easier to find and share; confirm the visibility before publishing one.',
          ],
        ),
        section(
          'messages',
          'Chats and messages',
          'Open Chats to continue a conversation or start a new one. Direct and group chats support text plus available photo, video, voice-message, and file attachments. Chat controls can include replies, reactions, message status, and appearance settings. Available controls can differ by message type and conversation.',
          [
            'Allow microphone, camera, or media access only when you want to use the corresponding feature.',
            'If a message is still pending after a connection interruption, check its status before sending it again.',
            'Temporary Chats can be configured to automatically delete messages after a selected period; check the chat settings before relying on a timer.',
          ],
        ),
        section(
          'groups-and-channels',
          'Groups and channels',
          'Communities separates group conversations from channels. Groups are shared spaces for members to talk together. Channels are one-to-many broadcast spaces where an owner can publish updates to an audience. Create or join them from the Communities area and follow the access and visibility prompts shown for each space.',
          [
            'A public group needs an available public username so people can find and share it.',
            'Channel audiences and group creation limits can depend on the settings and plan shown in the app.',
            'Review membership and privacy details before sharing information in a community.',
          ],
        ),
        section(
          'social-content',
          'Posts, stories, and short videos',
          'Use the social feed to browse and publish supported text, photo, article, and video content. Stories or moments provide short-lived sharing, while the short-video area is designed for video discovery and viewing. Posts can include interaction tools such as reactions, comments, replies, or mentions when those controls are available.',
          [
            'Check the audience and profile visibility settings before publishing.',
            'Only upload media you have the right to share and avoid including private information about other people without permission.',
            'Use the report controls to flag content or behavior that appears unsafe or violates the app rules.',
          ],
        ),
        section(
          'voice-calls',
          'Voice calls',
          'Start a voice call from a conversation when the call control is available. AfuChat needs a working network connection and microphone access for calling. If a call does not connect, check the connection, confirm microphone permission in your device settings, and try again.',
          [
            'The public product guide describes voice calling; it does not promise call quality on every network or device.',
            'Do not assume a call is recorded or end-to-end encrypted unless current product disclosures explicitly say so.',
          ],
        ),
        section(
          'search-and-ai',
          'Search and AI assistance',
          'Search is organized into categories so you can look for people and content such as posts, images, videos, channels, events, and other discovery items available in the app. AfuAI and related writing tools can help with questions, suggested replies, rewriting, tone, or transcription in supported flows.',
          [
            'Search results depend on the content type, account visibility, and the categories available in your release.',
            'AI-generated answers and draft text can be incomplete or wrong. Review them before acting on them or sending them to someone.',
            'Do not submit passwords, payment credentials, private keys, or other highly sensitive information to an AI prompt.',
          ],
        ),
        section(
          'wallet-and-services',
          'Wallet and in-app services',
          'The Apps and Wallet areas bring supported payment and service flows into AfuChat. Depending on what is offered to your account, you may see balance actions, ACoins, transfers, airtime, data bundles, bill payments, ticket bookings, or hotel services. The app displays the available providers and next steps for each flow.',
          [
            'Before confirming a payment, verify the recipient or service, amount, fees, and any displayed provider terms.',
            'Availability, limits, timing, and support options can vary by region and provider; use the in-app status rather than assuming a service is available everywhere.',
            'If a payment or service request is pending, check its transaction status before submitting it again.',
            'ACoins purchases usually appear within about 60 seconds. If yours are still missing after five minutes, contact us through a Payments & ACoins ticket.',
            'We review ACoins refund requests case by case within seven days of purchase; approval is not automatic.',
          ],
        ),
        section(
          'notifications',
          'Notifications and device permissions',
          'Settings lets you control push notifications for messages, calls, social activity, and payments or orders. You can also group related notifications and use quiet time for a limited period. Your device’s operating-system permission is a separate control: AfuChat cannot show a push alert if notifications are disabled at the device level.',
          [
            'If notifications stop, check both AfuChat notification settings and your device notification settings.',
            'Camera, microphone, and media-library permissions can be changed in the device settings.',
          ],
        ),
        section(
          'privacy-and-safety',
          'Privacy, safety, and account controls',
          'Open Settings → Privacy to review account privacy, profile visibility, messaging, reaction, blocked-user, restricted-account, and data-personalization controls. Temporary Chats are managed from chat settings. Use report tools to flag an account or content that needs review.',
          [
            'Privacy settings control specific audiences and interactions; read the setting description before changing it.',
            'Blocking and restricting are different controls. Choose the one that matches whether you want to stop contact or limit interactions.',
            'Consult the current Privacy Policy and safety information for formal data-handling and policy details.',
          ],
        ),
        section(
          'export-data',
          'Export a copy of your data',
          'Open Settings → Manage Account → Export My Data. Confirm your identity, select the categories to include, and choose a spreadsheet (XLSX) or structured JSON file. The app prepares the export for saving or sharing on your device. An optional email copy may depend on service configuration and export size.',
          [
            'Available categories include profile, messages, posts, activity, and transactions.',
            'Keep downloaded exports in a secure location; they may contain personal information and conversation history.',
            'If export fails, retry from a stable connection or open a support ticket with the error details. Never attach your password or one-time code.',
          ],
        ),
        section(
          'delete-account',
          'Delete your account',
          'Account deletion is permanent and should not be used as a routine sign-out. Open Settings → Security → Account closure, then review the consequences, select a reason, confirm the account email and handle, and enter the final confirmation phrase. A deletion request enters a 30-day waiting queue before the deletion is irreversible.',
          [
            'Closing your account removes posts, stories, chats, messages, uploaded media, followers, contacts, and community memberships.',
            'Any remaining ACoins are forfeited, and active Premium or Platinum subscriptions are not refunded.',
            'Export any data you want to keep and review the current Terms and in-app deletion warning before proceeding.',
            'Contact support before scheduling deletion if you need help or are unsure about a payment or subscription.',
          ],
        ),
        section(
          'troubleshooting-and-support',
          'Troubleshooting and support',
          'For login problems, confirm you are using the account email or sign-in provider you registered with, check your inbox and spam folder, and use the password-reset or resend-code flow. For messages, calls, media, or notifications, check your network and the relevant device permissions. For a payment issue, keep the transaction reference and avoid repeating a request that is still pending.',
          [
            'In-app support categories include Account & Login, Payments & ACoins, Messaging, Content & Posts, Safety & Privacy, Technical Issue, and General Enquiry.',
            'Our AI assistant drafts initial guidance, and our human support team follows up within 2–4 hours during business hours.',
            'For an ACoins purchase that has not appeared after five minutes, submit a Payments & ACoins ticket and include the transaction reference.',
            'Include the affected feature, approximate time, device/app version when available, and the steps that led to the issue. Do not include passwords, verification codes, or payment credentials.',
          ],
          [
            { label: 'Open help and support', href: '/help' },
            { label: 'Email support@afuchat.com', href: 'mailto:support@afuchat.com' },
            { label: 'Privacy Policy', href: '/legal/privacy' },
            { label: 'Terms of Service', href: '/legal/terms' },
          ],
        ),
        section(
          'public-developer-access',
          'Public developer access',
          'AfuChat is a production consumer product, but the mobile app’s internal service calls are not a published third-party integration contract. These public documents do not provide external API endpoints, OAuth scopes, request schemas, rate limits, SDK package names, or webhook guarantees. Use only a separately published developer reference if one becomes available.',
          [
            'Do not copy credentials or infer a supported integration from mobile-app network traffic or internal source code.',
            'The app repository is implementation material; it is not a substitute for a versioned public API specification.',
          ],
        ),
      ],
    },
  },
  {
    slug: 'engagera',
    title: 'Engagera',
    pageTitle: 'Engagera by AfuChat',
    description: 'Engagera combines AI chat, live web search, image generation, and code execution in its user-facing product.',
    capabilities: ['AI-assisted experiences', 'Context-aware interactions', 'Agent and automation concepts', 'Responsible integration patterns'],
    marketingProductId: 'engagera',
    details: {
      overview: 'Engagera is AfuChat Technologies Limited’s AI product. Its published TypeScript SDK supports AI chat completions, streaming, and optional AfuBot live web crawling.',
      overviewBullets: ['The product page lists AI chat, live web search, image generation, and code execution.', 'The official TypeScript package is published as @afuchat1/engagera.'],
      capabilities: ['AI chat completions.', 'AfuBot live web crawling and source results.', 'Streaming text, source, completion, and error events.'],
      capabilitiesDescription: 'The public SDK reference describes the supported chat and search methods, typed results, model identifiers, and runtime support.',
      workflows: 'Initialize the SDK with an API key, then use client.chat.create for a complete response or client.chat.stream for streamed events. Set useAfuBot: true when a chat request should include live web crawling, or call client.afubot.search directly.',
      workflowBullets: ['The SDK supports multi-turn messages.', 'Live web crawling is opt-in for chat requests.'],
      resources: 'The SDK package documents chat messages, search results, sources, usage, and stream events with TypeScript types.',
      resourceBullets: ['Read the package README for the current method signatures and response fields.', 'Direct HTTP endpoint details are not separately specified in this website’s API reference.'],
      security: 'The SDK requires an API key. Keep credentials in a trusted server-side environment and follow the package documentation for current access and configuration details.',
      securityBullets: ['Never commit or expose API keys in public repositories or browser bundles.', 'API calls through the SDK are separate from Engagera platform memories, settings, documents, and conversation history.'],
      availability: 'The Engagera product and its official TypeScript SDK are publicly available. The package page is the source for the current release and full developer reference.',
      availabilityBullets: ['Status: Production.', 'The published SDK is @afuchat1/engagera.'],
      guideSections: [
        section(
          'official-sdk',
          'Official SDK and source',
          'Use the package README for installation, configuration, supported methods, model identifiers, response types, and runtime support.',
          undefined,
          [
            { label: 'Engagera SDK on npm', href: 'https://www.npmjs.com/package/@afuchat1/engagera' },
            { label: 'Engagera SDK source', href: 'https://github.com/afuchat1/sdk' },
            { label: 'Open Engagera', href: 'https://engagera.afuchat.com' },
          ],
        ),
      ],
    },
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
    marketingProductId: 'afucloud',
    details: {
      overview: 'AfuCloud is AfuChat’s cloud-storage product for keeping files available across devices. Its product description emphasizes secure, reliable storage and the promise “Your files, everywhere.” Developer integrations remain conceptual; no production API contract is published.',
      overviewBullets: ['Product features: Auto Sync, Zero Knowledge Encryption, and Smart Organization.', 'Intended for people managing files across devices and developers evaluating future integrations.'],
      capabilities: [
        'Auto Sync — automatic file syncing is a named product feature; sync timing and supported clients are not specified.',
        'Zero Knowledge Encryption — listed as a product feature; key handling, recovery, and sharing behavior are not specified.',
        'Smart Organization — listed as a product feature; organization rules and metadata are not specified.',
        'File storage, sharing, and access controls are part of the documented Cloud scope; no production data model is published.',
      ],
      capabilitiesDescription: 'AfuCloud lists the features below. Their exact behavior, supported clients, limits, and technical contracts have not been published.',
      workflows: 'AfuCloud is positioned around keeping files accessible across devices. Auto Sync and Smart Organization are listed product capabilities; exact file-selection, sharing, synchronization, and organization behavior is not documented.',
      workflowBullets: ['Treat any developer workflow as conceptual until a verified Cloud reference is published.', 'Do not infer sync timing, selective-sync behavior, upload steps, or sharing permission rules.'],
      resources: 'No file identifiers, object schemas, upload or download contracts, event names, size limits, retention rules, or versioning behavior have been published.',
      resourceBullets: ['Cloud API and Storage API entries are conceptual references only.', 'Do not build against assumed file metadata or event payloads.'],
      security: 'The product listing names Zero Knowledge Encryption. This developer documentation does not specify algorithms, key ownership, recovery, access scopes, or sharing permissions.',
      securityBullets: ['Do not infer encryption or key-management implementation details.', 'Protect credentials and user files in any future integration.'],
      availability: 'AfuCloud has a product listing, but this developer page does not confirm public API or SDK availability. No launch date, pricing, country coverage, endpoint, package, or credential is published here.',
    },
  },
  {
    slug: 'cloud-hosting',
    title: 'AfuCloud Hosting',
    description: 'Welcome to AfuCloud Hosting, a frontend hosting platform by AfuChat.',
    owner: 'AfuCloud',
    details: {
      guideSections: [
        proseSection('introduction', 'Introduction', [
          'Welcome to AfuCloud Hosting, a frontend hosting platform by AfuChat.',
          'AfuCloud makes it possible for developers, businesses, and teams to publish their websites and frontend applications online. Connect a GitHub repository, configure your project, and deploy your website through AfuCloud.',
          'Our goal is to make website hosting accessible and affordable, particularly for developers and businesses that need a simple way to publish their projects without managing hosting infrastructure themselves.',
          'AfuCloud Hosting is designed around frontend deployment. It focuses on building and delivering the frontend of your application.',
        ]),
        proseSection('what-is-hosting', 'What is AfuCloud Hosting?', [
          'AfuCloud Hosting is a serverless frontend hosting service.',
          'Instead of purchasing and managing a traditional hosting server, you publish your frontend project through AfuCloud. Your project is built and prepared for deployment, and visitors can access the published website through its deployment address or connected custom domain.',
          'AfuCloud is intended to support projects built with modern frontend technologies.',
          'You do not need to purchase a VPS or configure a traditional shared hosting account to publish a supported frontend project.',
        ]),
        proseSection(
          'hosting-works',
          'How hosting works',
          ['The intended deployment process is:'],
          undefined,
          [
            'Create an AfuCloud project.',
            'Connect your GitHub repository.',
            'Select the repository containing your website.',
            "Configure the project's build settings.",
            'Start a deployment.',
            'AfuCloud builds your project.',
            'Your website becomes available through its AfuCloud deployment address.',
            'Connect a custom domain when you want to use your own domain name.',
          ],
          [
            'Future deployments can be triggered when you update your connected repository, depending on the GitHub integration and deployment features available.',
          ],
        ),
        proseSection(
          'supported-project-types',
          'Supported project types',
          ['AfuCloud Hosting is intended for frontend projects, including:'],
          [
            'HTML, CSS and JavaScript websites.',
            'React applications.',
            'Vue applications.',
            'Vite projects.',
            'Static Next.js exports.',
            'Other compatible static frontend applications.',
          ],
          undefined,
          ['Support for a framework depends on whether its output can be built and served as a static frontend website.'],
        ),
        proseSection('frontend-backend', 'Frontend hosting and backend services', [
          'AfuCloud Hosting focuses on frontend hosting.',
          'Your frontend is the part of your application that visitors see and interact with. It includes pages, layouts, styling, images and client-side application code.',
          'Your backend handles operations such as authentication, database access, payments, server-side processing and other application logic.',
          "AfuCloud's initial hosting offering does not include a customer database, PHP hosting, server-side rendering, backend functions or email hosting.",
          'You can connect your frontend project to external backend services such as Supabase or Firebase when your application requires them.',
          'AfuCloud Hosting and AfuChat Cloud storage are separate products. Hosting a website does not mean that your project automatically receives AfuChat Cloud storage services.',
        ]),
        proseSection(
          'projects-and-deployments',
          'Projects and deployments',
          [
            'A project represents a website or frontend application that you want to host on AfuCloud.',
            'Each project can be connected to a GitHub repository and configured with its own build settings.',
            'Deployments are published versions of your project.',
            'The planned hosting experience includes:',
          ],
          [
            'GitHub repository integration.',
            'Project build configuration.',
            'Production deployments.',
            'Preview deployments.',
            'Deployment history.',
            'Custom domain connections.',
            'HTTPS through SSL.',
            'Environment variable configuration.',
          ],
          undefined,
          ['These features describe the intended AfuCloud Hosting experience. Availability depends on the actual release of each feature.'],
        ),
        proseSection('custom-domains', 'Custom domains', [
          'A custom domain allows visitors to access your website using your own domain name instead of an AfuCloud-provided address.',
          'For example, a business can use its own domain to publish its website.',
          'Custom domain support and the required domain configuration will be provided as the relevant hosting functionality becomes available.',
          'Do not publish invented DNS records or configuration instructions.',
        ]),
        proseSection('environment-variables', 'Environment variables', [
          'Environment variables allow developers to configure values used by their frontend projects without placing those values directly in their source code.',
          'They may be used for configuration such as public service URLs and other frontend environment settings.',
          'Never place private server credentials, secret API keys or database passwords in frontend environment variables. Values included in frontend builds may be visible to website visitors.',
          'Environment variable management is a planned AfuCloud Hosting capability.',
        ]),
        proseSection('hosting-plans', 'AfuCloud Hosting Plans', [
          'AfuCloud is designed to offer straightforward hosting packages with clear monthly prices.',
          'The following are the proposed hosting plans.',
        ]),
        proseSection(
          'free-plan',
          'Free — $0/month',
          ['Designed for individuals, beginners and developers who want to publish a small frontend project.', 'Includes:'],
          [
            '1 project.',
            '250 MB storage.',
            '1 custom domain.',
            'Up to 100 builds per month.',
            'GitHub integration.',
            'Preview deployments.',
            'SSL/HTTPS.',
            'Environment variable configuration.',
            'An AfuCloud subdomain.',
            'Community support.',
          ],
        ),
        proseSection(
          'starter-plan',
          'Starter — $3/month',
          ['Designed for developers and small businesses hosting a few websites.', 'Includes:'],
          [
            '3 projects.',
            '2 GB storage.',
            'Up to 3 custom domains.',
            'Up to 300 builds per month.',
            'GitHub integration.',
            'Preview deployments.',
            'SSL/HTTPS.',
            'Environment variable configuration.',
            'Deployment history.',
          ],
        ),
        proseSection(
          'business-plan',
          'Business — $8/month',
          ['Designed for growing businesses and developers managing several projects.', 'Includes:'],
          [
            '10 projects.',
            '10 GB storage.',
            'Up to 10 custom domains.',
            'Up to 1,000 builds per month.',
            'GitHub integration.',
            'Preview deployments.',
            'SSL/HTTPS.',
            'Environment variable configuration.',
            'Deployment history.',
            'Deployment rollback.',
            'Analytics.',
            'Priority support.',
          ],
        ),
        proseSection(
          'agency-plan',
          'Agency — $20/month',
          ['Designed for agencies and teams managing websites for multiple clients.', 'Includes:'],
          [
            '30 projects.',
            '30 GB storage.',
            'Up to 30 custom domains.',
            'Up to 3,000 builds per month.',
            'GitHub integration.',
            'Preview deployments.',
            'SSL/HTTPS.',
            'Environment variable configuration.',
            'Deployment history.',
            'Deployment rollback.',
            'Analytics.',
            'Client project management.',
            'Priority support.',
          ],
          undefined,
          ['All prices and package limits above are proposed pricing and product specifications. They must not be presented as proof that paid subscriptions, billing, or all listed features are already operational.'],
        ),
        proseSection(
          'hosting-limits',
          'Understanding the hosting limits',
          [],
          [
            'Projects: The maximum number of separate websites or frontend applications you can host under your plan.',
            'Storage: The allocated storage available for your hosted project files.',
            'Custom domains: The maximum number of custom domain names you can connect under your plan.',
            'Builds per month: The number of project build operations included in your monthly plan.',
            'Preview deployments: Temporary deployment versions used to review changes before publishing them as the production version.',
            'Production deployment: The published version of your website intended for visitors.',
          ],
        ),
        proseSection('traditional-hosting', 'Is AfuCloud traditional shared hosting?', [
          'No. AfuCloud Hosting is designed around frontend builds and deployments rather than traditional shared hosting accounts.',
          'Traditional shared hosting commonly provides a hosting account where users can upload website files and may receive services such as PHP, databases and email, depending on the provider.',
          "AfuCloud's initial hosting offering focuses on frontend projects. It is not being presented as a replacement for every type of traditional hosting.",
        ]),
        proseSection('vps-hosting', 'Does AfuCloud provide VPS hosting?', [
          'The hosting plans described in this documentation are frontend hosting plans, not VPS packages.',
          'AfuCloud VPS hosting is not included in this initial offering.',
        ]),
        section('email-hosting', 'Does AfuCloud provide email hosting?', 'No. Email hosting is not included in these frontend hosting packages.'),
        proseSection('complete-application', 'Can I host a complete application?', [
          'You can host the frontend of an application that connects to a backend service.',
          "However, AfuCloud's initial hosting offering does not provide the backend infrastructure, database or server-side functions needed to run every type of application independently.",
        ]),
        proseSection('custom-domain-faq', 'Can I use my own domain?', [
          'Custom domain support is part of the planned hosting experience. The availability of this functionality depends on the actual release of the relevant features.',
        ]),
        section('manage-server', 'Do I need to manage a server?', "The purpose of AfuCloud's frontend hosting model is to let developers publish supported frontend projects without managing a traditional hosting server themselves."),
        proseSection('hosting-availability', 'Is AfuCloud Hosting available now?', [
          'AfuCloud Hosting is under development and its infrastructure and hosting capabilities are subject to release.',
          'The plans and features in this documentation describe the proposed product offering. Do not imply that customers can already deploy live projects, purchase subscriptions or use unreleased features.',
        ]),
        proseSection('hosting-goal', 'Our goal', [
          'AfuCloud aims to make frontend hosting simple and affordable.',
          'We want developers, startups, businesses and agencies to have an accessible way to publish their websites and frontend applications without the complexity and cost of managing traditional hosting infrastructure.',
          'AfuCloud — Hosting made accessible.',
        ]),
      ],
    },
  },
  {
    slug: 'mail',
    title: 'Mail',
    description: 'Mail covers email experiences and the related developer communication concepts.',
    capabilities: ['Email workflows', 'SMTP concepts', 'Message delivery and notifications', 'Identity-aware communication'],
    marketingProductId: 'afumail',
    details: {
      overview: 'AfuMail is a secure email service that can also serve as an optional single sign-on identity across AfuChat products. Its product listing highlights anti-spam protection and custom domains.',
      overviewBullets: ['Product features: Single Sign On, Advanced Anti Spam, and Custom Domains.', 'Single sign-on is optional across other AfuChat products.'],
      capabilities: ['Email service and custom-domain concepts.', 'Optional single sign-on across AfuChat products.', 'Anti-spam and message-delivery concepts.'],
      capabilitiesDescription: 'The product listing describes the features above. SMTP configuration, supported clients, and identity-linking behavior are not published.',
      workflows: 'AfuMail combines email use with an optional identity gateway for other AfuChat products. The exact account-linking and message-delivery workflows are not documented for developers.',
      workflowBullets: ['Do not infer SMTP hosts, ports, credentials, or sending limits.', 'Single sign-on remains optional; its protocol and consent flow are not specified.'],
      resources: 'No message, mailbox, attachment, domain-verification, or SMTP request schemas are published.',
      resourceBullets: ['Delivery events, spam scores, and retention rules are not specified.', 'No production email or identity endpoints are provided.'],
      security: 'The public product description identifies AfuMail as a secure email service. Authentication, anti-spam behavior, domain ownership checks, and data-retention controls are not specified in the developer contract.',
      securityBullets: ['Do not treat the overview as a security certification.', 'Keep any future mail credentials out of client-side code.'],
    },
  },
  {
    slug: 'identity',
    title: 'Identity',
    description: 'Identity covers account identity, authentication concepts, and access across connected products.',
    capabilities: ['Account and identity concepts', 'Authentication standards', 'Authorization and permissions', 'Organization identity'],
    details: {
      overview: 'Identity is the conceptual home for account identity, authentication, and access decisions shared across AfuChat products.',
      overviewBullets: ['Intended to clarify how a user or organization is recognized across connected products.', 'No public identity service or developer API is confirmed.'],
      capabilities: ['Account identity and authentication.', 'Authorization, permissions, and organization membership.', 'Identity standards and lifecycle concepts.'],
      workflows: 'A future integration would need to identify the user, establish an authorized session, and check permissions before accessing a product resource. Exact flows and token behavior are not published.',
      workflowBullets: ['No login, token-refresh, recovery, or organization-invitation flow is specified.', 'Use the Authentication and Identity API pages as conceptual references only.'],
      resources: 'No account identifiers, session objects, token formats, organization schemas, or membership events are published.',
      security: 'Authentication and authorization details are not confirmed. Do not infer identity verification, session duration, multifactor options, or permission inheritance.',
      securityBullets: ['Use least privilege and explicit user consent in future integrations.', 'Never expose credentials or tokens in browser code.'],
    },
  },
  {
    slug: 'search',
    title: 'Search',
    description: 'Search describes discovery across content and services in the AfuChat ecosystem.',
    capabilities: ['Search and discovery concepts', 'Query and result modeling', 'Content discovery', 'Relevance and safety considerations'],
    details: {
      overview: 'Search is the conceptual discovery layer for finding content and services across the AfuChat ecosystem.',
      overviewBullets: ['The documentation covers query, result, relevance, and safety concepts.', 'No public search API or index coverage is confirmed.'],
      capabilities: ['Content and service discovery.', 'Query and result modeling.', 'Relevance and safety considerations.'],
      workflows: 'A future search flow would accept a user query and return relevant results within the caller’s authorized context. Ranking, filters, and supported content sources are not published.',
      workflowBullets: ['Do not assume a query syntax, ranking formula, or freshness guarantee.', 'Respect access controls when presenting any future result.'],
      resources: 'No query schema, result fields, index model, pagination contract, or search events are published.',
      security: 'Searchable content and result visibility must respect user and organization permissions. Exact filtering and privacy rules are not documented.',
      securityBullets: ['Do not infer which products or data sources are indexed.', 'Do not expose private content through search results.'],
    },
  },
  {
    slug: 'mini',
    title: 'Mini',
    description: 'Mini documents the concept of lightweight program experiences connected to AfuChat.',
    capabilities: ['Mini program concepts', 'Embedded experiences', 'Capability boundaries', 'Application lifecycle concepts'],
    details: {
      overview: 'Mini describes lightweight program experiences connected to AfuChat. The product concept brings selected services into the main app without defining a public developer runtime.',
      overviewBullets: ['AfuChat product materials list mini programs among its in-app services.', 'Examples named in product materials include airtime, bills, transfers, and ticket bookings.'],
      capabilities: ['Embedded service experiences.', 'Capability and permission boundaries.', 'Application lifecycle concepts.'],
      capabilitiesDescription: 'These are conceptual product areas; no published mini-program runtime, catalog, or publishing flow is confirmed.',
      workflows: 'A user may open a mini experience from AfuChat and complete a service task. The launch, navigation, authorization, and return-to-app behavior are not specified.',
      workflowBullets: ['Do not assume a manifest format, runtime, or review process.', 'Payment flows remain within the unified Payments product.'],
      resources: 'No mini-program manifest, app identifier, lifecycle event, permission schema, or runtime API is published.',
      security: 'Embedded experiences require clear capability boundaries and user consent. Sandboxing, permission prompts, and review requirements are not documented.',
      securityBullets: ['Do not assume mini programs can access host-app data.', 'Do not request or store credentials outside a future verified contract.'],
    },
  },
  {
    slug: 'movies',
    title: 'Movies',
    description: 'Movies documents media discovery and viewing concepts within the AfuChat ecosystem.',
    capabilities: ['Media discovery concepts', 'Catalog and metadata concepts', 'Playback integrations', 'User preference concepts'],
    marketingProductId: 'afumovies',
    details: {
      overview: 'AfuMovies is the AfuChat entertainment product for discovering and watching movies. The product listing highlights 4K HDR streaming, offline viewing, and personalized recommendations.',
      overviewBullets: ['Tagline: “Watch anything, anywhere.”', 'The product listing mentions blockbusters and independent films; catalog rights and regional availability are not specified.'],
      capabilities: ['4K HDR streaming.', 'Offline viewing.', 'Personalized recommendations.'],
      capabilitiesDescription: 'These are product-page features. Supported devices, media formats, and viewing limits are not published.',
      workflows: 'AfuMovies is organized around discovering a title and watching it through the product experience. Playback APIs, download lifecycle, and recommendation controls are not documented for developers.',
      workflowBullets: ['Do not infer catalog availability, DRM behavior, or playback protocols.', 'Offline viewing behavior and device limits are not specified.'],
      resources: 'No catalog, title, license, playback-session, download, or recommendation schemas are published.',
      security: 'Account access, viewing history, parental controls, and offline-file protection are not specified in the developer reference.',
      securityBullets: ['Do not infer content rights or regional availability.', 'Protect user viewing data in any future integration.'],
    },
  },
  {
    slug: 'desk',
    title: 'Desk',
    description: 'Desk covers support and service workflow concepts for people and organizations.',
    capabilities: ['Service workflow concepts', 'Customer communication', 'Case and request handling', 'Operational notifications'],
    details: {
      overview: 'Desk is the conceptual product area for customer support and service operations across people and organizations.',
      overviewBullets: ['Organizes service requests, customer communication, and operational notifications.', 'No public service-desk API or support workflow is confirmed.'],
      capabilities: ['Service workflows and request handling.', 'Customer communication.', 'Operational notifications.'],
      workflows: 'A future Desk workflow could organize a request from intake through response and resolution. Assignment, escalation, and service-level behavior are not published.',
      workflowBullets: ['Do not assume ticket states, assignment rules, or notification timing.', 'Use the Desk and BOS architecture references as conceptual context only.'],
      resources: 'No case, requester, assignment, status, or notification schema is published.',
      security: 'Support records may contain user or business information. Access roles, retention, audit, and redaction policies are not documented.',
      securityBullets: ['Apply data minimization and least privilege in any future workflow.', 'Do not infer access to customer records.'],
    },
  },
  {
    slug: 'bos',
    title: 'BOS',
    description: 'BOS describes business operating and organization workflow concepts.',
    capabilities: ['Organization workflows', 'Business operations concepts', 'Roles and permissions', 'Operational reporting concepts'],
    details: {
      overview: 'BOS is the business-operations product area for organization workflows, roles, and operational reporting concepts.',
      overviewBullets: ['The documentation treats BOS as a product boundary, not as a confirmed production service.', 'Its relationship with Desk is conceptual and does not establish a shared API.'],
      capabilities: ['Organization and business operations workflows.', 'Roles and permissions.', 'Operational reporting concepts.'],
      workflows: 'BOS is intended to organize business activity across teams and roles. Exact setup, approval, and reporting workflows are not documented.',
      workflowBullets: ['Do not infer organization hierarchies or role inheritance.', 'No reporting schedule or export behavior is specified.'],
      resources: 'No organization, role, operation, report, or audit-event schema is published.',
      security: 'Organization-level access needs explicit roles and permissions. The product documentation does not specify role names, administration boundaries, or audit requirements.',
      securityBullets: ['Use least privilege and explicit organization consent.', 'Do not treat conceptual roles as production authorization scopes.'],
    },
  },
  {
    slug: 'mall',
    title: 'Mall',
    description: 'Mall documents marketplace and commerce concepts across sellers, products, and orders.',
    capabilities: ['Marketplace concepts', 'Seller and catalog workflows', 'Order and commerce concepts', 'Payments integration'],
    marketingProductId: 'afumall',
    details: {
      overview: 'AfuMall is the AfuChat marketplace for discovering products from sellers and completing a checkout. Its product listing highlights verified sellers, one-click checkout, and global shipping.',
      overviewBullets: ['Tagline: “Shop smarter.”', 'Seller, catalog, order, and payment details remain conceptual until published.'],
      capabilities: ['Curated marketplace and product discovery.', 'Verified seller and catalog concepts.', 'One-click checkout and shipping are listed product features; availability and regions are not confirmed.'],
      workflows: 'AfuMall is organized around discovering an item, reviewing seller and product information, and completing an order. Payment processing belongs to the unified Payments product.',
      workflowBullets: ['Do not create a separate Mall payments product or API.', 'Seller onboarding, order state, fulfillment, and returns are not specified.'],
      resources: 'No seller, catalog, product, cart, order, fulfillment, or marketplace event schemas are published.',
      security: 'Seller verification and checkout are product claims; verification criteria, fraud controls, refunds, and access permissions are not documented.',
      securityBullets: ['Do not infer seller vetting or buyer-protection guarantees.', 'Payment data and transactions belong to the unified Payments scope.'],
      availability: 'AfuMall has a product listing, but this developer page does not confirm API or SDK availability. Shipping regions, launch dates, pricing, endpoints, packages, and credentials are not published here.',
    },
  },
  {
    slug: 'news',
    title: 'News',
    description: 'AfuNews product and developer documentation.',
    capabilities: ['Personalized news feed', 'Global publisher content', 'Real-time alerts', 'Offline reading'],
    marketingProductId: 'afunews',
    details: {
      overview: 'AfuNews is a personalized news feed that aggregates content from global publishers. Its product listing highlights real-time alerts, unbiased reporting, and offline reading.',
      overviewBullets: [
        'Product-listed features include real-time alerts, unbiased reporting, and offline reading.',
        'Publisher coverage, personalization controls, and alert behavior are not specified in the public developer reference.',
      ],
      capabilities: [
        'Personalized news feed aggregating publisher content.',
        'Real-time alerts.',
        'Unbiased reporting as a stated product feature.',
        'Offline reading.',
      ],
      capabilitiesDescription: 'These capabilities come from the AfuNews product listing. Publisher sources, editorial methodology, alert controls, and offline behavior are not documented here.',
      workflows: 'AfuNews is intended to help readers browse news in a personalized feed and use alerts or offline reading. The exact publisher catalog, alert settings, and offline behavior are not published.',
      workflowBullets: [
        'Do not infer which publishers, topics, or regions are supported.',
        'The public documentation does not specify how personalization or real-time alerts work.',
      ],
      resources: 'No public article, publisher, alert, topic, or reading-list schema is available.',
      security: 'The public product information does not detail personalization inputs, notification consent, or data-retention behavior.',
      securityBullets: ['Review the product’s privacy information before relying on personalization or alerts.', 'Do not infer access to a user’s reading history.'],
      availability: 'AfuNews has a product listing, but this developer page does not confirm public API or SDK availability. No endpoint, package, credential, or integration contract is published here.',
    },
  },
  {
    slug: 'blog',
    title: 'Blog',
    description: 'AfuBlog product and developer documentation.',
    capabilities: ['Writing and publishing', 'Typography-focused reading', 'Audience analytics', 'Monetization options'],
    marketingProductId: 'afublog',
    details: {
      overview: 'AfuBlog is a publishing platform for creators and thinkers. Its product listing highlights typography-focused publishing, audience analytics, and monetization options.',
      overviewBullets: [
        'Product-listed features include beautiful typography, audience analytics, and monetization options.',
        'Publishing workflows, analytics metrics, and monetization terms are not specified in the public developer reference.',
      ],
      capabilities: [
        'Writing and publishing for creators and thinkers.',
        'Typography-focused reading and presentation.',
        'Audience analytics.',
        'Monetization options.',
      ],
      capabilitiesDescription: 'These capabilities come from the AfuBlog product listing. The editor, publication settings, analytics metrics, and monetization methods are not documented here.',
      workflows: 'AfuBlog is positioned around writing and publishing content for an audience. The public developer reference does not specify an authoring workflow, review process, or publication controls.',
      workflowBullets: [
        'Do not infer editor features, supported formats, or audience-management controls.',
        'Monetization availability and terms are not published in this reference.',
      ],
      resources: 'No public article, author, publication, analytics, or monetization schema is available.',
      security: 'The public product information does not specify content visibility, author permissions, analytics privacy, or payout controls.',
      securityBullets: ['Review the product’s privacy and monetization terms before relying on analytics or paid features.', 'Do not infer access to private drafts or audience data.'],
      availability: 'AfuBlog has a product listing, but this developer page does not confirm public API or SDK availability. No endpoint, package, credential, or integration contract is published here.',
    },
  },
  {
    slug: 'ads',
    title: 'Ads',
    description: 'Ads describes advertising and campaign concepts across the AfuChat ecosystem.',
    capabilities: ['Campaign and placement concepts', 'Audience and consent considerations', 'Measurement concepts', 'Brand safety'],
    details: {
      overview: 'Ads describes the conceptual advertising layer across the AfuChat ecosystem, including campaign planning, placements, measurement, and brand safety.',
      overviewBullets: ['Audience use must account for consent and applicable privacy requirements.', 'No public advertising inventory or campaign API is confirmed.'],
      capabilities: ['Campaign and placement concepts.', 'Audience and consent considerations.', 'Measurement and brand-safety concepts.'],
      workflows: 'A future campaign workflow would need to define an advertiser, approved creative, placement, audience criteria, and measurement. No campaign lifecycle or targeting controls are published.',
      workflowBullets: ['Do not infer audience attributes, ad targeting, or delivery guarantees.', 'No bid, budget, or billing behavior is specified.'],
      resources: 'No campaign, creative, placement, audience, impression, click, or reporting schema is published.',
      security: 'Advertising requires transparent consent and careful use of user data. The developer reference does not specify consent signals, retention, targeting restrictions, or review controls.',
      securityBullets: ['Do not infer access to personal data or targeting segments.', 'Treat brand safety and measurement as conceptual areas only.'],
    },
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
    details: {
      overview: 'Payments is the single product home for payment processing, balances, funding, transfers, commerce, utilities, and travel booking. Wallet, ACoin, merchant payments, and QR payments are capabilities within Payments, not separate product identities.',
      overviewBullets: ['Users fund their existing AfuChat payment balance before travel booking.', 'External providers may fund that balance; they do not replace it as the payment source during booking.'],
      capabilitiesDescription: 'Payments groups the ecosystem’s payment capabilities under one product. The list below is conceptual and does not publish a production contract.',
      workflows: 'The unified Payments product covers funding, balance use, collections, transfers, commerce, bills, and booking payments. Travel bookings must be paid from the user’s existing AfuChat balance at booking time.',
      workflowBullets: [
        'External providers may be used to fund an AfuChat balance before booking.',
        'Do not create separate Wallet, ACoin, Merchant, or QR Payments product or API identities.',
        'Payment confirmations, reconciliation, refunds, and notifications remain within Payments.',
      ],
      resources: 'No payment, balance, transfer, merchant, bill, booking, or transaction schemas are published.',
      resourceBullets: ['No production endpoints, request methods, or payloads are available.', 'Provider connections, event guarantees, currency behavior, and retention are not specified.'],
      security: 'Payment integrations need verified authorization, secure handling of financial data, and clear user consent. Scopes, regulatory status, provider agreements, and compliance controls are not published.',
      securityBullets: ['Never store or expose payment credentials in client code.', 'Do not claim a payment method or provider is supported without a published reference.'],
    },
  },
];

function createAfuChatDirectorySections(): DocsSection[] {
  return AFUCHAT_GUIDE_GROUPS.map((group) => {
    const links = group.guideSlugs.flatMap((slug) => {
      const plan = AFUCHAT_GUIDE_PLANS.find((item) => item.slug === slug);
      return plan
        ? [{ label: plan.title, href: `${DOCS_ROOT}/products/afuchat/${plan.slug}` }]
        : [];
    });
    return section(
      `guide-group-${group.id}`,
      group.title,
      group.description,
      undefined,
      links,
    );
  });
}

function createAfuChatGuideDocs(): DeveloperDoc[] {
  const sourceSections = new Map(
    (productCatalog.find((item) => item.slug === 'afuchat')?.details?.guideSections ?? [])
      .map((source) => [source.id, source]),
  );

  return AFUCHAT_GUIDE_PLANS.map((plan) => {
    const contentSections = (plan.sourceSectionIds ?? []).flatMap((id) => {
      const source = sourceSections.get(id);
      return source ? [section(source.id, source.title, source.body, source.bullets)] : [];
    });

    if (plan.overview) {
      contentSections.unshift(section(
        'overview',
        plan.overview.title,
        plan.overview.body,
        plan.overview.bullets,
      ));
    }

    contentSections.push(...plan.stepSections.map((step) =>
      section(step.id, step.title, step.body, undefined, undefined, step.steps),
    ));

    const relatedLinks = (plan.relatedSlugs ?? []).flatMap((slug) => {
      const related = AFUCHAT_GUIDE_PLANS.find((item) => item.slug === slug);
      return related
        ? [{ label: related.title, href: `${DOCS_ROOT}/products/afuchat/${related.slug}` }]
        : [];
    });
    if (relatedLinks.length > 0) {
      contentSections.push(section(
        'related-guides',
        'Related AfuChat guides',
        'Continue with these guides for the next part of the AfuChat experience.',
        undefined,
        relatedLinks,
      ));
    }
    if (plan.links?.length) {
      contentSections.push(section(
        'support-links',
        'Support and policies',
        'Use these official channels for help and current product policies.',
        undefined,
        plan.links,
      ));
    }

    return {
      title: plan.title,
      pageTitle: plan.pageTitle,
      href: `${DOCS_ROOT}/products/afuchat/${plan.slug}`,
      description: plan.description,
      group: 'AfuChat',
      navGroup: plan.navGroup,
      status: 'Production',
      breadcrumbs: ['Products', 'AfuChat', plan.title],
      sections: contentSections,
    };
  });
}

const apiCatalog: CatalogItem[] = [
  { slug: 'account', title: 'Account API', description: 'Conceptual account-related operations and resource boundaries.', owner: 'Identity' },
  { slug: 'authentication', title: 'Authentication API', description: 'Authentication concepts and access lifecycle responsibilities.', owner: 'Identity' },
  { slug: 'identity', title: 'Identity API', description: 'Identity resources, verification concepts, and permissions.', owner: 'Identity' },
  { slug: 'social', title: 'Social API', description: 'Social content and relationship concepts.', owner: 'AfuChat' },
  { slug: 'messaging', title: 'Messaging API', description: 'Messaging workflows and conversation concepts.', owner: 'AfuChat' },
  { slug: 'communication', title: 'Communication API', description: 'Cross-channel communication concepts.', owner: 'AfuChat' },
  { slug: 'real-time', title: 'Real-Time API', description: 'Real-time delivery concepts, including WebSockets and server-sent events.', owner: 'Shared infrastructure' },
  { slug: 'ai', title: 'Engagera AI API', description: 'Engagera AI chat and live web search methods exposed through the official TypeScript SDK.', owner: 'Engagera' },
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
  title: slug === 'typescript' ? 'Engagera TypeScript SDK' : `${title} SDK`,
  description: slug === 'typescript'
    ? 'Published TypeScript SDK for Engagera AI chat, streaming, and optional AfuBot live web crawling.'
    : `SDK planning notes for developers building with ${title}. No published package or version is confirmed for this language reference.`,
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
   ['afuchat', 'AfuChat architecture', 'Production user journeys for messaging and social content; internal deployment topology is not public.'],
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
  const engageraAiApi = item.slug === 'ai';
  return {
    title: item.title,
    href: toHref('apis', item.slug),
    description: item.description,
    group: 'APIs',
    status: engageraAiApi ? 'Production' : 'Coming soon',
    breadcrumbs: ['APIs', item.title],
    sections: engageraAiApi ? [
      section(
        'purpose',
        'Purpose and ownership',
        'Engagera’s supported developer interface is the official TypeScript SDK. It exposes AI chat completions, streaming, and optional AfuBot live web crawling.',
        ['Owner: Engagera', 'Status: Production.'],
      ),
      section(
        'workflows',
        'Supported workflows',
        'Initialize the SDK with an API key and use client.chat.create for a complete response, client.chat.stream for streamed events, or client.afubot.search for a standalone live web search.',
        ['Set useAfuBot: true to add live crawling to a chat request.', 'Use the package README for exact options, model IDs, event types, and response fields.'],
      ),
      section(
        'resources',
        'Methods and response types',
        'The SDK README documents message types, search sources, chat responses, stream events, errors, and usage information. This website does not publish a separate raw HTTP endpoint specification.',
        undefined,
        [{ label: 'Read the Engagera SDK reference', href: 'https://www.npmjs.com/package/@afuchat1/engagera' }],
      ),
      section(
        'security',
        'Authentication and security',
        'The SDK client requires an API key. Store it in a trusted environment and do not expose it in a browser bundle, public repository, or client-side application.',
        ['API calls through the SDK are separate from Engagera platform memories, settings, documents, and conversation history.'],
      ),
      section(
        'related',
        'Related documentation',
        'The product guide explains Engagera’s user-facing capabilities. The package reference is the technical source for current SDK usage.',
        undefined,
        [
          { label: 'Engagera product guide', href: `${DOCS_ROOT}/products/engagera` },
          { label: 'Engagera SDK on npm', href: 'https://www.npmjs.com/package/@afuchat1/engagera' },
          { label: 'Engagera SDK source', href: 'https://github.com/afuchat1/sdk' },
        ],
      ),
      section(
        'availability',
        'Availability',
        'Engagera’s official SDK is publicly available. The npm package page is the source of truth for the current release and complete developer reference.',
        ['The published package is @afuchat1/engagera.'],
      ),
    ] : [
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
  const engageraSdk = item.slug === 'typescript';
  return {
    title: item.title,
    href: toHref('sdks', item.slug),
    description: item.description,
    group: 'SDKs',
    status: engageraSdk ? 'Production' : 'Coming soon',
    breadcrumbs: ['SDKs', item.title],
    sections: engageraSdk ? [
      section(
        'overview',
        'Overview',
        'The official TypeScript SDK for Engagera is published as @afuchat1/engagera. It exposes chat completions, streamed chat events, and AfuBot live web search.',
        ['Status: Production.', 'The npm package page contains the current release and complete reference.'],
        [{ label: 'Open the Engagera package on npm', href: 'https://www.npmjs.com/package/@afuchat1/engagera' }],
      ),
      section(
        'capabilities',
        'Supported capabilities',
        'Use client.chat.create for non-streaming responses, client.chat.stream for text and status events, and client.afubot.search for live web crawling.',
        ['Install with npm install @afuchat1/engagera.', 'The SDK README documents supported models, TypeScript types, and runtime support.'],
      ),
      section(
        'authentication',
        'Authentication and key handling',
        'The SDK client is initialized with an API key. Keep the key in a trusted server-side environment and do not ship it in a public browser bundle.',
      ),
      section(
        'related',
        'Package and source',
        'For the full method reference, installation instructions, configuration options, and release history, use the official package documentation.',
        undefined,
        [
          { label: 'Engagera SDK on npm', href: 'https://www.npmjs.com/package/@afuchat1/engagera' },
          { label: 'Engagera SDK source', href: 'https://github.com/afuchat1/sdk' },
          { label: 'Engagera product guide', href: `${DOCS_ROOT}/products/engagera` },
        ],
      ),
      section(
        'availability',
        'Availability',
        'The Engagera TypeScript SDK is published. This page covers the verified integration boundary; other product and language SDK pages retain their own availability status.',
      ),
    ] : [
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
    afuchat: ['AfuChat mobile app', 'Account and privacy settings', 'Chats, groups, and channels', 'Social content and in-app services'],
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
  description: 'Guides to AfuChat products, current user-facing features, and published developer references.',
  group: 'Start here',
  status: 'Conceptual',
  breadcrumbs: ['Start here', 'Overview'],
  illustration: '/assets/developer-docs/platform-map-clean.png',
  sections: [
    section('ecosystem', 'The ecosystem', 'AfuChat is a production mobile product. These public docs explain its current user-facing features and clearly separate them from third-party developer integrations, which must have their own published contract.'),
    section('how-to-use', 'How to use these docs', 'Start with a product guide to learn how the app works. Use API, SDK, and integration pages only when they provide an explicitly published technical contract; a production app does not automatically expose a public API.'),
    section('availability', 'Availability labels', 'Production describes a released user-facing product. Coming soon means the specific developer reference or service is not confirmed for public use. Conceptual marks planning material, not a live implementation.', ['Do not infer endpoints, credentials, packages, pricing, launch dates, provider agreements, or geographic coverage from a product page.']),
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
  const isProductCategory = slug === 'products';
  return {
    title,
    href: `${DOCS_ROOT}/${slug}`,
    description,
    group,
    status,
    breadcrumbs: [title],
    sections: [
      section(
        'overview',
        `About ${title}`,
        isProductCategory
          ? 'Explore the AfuChat product family. Product guides explain user-facing capabilities and workflows; developer API availability is stated separately.'
          : description,
      ),
      section(
        'directory',
        `${title} directory`,
        isProductCategory
          ? `Browse all ${entries.length} products. Open a guide for its purpose, current capabilities, practical workflows, and any separate developer-reference status.`
          : `Browse the ${entries.length} documentation pages in this collection. Each entry describes an intended capability and its current documentation status.`,
        entries.map((entry) => entry.title),
      ),
      section(
        'availability',
        'Availability and accuracy',
        isProductCategory
          ? 'A product can be in production while its public APIs or SDKs remain unpublished. Follow each page’s product and developer-access status separately.'
          : 'A category page is an index, not a production commitment. Follow the status on each page and use only verified technical contracts when they are published.',
        ['No production endpoint, package, credential, launch date, pricing, coverage, or provider agreement is implied.'],
      ),
    ],
  };
}

const categoryDocs: DeveloperDoc[] = [
  createCategoryDoc('Products', 'products', 'Products', 'Product documentation for the AfuChat ecosystem.', productCatalog, 'Production'),
  createCategoryDoc('APIs', 'apis', 'APIs', 'Engagera’s AI chat and live search API is available through its official SDK; other API pages state their status individually.', apiCatalog, 'Production'),
  createCategoryDoc('SDKs', 'sdks', 'SDKs', 'The Engagera TypeScript SDK is published; other product and language SDK pages state availability individually.', sdkCatalog, 'Production'),
  createCategoryDoc('Infrastructure', 'infrastructure', 'Infrastructure', 'Shared capabilities that support multiple products across the ecosystem.', infrastructureCatalog),
  createCategoryDoc('Technologies', 'technologies', 'Technologies', 'Technical references for protocols, architecture patterns, and secure integration practices.', technologyCatalog),
  createCategoryDoc('Integrations', 'integrations', 'Integrations', 'Conceptual and future connections between AfuChat products, developer applications, and external services.', integrationCatalog, 'Coming soon'),
  createCategoryDoc('Guides', 'guides', 'Guides', 'Practical planning guides for developers exploring products and integration concepts.', guideCatalog),
  createCategoryDoc('Architecture', 'architecture', 'Architecture', 'Conceptual diagrams and system relationships for the AfuChat ecosystem.', architectureCatalog),
];

const afuchatGuideDocs = createAfuChatGuideDocs();

export const DEVELOPER_DOCS: DeveloperDoc[] = [
  overviewDoc,
  updatesDoc,
  ...categoryDocs,
  ...productCatalog.map(createProductDoc),
  ...afuchatGuideDocs,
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
  ...AFUCHAT_GUIDE_GROUPS.map((group) => ({
    title: group.navTitle,
    items: DEVELOPER_DOCS.filter((doc) => doc.navGroup === group.navTitle),
  })),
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
