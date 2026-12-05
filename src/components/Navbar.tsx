import { useState } from 'react';
import { Menu, ShoppingBag, X, LogOut, User, ShieldCheck } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import type { PageId } from '@/store/StoreContext';
import { Logo } from '@/components/Logo';

const NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Green Tech' },
  { id: 'courses', label: 'Tech Courses' },
  { id: 'healthcare', label: 'Health Tech' },
  { id: 'journals', label: 'Journals' },
  { id: 'about', label: 'About Us' },
  { id: 'enquiry', label: 'Enquiry' },
];

export function Navbar() {
  const { page, navigate, cartCount, openCart, authRole, authUser, logoutUser, openAuth } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (p: PageId) => {
    navigate(p);
    setMobileOpen(false);
  };

  const handleAuthClick = (mode: 'login' | 'signup') => {
    openAuth(mode);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logoutUser();
    setMobileOpen(false);
    navigate('dashboard');
  };

  const accountLabel =
    authRole === 'admin'
      ? 'Admin Panel'
      : `${authUser?.name?.trim() || 'User'} · Dashboard`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button onClick={() => go('home')} className="shrink-0" aria-label="FarmJADU home">
          <Logo />
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                page === item.id
                  ? 'text-green-700'
                  : 'text-slate-800 hover:text-green-700'
              }`}
            >
              {item.label}
              {page === item.id && (
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-green-600" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 transition-all hover:border-green-500 hover:bg-green-50"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-green-600 px-1 text-[11px] font-bold text-white ring-2 ring-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          {!authRole ? (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => handleAuthClick('login')}
                className="rounded-full border border-forest-300 bg-white px-4 py-2 text-sm font-semibold text-forest-800 transition-all hover:border-forest-500 hover:bg-forest-50"
              >
                Login
              </button>
              <button
                onClick={() => handleAuthClick('signup')}
                className="rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-700 hover:shadow-lg"
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => go('dashboard')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-sm transition-all ${
                  page === 'dashboard'
                    ? 'border-forest-800 bg-forest-800 text-white'
                    : 'border-leaf-300 bg-leaf-50 text-forest-900 hover:bg-leaf-100'
                }`}
                title="Go to your Dashboard"
              >
                {authRole === 'admin' ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-leaf-400" />
                ) : (
                  <User className="h-3.5 w-3.5 text-leaf-600" />
                )}
                {accountLabel}
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                title="Log out"
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="animate-fade-in border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`rounded-xl px-4 py-3 text-left text-sm font-medium ${
                  page === item.id
                    ? 'bg-green-50 text-green-700'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            {!authRole ? (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleAuthClick('login')}
                  className="rounded-xl border border-forest-300 bg-white px-4 py-3 text-center text-sm font-semibold text-forest-800"
                >
                  Login
                </button>
                <button
                  onClick={() => handleAuthClick('signup')}
                  className="rounded-xl bg-forest-800 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => go('dashboard')}
                  className="flex-1 rounded-xl border border-leaf-300 bg-leaf-50 px-4 py-3 text-center text-sm font-bold text-forest-900"
                >
                  {accountLabel}
                </button>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}