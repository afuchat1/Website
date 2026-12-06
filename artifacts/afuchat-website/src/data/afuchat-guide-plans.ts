export type AfuChatGuideStepSection = {
  id: string;
  title: string;
  body: string;
  steps: string[];
};

export type AfuChatGuidePlan = {
  slug: string;
  title: string;
  pageTitle: string;
  description: string;
  navGroup: string;
  sourceSectionIds?: string[];
  overview?: {
    title: string;
    body: string;
    bullets?: string[];
  };
  stepSections: AfuChatGuideStepSection[];
  relatedSlugs?: string[];
  links?: { label: string; href: string }[];
};

export const AFUCHAT_GUIDE_GROUPS = [
  {
    id: 'start-here',
    title: 'Start here',
    navTitle: 'AfuChat: Start here',
    description: 'Set up your account, profile, and first connections.',
    guideSlugs: ['getting-started'],
  },
  {
    id: 'communication',
    title: 'Communication',
    navTitle: 'AfuChat: Communication',
    description: 'Learn direct messaging, group conversations, and voice calls.',
    guideSlugs: ['messaging', 'voice-calls'],
  },
  {
    id: 'communities-content',
    title: 'Communities and content',
    navTitle: 'AfuChat: Communities and content',
    description: 'Create or join shared spaces, publish updates, and watch short videos.',
    guideSlugs: ['communities', 'social-content'],
  },
  {
    id: 'discovery',
    title: 'Discovery and AI',
    navTitle: 'AfuChat: Discovery and AI',
    description: 'Find people and content, then use AfuAI tools where available.',
    guideSlugs: ['search-and-ai'],
  },
  {
    id: 'money-services',
    title: 'Money and services',
    navTitle: 'AfuChat: Money and services',
    description: 'Use wallet actions and supported in-app services with clear confirmations.',
    guideSlugs: ['wallet-and-payments', 'apps-and-services'],
  },
  {
    id: 'shop-business',
    title: 'Shopping and business',
    navTitle: 'AfuChat: Shopping and business',
    description: 'Browse shops, manage orders, and explore business and creator tools.',
    guideSlugs: ['shops-and-orders', 'business-tools'],
  },
  {
    id: 'more-experiences',
    title: 'More AfuChat experiences',
    navTitle: 'AfuChat: More experiences',
    description: 'Use dedicated spaces for matching, football, gifts, and memberships.',
    guideSlugs: ['afumatch', 'afufootball', 'gifts-and-memberships'],
  },
  {
    id: 'account-safety',
    title: 'Account, privacy, and help',
    navTitle: 'AfuChat: Account and help',
    description: 'Manage notifications and privacy, control your data, and get support.',
    guideSlugs: ['privacy-and-notifications', 'data-controls', 'help-and-support'],
  },
] as const;

export const AFUCHAT_GUIDE_PLANS: AfuChatGuidePlan[] = [
  {
    slug: 'getting-started',
    title: 'Account and profile',
    pageTitle: 'Create your AfuChat account and profile',
    description: 'Register or sign in, finish your profile, and make your first connections.',
    navGroup: 'AfuChat: Start here',
    sourceSectionIds: ['account-setup', 'profile-and-discovery'],
    stepSections: [
      {
        id: 'register-or-sign-in',
        title: 'Register or sign in',
        body: 'Choose the sign-in route already associated with your account. Email registration includes verification; the app may also present Google or GitHub sign-in.',
        steps: [
          'Open AfuChat and choose the sign-in method shown on the welcome screen.',
          'For email registration, enter your email, create a password of at least eight characters, confirm the age requirement, and accept the Terms of Service and Privacy Policy.',
          'Open the verification email and enter the six-digit code in AfuChat. If it does not arrive, check spam and use the resend option.',
          'For an existing account, sign in with the same email or provider you used before. Use Forgot Password if you need to reset an email password.',
          'After sign-in, complete the profile prompts and review the visibility settings before sharing more information.',
        ],
      },
      {
        id: 'find-people',
        title: 'Find people and open profiles',
        body: 'AfuChat gives you several ways to discover people. What you can see depends on account visibility and privacy settings.',
        steps: [
          'Open Discover, Contacts, or Search from the app navigation.',
          'Search using the person’s name or public handle when you know it.',
          'Open a result to review the profile and available actions.',
          'Use the action shown on the profile to start a conversation or follow the person, if that option is available.',
          'If a person does not appear, check your search terms and remember that private-account settings can limit discovery.',
        ],
      },
    ],
    relatedSlugs: ['messaging', 'privacy-and-notifications'],
  },
  {
    slug: 'messaging',
    title: 'Chats and messages',
    pageTitle: 'Use chats and messaging in AfuChat',
    description: 'Start a direct or group conversation and manage messages, media, and chat controls.',
    navGroup: 'AfuChat: Communication',
    sourceSectionIds: ['messages'],
    stepSections: [
      {
        id: 'start-a-chat',
        title: 'Start a direct or group chat',
        body: 'Chats is the home for ongoing conversations. You can continue an existing chat or start one with a person or group you can access.',
        steps: [
          'Open Chats and select an existing conversation, or choose the new-chat action.',
          'Find and select the person or group you want to contact.',
          'Write your message in the composer and send it.',
          'To share media or a file, use the attachment controls available beside the composer and select the item to share.',
          'Return to the conversation list to switch chats; reopen a conversation to review its message history.',
        ],
      },
      {
        id: 'message-controls',
        title: 'Use message and conversation controls',
        body: 'AfuChat can show replies, reactions, delivery or read status, appearance settings, and temporary-chat options. Which controls appear depends on the conversation and message.',
        steps: [
          'Open the conversation and use the controls attached to a message to reply or react.',
          'Check the message status before resending after a connection interruption.',
          'Open chat information or settings to adjust available appearance and conversation options.',
          'If you use Temporary Chat, select the requested auto-delete period in chat settings and confirm it is active before relying on it.',
        ],
      },
    ],
    relatedSlugs: ['voice-calls', 'communities', 'help-and-support'],
  },
  {
    slug: 'voice-calls',
    title: 'Voice calls',
    pageTitle: 'Make voice calls in AfuChat',
    description: 'Start a voice call from a conversation and troubleshoot the connection and microphone.',
    navGroup: 'AfuChat: Communication',
    sourceSectionIds: ['voice-calls'],
    stepSections: [
      {
        id: 'start-a-call',
        title: 'Start and manage a call',
        body: 'Voice calling is part of AfuChat conversations. A successful call needs a working network connection and microphone permission on your device.',
        steps: [
          'Open the conversation with the person you want to call.',
          'Select the voice-call control when it is available.',
          'Allow microphone access when your device asks for permission.',
          'Use the in-call controls to manage the call, then end it when you are finished.',
          'If the call does not connect, check your network and microphone permission before trying again.',
        ],
      },
      {
        id: 'call-privacy',
        title: 'Call privacy and expectations',
        body: 'Call quality depends on the device and network. Do not assume calls are recorded or end-to-end encrypted unless current product disclosures explicitly state that.',
        steps: [
          'Call only people you intend to contact and follow the app’s safety guidance.',
          'Review microphone access in your device settings if you no longer want AfuChat to use it.',
          'Report unwanted or unsafe contact through the available in-app safety controls.',
        ],
      },
    ],
    relatedSlugs: ['messaging', 'privacy-and-notifications'],
  },
  {
    slug: 'communities',
    title: 'Groups and channels',
    pageTitle: 'Build and join AfuChat communities',
    description: 'Understand the difference between group conversations and one-to-many channels.',
    navGroup: 'AfuChat: Communities and content',
    sourceSectionIds: ['groups-and-channels'],
    stepSections: [
      {
        id: 'join-or-open',
        title: 'Find and join a community',
        body: 'Communities brings groups and channels together while keeping their purposes distinct: groups are shared conversations; channels are broadcast spaces for updates.',
        steps: [
          'Open Communities and choose the Groups or Channels view.',
          'Browse the spaces available to your account or open a community link you trust.',
          'Review the name, description, visibility, and membership details before joining. If access is paid, check the price and terms first.',
          'Select Join or Subscribe when that action is available, then open the space to read or participate.',
          'Use the community controls to review membership or notification options.',
        ],
      },
      {
        id: 'create-a-space',
        title: 'Create a group or channel',
        body: 'Creation options depend on the account and product limits shown in the app. Public group discovery requires an available public username.',
        steps: [
          'Open Communities and choose the create action.',
          'Select whether you are creating a group for shared discussion or a channel for one-to-many updates.',
          'Enter the requested name and details, then set the visibility and access options.',
          'For a public group, choose an available public username when prompted.',
          'Review the settings before creating the space and inviting or sharing it with others.',
        ],
      },
    ],
    relatedSlugs: ['messaging', 'social-content', 'privacy-and-notifications'],
  },
  {
    slug: 'social-content',
    title: 'Posts, stories, and short videos',
    pageTitle: 'Publish and discover social content',
    description: 'Use the feed, stories, articles, and short-video spaces to share and discover content.',
    navGroup: 'AfuChat: Communities and content',
    sourceSectionIds: ['social-content'],
    stepSections: [
      {
        id: 'publish-a-post',
        title: 'Create a post',
        body: 'AfuChat supports social updates that can include text and supported media. Audience and interaction controls may vary by content type.',
        steps: [
          'Open the feed or the create-post action.',
          'Choose the content type and add the text, photo, article, or video you want to share.',
          'Review the audience, profile visibility, and interaction options shown for that post.',
          'Preview the content and publish it when it is ready.',
          'Open your post to review comments, replies, and reactions when those controls are available.',
        ],
      },
      {
        id: 'share-stories-and-videos',
        title: 'Share stories and short videos',
        body: 'Stories or moments are for short-lived sharing. The short-video area is designed for discovering and watching video content.',
        steps: [
          'Open Stories or Moments to create a time-limited update, or open Shorts to browse short videos.',
          'For a story, select supported media and review the audience before sharing.',
          'For a short video, follow the create or upload flow shown in the app and add any requested details.',
          'Preview your media before publishing and use the available controls to remove or manage your content later.',
          'Use report controls if you encounter content that appears unsafe or violates app rules.',
        ],
      },
    ],
    relatedSlugs: ['communities', 'search-and-ai', 'privacy-and-notifications'],
  },
  {
    slug: 'search-and-ai',
    title: 'Search and AfuAI',
    pageTitle: 'Find content and use AfuAI',
    description: 'Search across people and content, and use AI assistance in supported AfuChat experiences.',
    navGroup: 'AfuChat: Discovery and AI',
    sourceSectionIds: ['search-and-ai'],
    stepSections: [
      {
        id: 'search-afuchat',
        title: 'Search for people and content',
        body: 'AfuChat Search is organized around categories. The categories and results available to you depend on your app release and account access.',
        steps: [
          'Open Search from the app navigation.',
          'Choose the category that best matches what you are looking for, such as people, posts, images, videos, channels, or events when shown.',
          'Enter a name, phrase, or topic. Use a suggested query if one helps refine the search.',
          'Open a result to view its profile, post, channel, or other destination.',
          'If a result is missing, try a more specific query and check whether the item is visible to your account.',
        ],
      },
      {
        id: 'use-afuchat-ai',
        title: 'Use AfuAI assistance',
        body: 'AfuAI and related writing tools can assist with questions, suggested replies, rewriting, tone, or transcription in supported flows. Treat generated content as a draft.',
        steps: [
          'Open the AI or writing-assistance feature from the place where it is offered.',
          'Enter a question or request that does not include passwords, payment credentials, or other highly sensitive information.',
          'Review the generated answer or draft for accuracy and tone.',
          'Edit the result yourself before sending it, publishing it, or making a decision based on it.',
          'If a tool is not available in your version, update the app or check the feature availability shown in AfuChat.',
        ],
      },
    ],
    relatedSlugs: ['getting-started', 'social-content', 'help-and-support'],
  },
  {
    slug: 'wallet-and-payments',
    title: 'Wallet, ACoins, and payments',
    pageTitle: 'Use AfuChat Wallet and payment features',
    description: 'Review wallet actions, ACoins, transfers, QR payments, and transaction status safely.',
    navGroup: 'AfuChat: Money and services',
    sourceSectionIds: ['wallet-and-services'],
    stepSections: [
      {
        id: 'complete-a-payment',
        title: 'Review and confirm a payment',
        body: 'AfuChat brings supported payment actions into the app. Available actions and providers can vary by account and region; the confirmation screen is the source for the amount and terms of that transaction.',
        steps: [
          'Open Wallet or the payment feature you need.',
          'Choose the action shown for your task, such as a transfer, payment request, QR scan, or ACoins purchase.',
          'Select or scan the recipient or service and enter the requested amount or details.',
          'Review the recipient, amount, fees, provider terms, and any displayed balance before confirming.',
          'Submit once, then check the transaction or request status before trying again.',
          'Keep the transaction reference if you need to ask support about a pending or missing payment.',
        ],
      },
      {
        id: 'acoin-purchase-help',
        title: 'Resolve an ACoins purchase issue',
        body: 'ACoins purchases usually appear within about 60 seconds. If yours are still missing after five minutes, contact us with the transaction reference.',
        steps: [
          'Wait up to five minutes and refresh the relevant balance or transaction view.',
          'Check whether the purchase is pending before attempting another purchase.',
          'If the ACoins are still missing, open an in-app Payments & ACoins support ticket.',
          'Include the transaction reference and approximate purchase time; never send a password or one-time code.',
          'We review ACoins refund requests case by case within seven days of purchase; approval is not automatic.',
        ],
      },
    ],
    relatedSlugs: ['apps-and-services', 'shops-and-orders', 'help-and-support'],
  },
  {
    slug: 'apps-and-services',
    title: 'Apps and everyday services',
    pageTitle: 'Use AfuChat apps and in-app services',
    description: 'Find the apps catalog and use supported airtime, data, bill, ticket, and hotel services.',
    navGroup: 'AfuChat: Money and services',
    overview: {
      title: 'A catalog of connected services',
      body: 'Our Apps area brings mini-apps and partner-backed service flows into AfuChat. Depending on your account and region, you may find airtime, data bundles, bills and utilities, ticket bookings, and hotels. Each service shows the details you need before you confirm.',
      bullets: [
        'Search the catalog or browse its categories to find a service.',
        'A provider-backed service can have its own eligibility, fees, confirmation, and processing time.',
      ],
    },
    stepSections: [
      {
        id: 'find-a-service',
        title: 'Find an app or service',
        body: 'Use the catalog to locate a service rather than assuming every service is available in every region.',
        steps: [
          'Open Apps from the AfuChat navigation.',
          'Enter a service or app name in the search field, or select a category to narrow the catalog.',
          'Open the service tile and read its description and any availability details.',
          'If you cannot find the service, check the category and search again; it may not be offered to your account or region.',
        ],
      },
      {
        id: 'complete-a-service',
        title: 'Complete a service request',
        body: 'AfuChat shows the fields and provider terms for the service you selected. Check these details before submitting a request.',
        steps: [
          'Choose the service, such as airtime, a data bundle, a bill, a ticket, or a hotel, when offered.',
          'Enter the recipient, account, destination, dates, or other details requested by that service.',
          'Review the provider, price, fees, and payment method displayed on the confirmation screen.',
          'Confirm the request once and wait for its status or receipt.',
          'If the status remains pending, check the request details before retrying so you do not create a duplicate.',
        ],
      },
    ],
    relatedSlugs: ['wallet-and-payments', 'help-and-support'],
  },
  {
    slug: 'shops-and-orders',
    title: 'Shops, checkout, and orders',
    pageTitle: 'Shop and manage orders in AfuChat',
    description: 'Browse AfuChat shops, review products, use the cart, and follow order status.',
    navGroup: 'AfuChat: Shopping and business',
    overview: {
      title: 'Shopping inside AfuChat',
      body: 'AfuChat brings seller shops, product pages, a cart, and order views together in the platform. Checkout options depend on the seller, item, and payment choices available to your account.',
      bullets: [
        'Review the seller and product details before adding an item to your cart.',
        'Check the final order total and payment details before confirming checkout.',
      ],
    },
    stepSections: [
      {
        id: 'place-an-order',
        title: 'Browse and place an order',
        body: 'Use the product page and checkout summary to understand what you are buying and what will be charged.',
        steps: [
          'Open a shop or seller profile and browse the available products.',
          'Open a product page and review its description, options, seller, and displayed price.',
          'Add the item to your cart and review quantities or other available selections.',
          'Continue to checkout and verify the order details, total, and payment method.',
          'Confirm the order only after the summary is correct.',
          'Open My Orders or the order view to check the latest status and details.',
        ],
      },
      {
        id: 'seller-order-tools',
        title: 'Seller tools and order management',
        body: 'Seller and shop-management screens are available to accounts with the relevant access. Use the in-app shop and order views to manage the parts of the sale AfuChat exposes to your account.',
        steps: [
          'Open the shop-management area when it is available to your account.',
          'Review your product listings and order queue before changing availability or processing an order.',
          'Open an order to review its details and use the status actions shown in the app.',
          'Keep order communications and any payment or fulfilment issue attached to the correct order reference.',
        ],
      },
    ],
    relatedSlugs: ['wallet-and-payments', 'business-tools', 'help-and-support'],
  },
  {
    slug: 'business-tools',
    title: 'Companies, freelance, and identity',
    pageTitle: 'Use AfuChat business and identity tools',
    description: 'Explore company pages, business verification, freelance services, and digital identity features.',
    navGroup: 'AfuChat: Shopping and business',
    overview: {
      title: 'Tools for organizations and professionals',
      body: 'Our company profiles, business verification, freelance experiences, and digital identity tools give organizations and professionals dedicated ways to represent their work in AfuChat. The information each feature requests depends on the task you choose.',
      bullets: [
        'Company profiles provide a dedicated place for an organization’s public presence.',
        'Verification and identity steps require the information requested in the app; do not submit documents unless you understand the purpose and consent to the process.',
        'Freelance and business options can depend on account access and region.',
      ],
    },
    stepSections: [
      {
        id: 'create-company',
        title: 'Create or manage a company profile',
        body: 'Use the company area to set up or manage an organization profile. The app shows the fields and permissions required for your account.',
        steps: [
          'Open the Company area from the app or Apps catalog.',
          'Choose the create-company flow if you are setting up a new organization, or open Manage for an existing one.',
          'Enter the requested public details and review them for accuracy.',
          'Submit verification information only through the in-app verification flow when requested.',
          'Return to the company profile to review its status and manage the options available to your account.',
        ],
      },
      {
        id: 'professional-identity',
        title: 'Use freelance and digital identity features',
        body: 'Freelance and digital identity are separate feature areas. Follow the prompts in each one and verify the audience before sharing professional or identity details.',
        steps: [
          'Open the freelance or digital identity feature from its app tile or navigation entry.',
          'Review what information the feature asks for and how it will be displayed.',
          'Complete only the fields required for the action you want to take.',
          'Review your listing or identity details before submitting or sharing them.',
          'Use the relevant settings or support route if information needs correction.',
        ],
      },
    ],
    relatedSlugs: ['shops-and-orders', 'privacy-and-notifications', 'help-and-support'],
  },
  {
    slug: 'afumatch',
    title: 'AfuMatch',
    pageTitle: 'Set up and use AfuMatch',
    description: 'Set up matching preferences, explore profiles, and manage your AfuMatch experience.',
    navGroup: 'AfuChat: More experiences',
    overview: {
      title: 'A dedicated matching experience',
      body: 'AfuMatch is AfuChat’s dedicated matching experience, with its own profile, preferences, discovery, and settings. Its preferences help shape what you see there; they do not replace your ordinary AfuChat profile or privacy controls.',
      bullets: [
        'Profile and preference details shape which people and recommendations you see.',
        'Review privacy and safety controls before sharing personal information or starting a conversation.',
      ],
    },
    stepSections: [
      {
        id: 'set-up-match',
        title: 'Set up your AfuMatch profile',
        body: 'Complete the dedicated profile and preference steps before relying on recommendations.',
        steps: [
          'Open AfuMatch and review its introduction and participation requirements.',
          'Complete the profile details requested by the matching experience.',
          'Open Preferences and choose the options you want AfuMatch to use.',
          'Review your profile and preferences before making them available to other people.',
        ],
      },
      {
        id: 'discover-match',
        title: 'Browse and manage matches',
        body: 'Use AfuMatch’s profile views and settings to control how you browse and interact.',
        steps: [
          'Open the discovery or match view in AfuMatch.',
          'Review a profile before choosing an available interaction.',
          'Open the full profile when you need more context.',
          'Use AfuMatch settings to revisit your preferences or pause participation if that control is available.',
          'Report or block unwanted contact using the safety controls provided in AfuChat.',
        ],
      },
    ],
    relatedSlugs: ['getting-started', 'privacy-and-notifications', 'help-and-support'],
  },
  {
    slug: 'afufootball',
    title: 'AfuFootball',
    pageTitle: 'Explore football in AfuChat',
    description: 'Use football search and browse league, team, and match pages.',
    navGroup: 'AfuChat: More experiences',
    overview: {
      title: 'Football discovery',
      body: 'AfuFootball is AfuChat’s football discovery experience. Search and dedicated league, team, and match pages help you move from a competition or club to the match information available in your release.',
      bullets: [
        'The football experience has its own search, league, team, and match views.',
        'The app displays the information available for each item; this guide does not promise live data coverage or a particular data provider.',
      ],
    },
    stepSections: [
      {
        id: 'find-football',
        title: 'Find a team, league, or match',
        body: 'Start from football search or open a competition page and follow the links available in the app.',
        steps: [
          'Open AfuFootball from its app entry or feature link.',
          'Use football search to look for a league, team, or match.',
          'Open the result to see its dedicated page.',
          'From a team or league, open a listed match when you want to view match details.',
          'If information is missing, check the item name and the current coverage shown in AfuFootball.',
        ],
      },
    ],
    relatedSlugs: ['search-and-ai', 'help-and-support'],
  },
  {
    slug: 'gifts-and-memberships',
    title: 'Gifts, memberships, and achievements',
    pageTitle: 'Use gifts, memberships, and achievements',
    description: 'Explore gifts, red envelopes, membership plans, and achievement milestones in AfuChat.',
    navGroup: 'AfuChat: More experiences',
    overview: {
      title: 'Optional ways to participate',
      body: 'Gifts, red envelopes, and memberships add ways to participate in AfuChat communities and conversations. Some actions use ACoins or a paid plan; AfuChat shows the recipient, amount, plan, and terms on the final review screen.',
      bullets: [
        'Availability and eligibility can vary by account.',
        'Review the recipient, value, renewal terms, and payment source before confirming.',
        'AfuChat’s account-deletion warning states remaining ACoins are forfeited and active Premium or Platinum subscriptions are not refunded.',
      ],
    },
    stepSections: [
      {
        id: 'send-a-gift',
        title: 'Review a gift or red-envelope action',
        body: 'Use the in-app flow to understand who receives a gift or envelope and what will be deducted before you send it.',
        steps: [
          'Open Gifts or the red-envelope action from the relevant conversation or feature.',
          'Choose the available gift or envelope option and select the recipient when prompted.',
          'Enter an amount or message only if the flow asks for one.',
          'Review the recipient, value, ACoins balance, and any displayed terms.',
          'Confirm only when the details are correct, then check the resulting status in the app.',
        ],
      },
      {
        id: 'review-membership',
        title: 'Review a membership plan',
        body: 'Membership terms can change. Use the current AfuChat plan screen as the source of truth rather than relying on an old price or feature list.',
        steps: [
          'Open the Premium or membership area shown in your account.',
          'Compare the available plan details, price, and renewal terms.',
          'Read the confirmation screen before purchasing or changing a plan.',
          'Keep the confirmation or transaction reference for support.',
          'Contact support if you need help with a charge or subscription status.',
        ],
      },
      {
        id: 'check-achievements',
        title: 'Check achievements',
        body: 'Achievements track milestones shown in your account. What counts and whether a reward is available is displayed in the feature itself.',
        steps: [
          'Open Achievements from the app navigation or Apps area.',
          'Review each milestone and the progress displayed for your account.',
          'Follow the in-app instructions for a milestone when it becomes available.',
          'If a reward is shown, review its terms before claiming or using it.',
        ],
      },
    ],
    relatedSlugs: ['wallet-and-payments', 'data-controls', 'help-and-support'],
  },
  {
    slug: 'privacy-and-notifications',
    title: 'Privacy, safety, and notifications',
    pageTitle: 'Control privacy, safety, and notifications',
    description: 'Choose who can find and contact you, manage unwanted interactions, and control alerts.',
    navGroup: 'AfuChat: Account and help',
    sourceSectionIds: ['privacy-and-safety', 'notifications'],
    stepSections: [
      {
        id: 'change-privacy',
        title: 'Review privacy and safety settings',
        body: 'AfuChat separates account visibility, interactions, messaging, and blocked or restricted accounts into settings so you can adjust each part independently.',
        steps: [
          'Open Settings → Privacy.',
          'Review account privacy and profile visibility first.',
          'Open messaging and interaction settings to control who can contact or interact with you.',
          'Use Blocked Users to stop contact or Restricted Accounts to limit interactions without a full block.',
          'Use report tools on a profile or content item when you need to flag a safety concern.',
        ],
      },
      {
        id: 'manage-alerts',
        title: 'Manage notifications and device permissions',
        body: 'AfuChat notification preferences and your device’s operating-system permission work together. Both must allow alerts for a push notification to appear.',
        steps: [
          'Open Settings → Notifications in AfuChat.',
          'Choose which categories to receive, such as messages, calls, social activity, and payments or orders.',
          'Set quiet time or group related notifications if those options are available.',
          'Open your device settings and confirm notifications are allowed for AfuChat.',
          'Review microphone, camera, and media-library permissions separately when a feature cannot access them.',
        ],
      },
    ],
    relatedSlugs: ['getting-started', 'data-controls', 'help-and-support'],
  },
  {
    slug: 'data-controls',
    title: 'Export and delete account data',
    pageTitle: 'Export your data or close your AfuChat account',
    description: 'Download a copy of your information or review the account-closure process before proceeding.',
    navGroup: 'AfuChat: Account and help',
    sourceSectionIds: ['export-data', 'delete-account'],
    stepSections: [
      {
        id: 'export-my-data',
        title: 'Export a copy of your data',
        body: 'AfuChat lets you request an export from Manage Account. The identity check protects the account before personal data is prepared.',
        steps: [
          'Open Settings → Manage Account → Export My Data.',
          'Complete the identity confirmation shown in AfuChat.',
          'Select the categories you want, such as profile, messages, posts, activity, and transactions.',
          'Choose XLSX or JSON and submit the export request.',
          'Save the generated file somewhere private; it can contain personal information and conversation history.',
        ],
      },
      {
        id: 'close-account',
        title: 'Request account closure',
        body: 'Account closure is a deliberate process, not a sign-out. Before you confirm, AfuChat explains what will be removed and what happens to ACoins and subscriptions.',
        steps: [
          'Export any information you want to keep before starting.',
          'Open Settings → Security → Account closure.',
          'Read the consequences, select a reason, and confirm the account email and handle.',
          'Enter the final confirmation phrase to schedule the request.',
          'The request enters a 30-day waiting queue; follow the account-closure screen for any available cancellation action during that period.',
          'Before confirming, note that remaining ACoins are forfeited and active Premium or Platinum subscriptions are not refunded.',
        ],
      },
    ],
    relatedSlugs: ['privacy-and-notifications', 'help-and-support'],
  },
  {
    slug: 'help-and-support',
    title: 'Troubleshooting and support',
    pageTitle: 'Get help with AfuChat',
    description: 'Resolve common account, messaging, payment, content, and safety issues and contact support.',
    navGroup: 'AfuChat: Account and help',
    sourceSectionIds: ['troubleshooting-and-support'],
    stepSections: [
      {
        id: 'prepare-a-support-request',
        title: 'Open a support ticket',
        body: 'AfuChat support uses categories to route requests to the right team. Include enough detail to reproduce the issue, but never include credentials or verification codes.',
        steps: [
          'Open Help & Support in AfuChat and choose the ticket or new-request flow.',
          'Select the category that best matches the issue: Account & Login, Payments & ACoins, Messaging, Content & Posts, Safety & Privacy, Technical Issue, or General Enquiry.',
          'Describe what happened, when it happened, which feature was involved, and what you had already tried.',
          'Add a transaction reference for a payment issue. Include device or app details when the form offers that option.',
          'Submit the ticket and return to the tickets area to follow its status and replies.',
        ],
      },
      {
        id: 'fix-common-problems',
        title: 'Check common issues first',
        body: 'A quick check can resolve many problems without repeating an action or creating a duplicate payment.',
        steps: [
          'For sign-in, verify the email or provider you originally used and check spam for verification or recovery codes.',
          'For messages, calls, media, or alerts, check the network and the relevant device permission.',
          'For a pending payment, check transaction status before submitting again.',
          'For missing ACoins, wait five minutes and then contact support with the transaction reference.',
          'Our AI assistant drafts initial guidance, and our human support team follows up within 2–4 hours during business hours.',
        ],
      },
    ],
    relatedSlugs: ['wallet-and-payments', 'privacy-and-notifications', 'data-controls'],
    links: [
      { label: 'Open AfuChat help', href: '/help' },
      { label: 'Email support@afuchat.com', href: 'mailto:support@afuchat.com' },
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
    ],
  },
];
