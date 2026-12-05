import { useState } from 'react';
import { Search, AlertTriangle, X, Sparkles } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import type { Product, ProductCategory } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { DetailsModal } from '@/components/DetailsModal';

const CATEGORIES: ('All' | ProductCategory)[] = ['All', 'Solar', 'Wired', 'Wireless'];

export function ShopPage() {
  const { liveProducts } = useStore();
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [dismissedAlert, setDismissedAlert] = useState(false);

  const lowStockItems = liveProducts.filter((p) => p.stock > 0 && p.stock < 10);

  const filtered = liveProducts.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-forest-900 to-forest-700 p-8 text-white sm:p-10">
        <span className="chip border border-leaf-400/30 bg-leaf-500/15 text-leaf-300">
          <Sparkles className="h-3 w-3" /> Smart Systems &amp; Electronics Store
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold">Smart Systems Catalog</h1>
        <p className="mt-3 max-w-2xl text-forest-100/85">
          Grid-independent solar irrigation kits, automated solenoid controllers, and wireless LoRa
          telemetry hubs designed for balconies, gardens, and farms.
        </p>
      </div>

      {/* Visitor Low Stock Notification Banner */}
      {lowStockItems.length > 0 && !dismissedAlert && (
        <div className="mt-6 flex items-start justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-500 text-white">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-amber-900">
                Low Stock Notification — Limited Units Remaining
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-amber-800">
                The following systems currently have fewer than 10 units left in stock:{' '}
                {lowStockItems.map((item, idx) => (
                  <span key={item.id} className="font-bold">
                    {item.name} ({item.stock} left)
                    {idx < lowStockItems.length - 1 ? ', ' : '.'}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDismissedAlert(true)}
            className="rounded-lg p-1 text-amber-700 hover:bg-amber-200/60"
            aria-label="Dismiss low stock notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                category === cat
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'border border-forest-200 bg-white text-forest-700 hover:border-forest-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex w-full items-center gap-2 rounded-full border border-forest-200 bg-white px-4 py-2 sm:w-72 focus-within:border-leaf-500">
          <Search className="h-4 w-4 text-forest-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search systems..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-forest-200 py-14 text-center">
          <p className="text-sm font-semibold text-forest-600">
            No systems matched your filter. Try resetting your search.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onDetails={setDetailProduct} />
          ))}
        </div>
      )}

      <DetailsModal product={detailProduct} onClose={() => setDetailProduct(null)} />
    </div>
  );
}