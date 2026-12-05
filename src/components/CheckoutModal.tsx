import { useState } from 'react';
import { X, CreditCard, Smartphone, Banknote, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { formatINR } from '@/data/catalog';

type PayMethod = 'upi' | 'card' | 'cod';

export function CheckoutModal() {
  const { checkoutOpen, closeCheckout, cart, cartTotal, clearCart } = useStore();
  const [method, setMethod] = useState<PayMethod>('upi');
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  if (!checkoutOpen) return null;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
    }, 1600);
  };

  const handleClose = () => {
    closeCheckout();
    if (done) {
      clearCart();
      setDone(false);
      setMethod('upi');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 animate-fade-in bg-forest-950/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-lg animate-scale-in overflow-hidden rounded-3xl bg-white shadow-2xl">
        {done ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-leaf-100">
              <CheckCircle2 className="h-8 w-8 text-leaf-600" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-extrabold text-forest-900">
              Order placed!
            </h3>
            <p className="mt-2 max-w-xs text-sm text-forest-600">
              This is a mock checkout. Your order for{' '}
              <span className="font-bold text-forest-900">{formatINR(cartTotal)}</span> via{' '}
              <span className="font-semibold">{method === 'cod' ? 'Cash on Delivery' : method.toUpperCase()}</span>{' '}
              has been recorded. A confirmation will be sent to farmjadu@gmail.com.
            </p>
            <button onClick={handleClose} className="btn-primary mt-6">
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-forest-100 px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-forest-900">Checkout</h3>
                <p className="text-xs text-forest-500">Secure mock payment · test mode</p>
              </div>
              <button
                onClick={handleClose}
                className="grid h-9 w-9 place-items-center rounded-full text-forest-600 hover:bg-forest-50"
                aria-label="Close checkout"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={placeOrder} className="max-h-[70vh] overflow-y-auto px-6 py-5">
              {/* order summary */}
              <div className="rounded-2xl bg-forest-50/60 p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">
                  Order summary
                </p>
                <ul className="space-y-1.5 text-sm">
                  {cart.map((c) => (
                    <li key={c.id} className="flex justify-between text-forest-700">
                      <span className="truncate pr-2">
                        {c.name} <span className="text-forest-400">× {c.qty}</span>
                      </span>
                      <span className="font-semibold">{formatINR(c.price * c.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-forest-200 pt-3">
                  <span className="font-bold text-forest-900">Total</span>
                  <span className="font-display text-lg font-extrabold text-forest-900">
                    {formatINR(cartTotal)}
                  </span>
                </div>
              </div>

              {/* payment method */}
              <p className="mt-5 mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">
                Payment method
              </p>
              <div className="grid grid-cols-3 gap-2">
                <MethodTile
                  active={method === 'upi'}
                  onClick={() => setMethod('upi')}
                  icon={<Smartphone className="h-5 w-5" />}
                  label="UPI"
                />
                <MethodTile
                  active={method === 'card'}
                  onClick={() => setMethod('card')}
                  icon={<CreditCard className="h-5 w-5" />}
                  label="Card"
                />
                <MethodTile
                  active={method === 'cod'}
                  onClick={() => setMethod('cod')}
                  icon={<Banknote className="h-5 w-5" />}
                  label="COD"
                />
              </div>

              {/* method-specific fields */}
              <div className="mt-4">
                {method === 'upi' && (
                  <div className="animate-fade-in space-y-3">
                    <input
                      required
                      placeholder="yourname@upi"
                      className="w-full rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-500"
                    />
                    <p className="text-xs text-forest-500">Test UPI ID — no real debit occurs.</p>
                  </div>
                )}
                {method === 'card' && (
                  <div className="animate-fade-in space-y-3">
                    <input
                      required
                      placeholder="Card number · 4111 1111 1111 1111"
                      className="w-full rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-500"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        required
                        placeholder="MM / YY"
                        className="rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-500"
                      />
                      <input
                        required
                        placeholder="CVV"
                        className="rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-500"
                      />
                    </div>
                    <p className="text-xs text-forest-500">Test card — no real charge occurs.</p>
                  </div>
                )}
                {method === 'cod' && (
                  <div className="animate-fade-in rounded-xl border border-dashed border-forest-300 bg-forest-50/60 p-4 text-sm text-forest-600">
                    <p className="font-semibold text-forest-800">Cash on Delivery</p>
                    <p className="mt-1 text-xs">
                      Pay in cash when your order is delivered. A small handling fee may apply.
                      Available within Kolkata & select pin codes.
                    </p>
                  </div>
                )}
              </div>

              <button type="submit" disabled={processing} className="btn-primary mt-5 w-full">
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Processing…
                  </>
                ) : (
                  <>Pay {formatINR(cartTotal)}</>
                )}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-forest-400">
                <ShieldCheck className="h-3.5 w-3.5" /> 256-bit encrypted · test checkout
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function MethodTile({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-all ${
        active
          ? 'border-leaf-500 bg-leaf-50 text-forest-900 ring-2 ring-leaf-500/30'
          : 'border-forest-200 bg-white text-forest-600 hover:border-forest-400'
      }`}
    >
      <span className={active ? 'text-leaf-600' : 'text-forest-500'}>{icon}</span>
      {label}
    </button>
  );
}
