import {
  siAndroid,
  siCss,
  siDart,
  siDotnet,
  siFlutter,
  siGo,
  siHtml5,
  siIos,
  siJavascript,
  siKotlin,
  siNextdotjs,
  siPhp,
  siPython,
  siReact,
  siRuby,
  siRust,
  siSwift,
  siTypescript,
  siNodedotjs,
  siVite,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { DocsNavItem } from './DocsExperience';
import styles from './TechStackMark.module.css';

const sdkLogos: Record<string, SimpleIcon> = {
  html5: siHtml5,
  css3: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  'node-js': siNodedotjs,
  react: siReact,
  'react-native': siReact,
  vue: siVuedotjs,
  vite: siVite,
  'next-js': siNextdotjs,
  python: siPython,
  php: siPhp,
  flutter: siFlutter,
  dart: siDart,
  android: siAndroid,
  kotlin: siKotlin,
  ios: siIos,
  swift: siSwift,
  go: siGo,
  ruby: siRuby,
  'dotnet-csharp': siDotnet,
  rust: siRust,
};

const sdkLogoAssets: Record<string, string> = {
  java: '/assets/career-skill-icons/java.svg',
};

export function TechStackMark({ slug, size = 32 }: { slug: string; size?: number }) {
  const logoAsset = sdkLogoAssets[slug];
  if (logoAsset) {
    return (
      <img
        aria-hidden="true"
        src={logoAsset}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={styles.brandMark}
      />
    );
  }

  const icon = sdkLogos[slug];
  if (!icon) return null;
  const displayColor = icon.hex === '000000' ? 'var(--docs-text)' : `#${icon.hex}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={styles.brandMark}
      style={{ color: displayColor }}
    >
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

const hostingProjectTypeLogos: Record<string, string[]> = {
  'HTML, CSS and JavaScript websites.': ['html5', 'css3', 'javascript'],
  'React applications.': ['react'],
  'Vue applications.': ['vue'],
  'Vite projects.': ['vite'],
  'Static Next.js exports.': ['next-js'],
};

export function HostingTechnologyList({ items }: { items: string[] }) {
  return (
    <ul className={styles.hostingTechnologyList} aria-label="Supported frontend project types">
      {items.map((item) => (
        <li className={styles.hostingTechnologyItem} key={item}>
          {hostingProjectTypeLogos[item] && (
            <span className={styles.hostingTechnologyIcons} aria-hidden="true">
              {hostingProjectTypeLogos[item].map((slug) => (
                <TechStackMark key={slug} slug={slug} size={24} />
              ))}
            </span>
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SDKLogoDirectory({ items }: { items: DocsNavItem[] }) {
  return (
    <div className={styles.sdkDirectory} aria-label="SDK language and platform references">
      {items.map((item) => {
        const slug = item.href.split('/').at(-1) ?? '';
        const label = item.title.replace(/ SDK$/, '');

        return (
          <Link className={styles.sdkLink} href={item.href} key={item.href}>
            <TechStackMark slug={slug} size={28} />
            <span className={styles.sdkLinkText}>
              <strong>{label}</strong>
              <span>SDK reference</span>
            </span>
            <ArrowRight className={styles.sdkArrow} size={16} aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}
