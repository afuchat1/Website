import {
  Mail, MessageCircle, Sparkles, Cloud, Play, ShoppingBag, Newspaper, PenLine,
  LucideIcon
} from 'lucide-react';
import {
  icon3dAfumail, icon3dAfucloud,
  icon3dAfumovies, icon3dAfumall, icon3dAfunews, icon3dAfublog,
  illSvcAfumail, illSvcAfuai, illSvcAfucloud,
  illSvcAfumovies, illSvcAfumall, illSvcAfunews, illSvcAfublog,
} from './illustrations';

export type ProductIcon = LucideIcon;

export const AFUCHAT_ORIGIN_LOGO = '/assets/afuchat-product-logo-blue.png';

export interface ProductData {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  features: string[];
  color: string;
  bgColor: string;
  path: string;
  icon: ProductIcon;
  illustration: string;
  icon3d: string;
  documentationLinks?: ProductDocumentationLink[];
  pageDetails?: ProductPageDetails;
}

export interface ProductDocumentationLink {
  title: string;
  description: string;
  href: string;
}

export interface ProductPageDetails {
  heading: string;
  introduction: string;
  features: { title: string; description: string }[];
}

export const PRODUCT_DATA: ProductData[] = [
  {
    id: "afumail",
    name: "AfuMail",
    tagline: "Your identity. Your gateway.",
    category: "Mail",
    description: "An email service with spam protection and custom-domain support; optional single sign-on is available where supported.",
    features: ["Single Sign On", "Advanced Anti Spam", "Custom Domains"],
    color: "#1F95FF",
    bgColor: "#EBF5FF",
    path: "/products/afumail",
    icon: Mail,
    illustration: illSvcAfumail,
    icon3d: icon3dAfumail,
    documentationLinks: [{
      title: 'AfuMail product guide',
      description: 'AfuMail capabilities and current developer-reference status.',
      href: '/developers/docs/products/mail',
    }],
    pageDetails: {
      heading: 'Email with flexible identity options',
      introduction: 'AfuMail is an email service with anti-spam protection and custom-domain support. It can also serve as an optional sign-in identity across AfuChat products.',
      features: [
        { title: 'Email service', description: 'AfuMail provides an email service for everyday communication.' },
        { title: 'Advanced anti-spam', description: 'Advanced anti-spam protection is one of the product’s listed features.' },
        { title: 'Custom domains and optional sign-in', description: 'The product listing includes custom-domain support and optional single sign-on. Setup details and supported clients are not specified in the public developer reference.' },
      ],
    },
  },
  {
    id: "afuchat",
    name: "AfuChat",
    tagline: "Connect. Share. Belong.",
    category: "Social",
    description: "AfuChat brings direct and group messaging, social updates, stories, communities, and useful in app services together in one mobile experience.",
    features: ["Direct and group chats", "Stories, feed and short videos", "Voice calls", "AI chat and mini programs"],
    color: "#6C63FF",
    bgColor: "#F0EFFF",
    path: "/products/afuchat",
    icon: MessageCircle,
    illustration: "/assets/afuchat-app-icon.png",
    icon3d: "/assets/afuchat-app-icon.png",
    documentationLinks: [{
      title: 'AfuChat platform guide',
      description: 'A feature-by-feature guide to the AfuChat mobile platform.',
      href: '/developers/docs/products/afuchat',
    }],
  },
  {
    id: "engagera",
    name: "Engagera",
    tagline: "Intelligence, built in.",
    category: "AI",
    description: "AI chat with live web search, image generation, and code execution.",
    features: ["AI Chat", "Live Web Search", "Image Generation", "Code Execution"],
    color: "#FF3C00",
    bgColor: "#FFF0E9",
    path: "/products/engagera",
    icon: Sparkles,
    illustration: illSvcAfuai,
    icon3d: "/assets/engagera-favicon.png",
    documentationLinks: [{
      title: 'Engagera product guide',
      description: 'Engagera product capabilities and the published developer SDK.',
      href: '/developers/docs/products/engagera',
    }],
  },
  {
    id: "afucloud",
    name: "AfuCloud",
    tagline: "Your files, everywhere.",
    category: "Cloud",
    description: "Secure, reliable, and blazingly fast cloud storage for all your devices.",
    features: ["Auto Sync", "Zero Knowledge Encryption", "Smart Organization"],
    color: "#0EA5E9",
    bgColor: "#E0F2FE",
    path: "/products/afucloud",
    icon: Cloud,
    illustration: illSvcAfucloud,
    icon3d: icon3dAfucloud,
    documentationLinks: [
      {
        title: 'AfuCloud storage guide',
        description: 'Cloud storage features, scope, and current developer-reference status.',
        href: '/developers/docs/products/cloud',
      },
      {
        title: 'AfuCloud Hosting guide',
        description: 'Frontend hosting, deployments, proposed plans, and availability.',
        href: '/developers/docs/products/cloud-hosting',
      },
    ],
    pageDetails: {
      heading: 'Cloud storage for every device',
      introduction: 'AfuCloud is AfuChat’s cloud-storage product for keeping files available across devices. It is separate from AfuCloud Hosting, which is for building and publishing frontend websites.',
      features: [
        { title: 'Auto Sync', description: 'A named product feature for keeping files in sync. Supported devices and sync behavior are not yet detailed in the public documentation.' },
        { title: 'Zero Knowledge Encryption', description: 'A listed protection feature. Public documentation does not yet specify encryption algorithms, key ownership, recovery, or sharing behavior.' },
        { title: 'Smart Organization', description: 'A listed organization feature; the organization rules and metadata are not published.' },
      ],
    },
  },
  {
    id: "afumovies",
    name: "AfuMovies",
    tagline: "Watch anything, anywhere.",
    category: "Movies & discovery",
    description: "Stream the latest blockbusters and indie classics in pristine 4K HDR.",
    features: ["4K HDR Streaming", "Offline Viewing", "Personalized Recommendations"],
    color: "#EF4444",
    bgColor: "#FEE2E2",
    path: "/products/afumovies",
    icon: Play,
    illustration: illSvcAfumovies,
    icon3d: icon3dAfumovies,
    documentationLinks: [{
      title: 'AfuMovies product guide',
      description: 'AfuMovies capabilities and current developer-reference status.',
      href: '/developers/docs/products/movies',
    }],
    pageDetails: {
      heading: 'Discover and watch movies',
      introduction: 'AfuMovies is the AfuChat entertainment product for discovering and watching movies. Product materials list 4K HDR streaming, offline viewing, and personalized recommendations; catalog rights, device support, and viewing limits are not specified.',
      features: [
        { title: '4K HDR streaming', description: '4K HDR streaming is a listed feature; supported titles, devices, and formats have not been published.' },
        { title: 'Offline viewing', description: 'Offline viewing is listed, but download behavior and device limits are not detailed.' },
        { title: 'Personalized recommendations', description: 'Personalized recommendations are listed; recommendation controls and inputs are not documented.' },
      ],
    },
  },
  {
    id: "afumall",
    name: "AfuMall",
    tagline: "Shop smarter.",
    category: "Shopping",
    description: "A curated marketplace featuring premium brands and seamless checkout.",
    features: ["One Click Checkout", "Verified Sellers", "Global Shipping"],
    color: "#F97316",
    bgColor: "#FFEDD5",
    path: "/products/afumall",
    icon: ShoppingBag,
    illustration: illSvcAfumall,
    icon3d: icon3dAfumall,
    documentationLinks: [{
      title: 'AfuMall product guide',
      description: 'Marketplace capabilities and current developer-reference status.',
      href: '/developers/docs/products/mall',
    }],
    pageDetails: {
      heading: 'A marketplace for discovering products',
      introduction: 'AfuMall is the AfuChat marketplace for discovering products from sellers and completing checkout. Seller, catalog, order, and payment details remain subject to the features and regions made available in the product.',
      features: [
        { title: 'Product discovery', description: 'Explore a curated marketplace and discover products from sellers.' },
        { title: 'Verified sellers', description: 'Verified sellers are a listed product feature; verification criteria are not published.' },
        { title: 'Checkout and shipping', description: 'The product listing highlights one-click checkout and global shipping. Availability and shipping regions are not specified.' },
      ],
    },
  },
  {
    id: "afunews",
    name: "AfuNews",
    tagline: "Stay informed.",
    category: "News",
    description: "Personalized news feed aggregating top global publishers.",
    features: ["Real Time Alerts", "Unbiased Reporting", "Read Offline"],
    color: "#10B981",
    bgColor: "#D1FAE5",
    path: "/products/afunews",
    icon: Newspaper,
    illustration: illSvcAfunews,
    icon3d: icon3dAfunews,
    documentationLinks: [{
      title: 'AfuNews product guide',
      description: 'AfuNews features and current developer-reference status.',
      href: '/developers/docs/products/news',
    }],
    pageDetails: {
      heading: 'News from publishers around the world',
      introduction: 'AfuNews is a personalized news feed that aggregates content from global publishers. Its product listing highlights real-time alerts, unbiased reporting, and offline reading.',
      features: [
        { title: 'Real-time alerts', description: 'Real-time alerts are a listed feature; notification preferences and timing are not specified.' },
        { title: 'Unbiased reporting', description: 'The product listing highlights unbiased reporting; its editorial methodology is not published.' },
        { title: 'Read offline', description: 'Offline reading is listed as a feature; its availability and behavior are not detailed.' },
      ],
    },
  },
  {
    id: "afublog",
    name: "AfuBlog",
    tagline: "Write your story.",
    category: "Blogging & writing",
    description: "A distraction free publishing platform for creators and thinkers.",
    features: ["Beautiful Typography", "Audience Analytics", "Monetization Options"],
    color: "#8B5CF6",
    bgColor: "#EDE9FE",
    path: "/products/afublog",
    icon: PenLine,
    illustration: illSvcAfublog,
    icon3d: icon3dAfublog,
    documentationLinks: [{
      title: 'AfuBlog product guide',
      description: 'AfuBlog features and current developer-reference status.',
      href: '/developers/docs/products/blog',
    }],
    pageDetails: {
      heading: 'A place to write and publish',
      introduction: 'AfuBlog is a publishing platform for creators and thinkers. Its product listing highlights typography-focused publishing, audience analytics, and monetization options.',
      features: [
        { title: 'Beautiful typography', description: 'AfuBlog is positioned around clear, typography-focused reading and publishing.' },
        { title: 'Audience analytics', description: 'Audience analytics are listed as a feature; available metrics and reports are not specified.' },
        { title: 'Monetization options', description: 'Monetization options are listed; available methods and terms are not detailed.' },
      ],
    },
  }
];
