import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, Leaf } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { formatINR } from '@/data/catalog';

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    closeCart,
    setQty,
    removeFromCart,
    cartTotal,
    cartCount,
    openCheckout,
    navigate,
  } = useStore();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 animate-fade-in bg-forest-950/50 backdrop-blur-sm"
        onClick={closeCart}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-white shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-forest-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-forest-800" />
            <h3 className="font-display text-lg font-bold text-forest-900">Your Bag</h3>
            <span className="chip bg-forest-50 text-forest-700">{cartCount}</span>
          </div>
          <button
            onClick={closeCart}
            className="grid h-9 w-9 place-items-center rounded-full text-forest-600 hover:bg-forest-50"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-forest-50">
                <ShoppingBag className="h-7 w-7 text-forest-400" />
              </div>
              <p className="mt-4 font-semibold text-forest-800">Your bag is empty</p>
              <p className="mt-1 text-sm text-forest-500">
                Add irrigation systems or courses to get started.
              </p>
              <button
                onClick={() => {
                  closeCart();
                  navigate('shop');
                }}
                className="btn-primary mt-5"
              >
                Browse Smart Systems
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-forest-100 bg-forest-50/40 p-3"
                >
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-forest-700 to-forest-900 text-leaf-400">
                    <Leaf className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-forest-900">{item.name}</p>
                        <p className="mt-0.5 text-xs text-forest-500">
                          {item.kind === 'course' ? 'Course' : 'Hardware'} · {item.meta}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-forest-400 hover:bg-red-50 hover:text-red-500"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-forest-200 bg-white p-0.5">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-forest-700 hover:bg-forest-50"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-forest-900">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => setQty(item.id, item.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded-full text-forest-700 hover:bg-forest-50"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-forest-900">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* footer */}
        {cart.length > 0 && (
          <div className="border-t border-forest-100 px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-forest-600">Subtotal</span>
              <span className="font-display text-xl font-extrabold text-forest-900">
                {formatINR(cartTotal)}
              </span>
            </div>
            <p className="mb-3 text-xs text-forest-500">
              Mixed items supported — hardware & courses checkout together.
            </p>
            <button onClick={openCheckout} className="btn-primary w-full">
              Checkout <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={closeCart}
              className="mt-2 w-full text-center text-sm font-semibold text-forest-600 hover:text-forest-900"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
