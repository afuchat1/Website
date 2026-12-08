import { AFUCHAT_ORIGIN_LOGO } from '@/data/products';

type AfuChatBrandSymbolProps = {
  className: string;
  label: string;
  color?: string;
};

export default function AfuChatBrandSymbol({ className, label, color }: AfuChatBrandSymbolProps) {
  return (
    <span className={className} role="img" aria-label={label} style={color ? { color } : undefined}>
      <span
        aria-hidden="true"
        className="block h-full w-full bg-current"
        style={{
          maskImage: `url("${AFUCHAT_ORIGIN_LOGO}")`,
          maskPosition: 'center',
          maskRepeat: 'no-repeat',
          maskSize: 'contain',
          WebkitMaskImage: `url("${AFUCHAT_ORIGIN_LOGO}")`,
          WebkitMaskPosition: 'center',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
        }}
      />
    </span>
  );
}
