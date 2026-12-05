import { useEffect, useState } from 'react';
import { X, Check, ShoppingBag, Leaf, AlertTriangle, Users } from 'lucide-react';
import type { Product, Course, CourseMode } from '@/data/catalog';
import { formatINR } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

interface Props {
  product?: Product | null;
  course?: Course | null;
  onClose: () => void;
}

export function DetailsModal({ product, course, onClose }: Props) {
  const { addToCart } = useStore();
  const [selectedMode, setSelectedMode] = useState<CourseMode>('Hybrid');

  useEffect(() => {
    if (course) {
      const modes = course.availableModes?.length ? course.availableModes : [course.mode];
      setSelectedMode(modes.length > 1 ? 'Hybrid' : course.mode);
    }
  }, [course]);

  if (!product && !course) return null;

  const isProduct = !!product;
  const item = product ?? course!;
  const price = product?.price ?? course!.fee;

  const modes = course?.availableModes?.length ? course.availableModes : course ? [course.mode] : [];
  const isMultiMode = modes.length > 1;

  const chosenModeLabel =
    selectedMode === 'Hybrid'
      ? 'Hybrid (Online + Offline)'
      : selectedMode === 'Offline'
      ? 'Offline (In-Person)'
      : 'Online (Live + Recorded)';

  const isUnavailable = product ? product.stock <= 0 : course!.seats <= 0;

  const handleAdd = () => {
    if (product) {
      addToCart({
        kind: 'product',
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        meta: product.tagline,
      });
    } else if (course) {
      addToCart({
        kind: 'course',
        id: course.id,
        name: course.title,
        price: course.fee,
        image: course.image,
        meta: chosenModeLabel,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 animate-fade-in bg-forest-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl animate-scale-in overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* banner */}
        <div className="relative h-56 overflow-hidden bg-forest-900">
          <img
            src={item.image}
            alt={product ? product.name : course!.title}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/30" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
          {product?.badge && (
            <span className="absolute left-4 top-4 chip bg-white/95 text-forest-800 shadow-sm">
              <Leaf className="h-3 w-3 text-leaf-600" /> {product.badge}
            </span>
          )}
        </div>

        <div className="max-h-[58vh] overflow-y-auto px-6 py-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow">
                {isProduct ? product!.tagline : course!.modeDetail}
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-forest-900">
                {product ? product.name : course!.title}
              </h3>
            </div>
            <span className="font-display text-2xl font-extrabold text-leaf-600">
              {formatINR(price)}
            </span>
          </div>

          {/* Product low stock notification */}
          {product && product.stock > 0 && product.stock < 10 && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
              Low Stock Notification: Only {product.stock} units remaining in inventory.
            </div>
          )}
          {product && product.stock <= 0 && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
              Currently Out of Stock.
            </div>
          )}

          <p className="mt-3 text-sm leading-relaxed text-forest-600">
            {product?.description ?? course!.description}
          </p>

          {/* Meta & Seat Availability for course */}
          {course && (
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-forest-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-forest-500">Duration</p>
                  <p className="mt-0.5 font-bold text-forest-900">{course.duration}</p>
                </div>
                <div className="rounded-xl bg-forest-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-forest-500">Available Seats</p>
                  <p className="mt-0.5 flex items-center gap-1 font-bold text-leaf-700">
                    <Users className="h-4 w-4" /> {course.seats} seats
                  </p>
                </div>
                <div className="rounded-xl bg-forest-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-forest-500">Delivery</p>
                  <p className="mt-0.5 font-bold text-forest-900">
                    {isMultiMode ? '3 Modes' : course.mode}
                  </p>
                </div>
              </div>

              {isMultiMode && (
                <div className="rounded-2xl border border-forest-100 bg-forest-50/70 p-3.5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-600">
                    Choose Your Preferred Learning Mode:
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {modes.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSelectedMode(m)}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                          selectedMode === m
                            ? 'border-forest-800 bg-forest-800 text-white shadow-sm'
                            : 'border-forest-200 bg-white text-forest-800 hover:bg-forest-100'
                        }`}
                      >
                        {m === 'Hybrid' ? 'Hybrid (Online + Offline)' : m}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* specs / topics */}
          <div className="mt-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">
              {isProduct ? 'Specifications' : 'Topics covered'}
            </p>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(product ? product.specs : course!.topics.map((t, i) => ({ label: `Topic ${i + 1}`, value: t }))).map(
                (s, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-forest-100 bg-white px-3 py-2 text-sm"
                  >
                    <span className="text-forest-500">{s.label}</span>
                    <span className="font-semibold text-forest-900">{s.value}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* features for product */}
          {product && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">Key features</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-forest-700">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-leaf-100 text-leaf-600">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex gap-3 border-t border-forest-100 px-6 py-4">
          <button onClick={onClose} className="btn-ghost flex-1">
            Close
          </button>
          <button
            disabled={isUnavailable}
            onClick={handleAdd}
            className="btn-accent flex-1 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ShoppingBag className="h-4 w-4" />
            {isProduct ? (isUnavailable ? 'Out of Stock' : 'Add to Bag') : isUnavailable ? 'Batch Full' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
}