import { ShoppingBag, Eye, Star, AlertTriangle } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatINR } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

interface Props {
  product: Product;
  onDetails: (p: Product) => void;
  index?: number;
}

export function ProductCard({ product, onDetails, index = 0 }: Props) {
  const { addToCart } = useStore();
  const isLowStock = product.stock > 0 && product.stock < 10;
  const isOutOfStock = product.stock <= 0;

  return (
    <article
      className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl"
      style={{ animation: `fade-up 0.5s ease-out ${index * 0.06}s both` }}
    >
      <div className="relative h-48 overflow-hidden bg-forest-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/35 to-transparent" />
        {product.badge && (
          <span className="absolute left-3 top-3 chip bg-white/95 text-forest-800 shadow-sm">
            <Star className="h-3 w-3 text-accent-500" /> {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 chip bg-forest-950/70 text-leaf-200 backdrop-blur-sm">
          {product.category}
        </span>

        {isLowStock && (
          <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md">
            <AlertTriangle className="h-3 w-3" /> Low Stock: Only {product.stock} left!
          </span>
        )}
        {isOutOfStock && (
          <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md">
            Out of Stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-leaf-600">{product.tagline}</p>
          <span
            className={`text-[11px] font-semibold ${
              isOutOfStock
                ? 'text-red-600'
                : isLowStock
                ? 'text-amber-700'
                : 'text-forest-500'
            }`}
          >
            {isOutOfStock ? '0 in stock' : `${product.stock} units available`}
          </span>
        </div>

        <h3 className="mt-1 font-display text-base font-bold leading-snug text-forest-900">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-forest-600">{product.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-extrabold text-forest-900">
            {formatINR(product.price)}
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onDetails(product)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest-200 bg-white px-3 py-2 text-xs font-semibold text-forest-800 transition-colors hover:border-forest-400 hover:bg-forest-50"
          >
            <Eye className="h-3.5 w-3.5" /> View Specs
          </button>
          <button
            disabled={isOutOfStock}
            onClick={() =>
              addToCart({
                kind: 'product',
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                meta: product.tagline,
              })
            }
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest-800 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> {isOutOfStock ? 'Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </article>
  );
}