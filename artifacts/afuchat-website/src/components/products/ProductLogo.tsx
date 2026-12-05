type ProductLogoData = {
  id: string;
  name: string;
  icon3d: string;
};

type ProductLogoProps = {
  product: ProductLogoData;
  className: string;
  alt?: string;
};

export default function ProductLogo({ product, className, alt = '' }: ProductLogoProps) {
  const isEngagera = product.id === 'engagera';

  return (
    <span
      className={`inline-grid shrink-0 place-items-center ${isEngagera ? 'rounded-lg bg-white p-1' : ''} ${className}`}
    >
      <img
        src={product.icon3d}
        alt={alt || `${product.name} logo`}
        className="h-full w-full object-contain"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
