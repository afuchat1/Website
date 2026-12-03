import Link from 'next/link';

interface BrandLogoProps {
  className?: string;
  markClassName?: string;
  nameClassName?: string;
}

export default function BrandLogo({
  className = '',
  markClassName = 'h-8 w-8',
  nameClassName = 'text-lg',
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="ATL Uganda home"
      className={`flex items-center gap-2 flex-shrink-0 ${className}`}
    >
      <img
        src="/assets/atl-uganda-logo.svg"
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        className={`${markClassName} object-contain`}
        style={{ filter: 'brightness(0) invert(1)' }}
      />
      <span className={`font-bold text-white ${nameClassName}`}>ATL Uganda</span>
    </Link>
  );
}
