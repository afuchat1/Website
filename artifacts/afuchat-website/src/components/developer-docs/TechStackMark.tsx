import {
  siAndroid,
  siDart,
  siDotnet,
  siFlutter,
  siGo,
  siIos,
  siJavascript,
  siKotlin,
  siOpenjdk,
  siPhp,
  siPython,
  siReact,
  siRuby,
  siRust,
  siSwift,
  siTypescript,
  siNodedotjs,
  type SimpleIcon,
} from 'simple-icons';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { DocsNavItem } from './DocsExperience';
import styles from './TechStackMark.module.css';

const sdkLogos: Record<string, SimpleIcon> = {
  javascript: siJavascript,
  typescript: siTypescript,
  'node-js': siNodedotjs,
  react: siReact,
  'react-native': siReact,
  python: siPython,
  php: siPhp,
  flutter: siFlutter,
  dart: siDart,
  android: siAndroid,
  kotlin: siKotlin,
  java: siOpenjdk,
  ios: siIos,
  swift: siSwift,
  go: siGo,
  ruby: siRuby,
  'dotnet-csharp': siDotnet,
  rust: siRust,
};

export function TechStackMark({ slug, size = 32 }: { slug: string; size?: number }) {
  const icon = sdkLogos[slug];
  if (!icon) return null;
  const displayColor = icon.hex === '000000' ? '#e8edf6' : `#${icon.hex}`;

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
