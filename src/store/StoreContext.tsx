import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { products, courses, initialEnrollments } from '@/data/catalog';
import type {
  Product,
  Course,
  CourseMode,
  CartItem,
  CustomerReport,
  ReportCategory,
  CustomerEnquiry,
  EnquiryStatus,
  CourseEnrollment,
} from '@/data/catalog';

export type PageId =
  | 'home'
  | 'shop'
  | 'courses'
  | 'healthcare'
  | 'journals'
  | 'about'
  | 'enquiry'
  | 'dashboard';

export type AuthRole = 'customer' | 'admin';
export type AuthMode = 'login' | 'signup';

export interface AuthUser {
  name: string;
  email: string;
  provider?: 'email' | 'google' | 'demo';
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  avatar?: string;
}

interface StoreState {
  page: PageId;
  navigate: (page: PageId) => void;

  authIntent: AuthMode;
  openAuth: (mode: AuthMode) => void;

  authRole: AuthRole | null;
  authUser: AuthUser | null;
  loginUser: (role: AuthRole, user?: AuthUser) => void;
  updateUserProfile: (updates: Partial<AuthUser>) => void;
  logoutUser: () => void;

  liveProducts: Product[];
  updateProductPrice: (id: string, price: number) => void;
  updateProductStock: (id: string, stock: number) => void;

  liveCourses: Course[];
  updateCourseFee: (id: string, fee: number) => void;
  updateCourseSeats: (id: string, seats: number) => void;

  enrollments: CourseEnrollment[];
  updateEnrollmentCompletion: (id: string, completion: number) => void;
  incrementOfflineAttendance: (id: string, delta: number) => void;
  toggleEnrollmentCertificate: (id: string) => void;
  resolveEnrollmentQuery: (id: string) => void;
  submitCourseQuery: (payload: {
    studentName: string;
    studentEmail: string;
    courseId: string;
    courseTitle: string;
    selectedMode: CourseMode;
    query: string;
  }) => void;

  cart: CartItem[];
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;

  checkoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;

  reports: CustomerReport[];
  addReport: (r: { customerName: string; category: ReportCategory; product: string; details: string }) => void;
  updateReportStatus: (id: string, status: CustomerReport['status']) => void;

  enquiries: CustomerEnquiry[];
  addEnquiry: (e: {
    name: string;
    email: string;
    phone?: string;
    topic?: string;
    message: string;
    source: 'Enquiry Page' | 'Footer Form';
  }) => void;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;

  toast: string | null;
}

const StoreContext = createContext<StoreState | null>(null);

const CART_KEY = 'farmjadu_cart_v1';
const AUTH_KEY = 'farmjadu_auth_v1';
const REPORTS_KEY = 'farmjadu_reports_v1';
const ENQUIRIES_KEY = 'farmjadu_enquiries_v1';
const PRODUCTS_META_KEY = 'farmjadu_products_meta_v2';
const COURSES_META_KEY = 'farmjadu_courses_meta_v2';
const ENROLLMENTS_KEY = 'farmjadu_enrollments_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadLiveProducts(): Product[] {
  const saved = loadFromStorage<Record<string, { price?: number; stock?: number }>>(
    PRODUCTS_META_KEY,
    {}
  );
  return products.map((p) => ({
    ...p,
    price: typeof saved[p.id]?.price === 'number' ? saved[p.id].price! : p.price,
    stock: typeof saved[p.id]?.stock === 'number' ? saved[p.id].stock! : p.stock,
  }));
}

function loadLiveCourses(): Course[] {
  const saved = loadFromStorage<Record<string, { fee?: number; seats?: number }>>(
    COURSES_META_KEY,
    {}
  );
  return courses.map((c) => ({
    ...c,
    fee: typeof saved[c.id]?.fee === 'number' ? saved[c.id].fee! : c.fee,
    seats: typeof saved[c.id]?.seats === 'number' ? saved[c.id].seats! : c.seats,
  }));
}

function loadAuth(): { role: AuthRole | null; user: AuthUser | null } {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY);
    if (!raw) return { role: null, user: null };
    const parsed = JSON.parse(raw);
    if (parsed?.role === 'customer' || parsed?.role === 'admin') {
      return { role: parsed.role, user: parsed.user ?? null };
    }
    return { role: null, user: null };
  } catch {
    return { role: null, user: null };
  }
}

const VALID_PAGES: PageId[] = [
  'home',
  'shop',
  'courses',
  'healthcare',
  'journals',
  'about',
  'enquiry',
  'dashboard',
];

function pageFromHash(): PageId {
  const h = window.location.hash.replace('#/', '').replace('#', '');
  if (VALID_PAGES.includes(h as PageId)) return h as PageId;
  return 'home';
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? pageFromHash() : 'home'
  );
  const [authIntent, setAuthIntent] = useState<AuthMode>('login');
  const [authState, setAuthState] = useState<{ role: AuthRole | null; user: AuthUser | null }>(() =>
    typeof window !== 'undefined' ? loadAuth() : { role: null, user: null }
  );
  const [liveProducts, setLiveProducts] = useState<Product[]>(() => loadLiveProducts());
  const [liveCourses, setLiveCourses] = useState<Course[]>(() => loadLiveCourses());
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>(() =>
    loadFromStorage<CourseEnrollment[]>(ENROLLMENTS_KEY, initialEnrollments)
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage<CartItem[]>(CART_KEY, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [reports, setReports] = useState<CustomerReport[]>(() =>
    loadFromStorage<CustomerReport[]>(REPORTS_KEY, [])
  );
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() =>
    loadFromStorage<CustomerEnquiry[]>(ENQUIRIES_KEY, [])
  );
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const meta: Record<string, { price: number; stock: number }> = {};
      liveProducts.forEach((p) => {
        meta[p.id] = { price: p.price, stock: p.stock };
      });
      localStorage.setItem(PRODUCTS_META_KEY, JSON.stringify(meta));
    } catch {
      /* ignore */
    }
  }, [liveProducts]);

  useEffect(() => {
    try {
      const meta: Record<string, { fee: number; seats: number }> = {};
      liveCourses.forEach((c) => {
        meta[c.id] = { fee: c.fee, seats: c.seats };
      });
      localStorage.setItem(COURSES_META_KEY, JSON.stringify(meta));
    } catch {
      /* ignore */
    }
  }, [liveCourses]);

  useEffect(() => {
    try {
      localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(enrollments));
    } catch {
      /* ignore */
    }
  }, [enrollments]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    } catch {
      /* ignore */
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(enquiries));
    } catch {
      /* ignore */
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      if (authState.role) {
        sessionStorage.setItem(AUTH_KEY, JSON.stringify(authState));
      } else {
        sessionStorage.removeItem(AUTH_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [authState]);

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    if (window.location.hash !== `#/${next}`) {
      window.location.hash = `/${next}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuth = useCallback(
    (mode: AuthMode) => {
      setAuthIntent(mode);
      navigate('dashboard');
    },
    [navigate]
  );

  const fireToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const updateProductPrice = useCallback((id: string, price: number) => {
    const validPrice = Math.max(0, Number.isFinite(price) ? price : 0);
    setLiveProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price: validPrice } : p))
    );
    setCart((prev) =>
      prev.map((item) =>
        item.kind === 'product' && item.id === id ? { ...item, price: validPrice } : item
      )
    );
  }, []);

  const updateProductStock = useCallback((id: string, stock: number) => {
    const validStock = Math.max(0, Math.floor(Number.isFinite(stock) ? stock : 0));
    setLiveProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: validStock } : p))
    );
  }, []);

  const updateCourseFee = useCallback((id: string, fee: number) => {
    const validFee = Math.max(0, Number.isFinite(fee) ? fee : 0);
    setLiveCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, fee: validFee } : c))
    );
    setCart((prev) =>
      prev.map((item) =>
        item.kind === 'course' && item.id === id ? { ...item, price: validFee } : item
      )
    );
  }, []);

  const updateCourseSeats = useCallback((id: string, seats: number) => {
    const validSeats = Math.max(0, Math.floor(Number.isFinite(seats) ? seats : 0));
    setLiveCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, seats: validSeats } : c))
    );
  }, []);

  const updateEnrollmentCompletion = useCallback((id: string, completion: number) => {
    const clamped = Math.max(0, Math.min(100, completion));
    setEnrollments((prev) =>
      prev.map((enr) => (enr.id === id ? { ...enr, completion: clamped } : enr))
    );
  }, []);

  const incrementOfflineAttendance = useCallback((id: string, delta: number) => {
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.id !== id || typeof enr.attendanceTotal !== 'number') return enr;
        const current = enr.attendancePresent ?? 0;
        const nextPresent = Math.max(0, Math.min(enr.attendanceTotal, current + delta));
        return { ...enr, attendancePresent: nextPresent };
      })
    );
  }, []);

  const toggleEnrollmentCertificate = useCallback(
    (id: string) => {
      setEnrollments((prev) =>
        prev.map((enr) => {
          if (enr.id !== id) return enr;
          const nextIssued = !enr.certificateIssued;
          return {
            ...enr,
            certificateIssued: nextIssued,
            completion: nextIssued ? 100 : enr.completion,
            certificateId: nextIssued
              ? enr.certificateId || `FJ-CERT-2026-${Math.floor(100 + Math.random() * 900)}`
              : undefined,
          };
        })
      );
      fireToast('Certificate status updated');
    },
    [fireToast]
  );

  const resolveEnrollmentQuery = useCallback(
    (id: string) => {
      setEnrollments((prev) =>
        prev.map((enr) => (enr.id === id ? { ...enr, queryResolved: true } : enr))
      );
      fireToast('Student query marked as resolved');
    },
    [fireToast]
  );

  const submitCourseQuery = useCallback(
    (payload: {
      studentName: string;
      studentEmail: string;
      courseId: string;
      courseTitle: string;
      selectedMode: CourseMode;
      query: string;
    }) => {
      setEnrollments((prev) => {
        const idx = prev.findIndex(
          (e) =>
            e.studentEmail.toLowerCase() === payload.studentEmail.toLowerCase() &&
            e.courseId === payload.courseId
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            query: payload.query.trim(),
            queryResolved: false,
          };
          return updated;
        }
        const newRecord: CourseEnrollment = {
          id: 'enr-' + Date.now(),
          studentName: payload.studentName,
          studentEmail: payload.studentEmail,
          courseId: payload.courseId,
          courseTitle: payload.courseTitle,
          selectedMode: payload.selectedMode,
          completion: 35,
          attendancePresent: payload.selectedMode !== 'Online' ? 3 : undefined,
          attendanceTotal: payload.selectedMode !== 'Online' ? 8 : undefined,
          certificateIssued: false,
          query: payload.query.trim(),
          queryResolved: false,
        };
        return [newRecord, ...prev];
      });
      fireToast('Course query sent to FarmJADU mentors!');
    },
    [fireToast]
  );

  const loginUser = useCallback(
    (role: AuthRole, user?: AuthUser) => {
      const resolvedUser: AuthUser = {
        name: user?.name || (role === 'admin' ? 'FarmJADU Admin' : 'Demo Customer'),
        email: user?.email || (role === 'admin' ? 'admin@farmjadu.com' : 'customer@farmjadu.com'),
        provider: user?.provider ?? 'demo',
        phone: user?.phone ?? '+91 98304 51290',
        address: user?.address ?? '188, Raja S.C. Mallick Road, Jadavpur',
        city: user?.city ?? 'Kolkata',
        state: user?.state ?? 'West Bengal',
        pincode: user?.pincode ?? '700032',
        avatar: user?.avatar ?? '',
      };
      setAuthState({ role, user: resolvedUser });
      fireToast(
        role === 'admin' ? 'Logged in as Admin' : `Welcome, ${resolvedUser.name}`
      );
    },
    [fireToast]
  );

  const updateUserProfile = useCallback(
    (updates: Partial<AuthUser>) => {
      setAuthState((prev) => {
        if (!prev.role || !prev.user) return prev;
        return {
          ...prev,
          user: { ...prev.user, ...updates },
        };
      });
      fireToast('Personal profile updated');
    },
    [fireToast]
  );

  const logoutUser = useCallback(() => {
    setAuthState({ role: null, user: null });
    setAuthIntent('login');
    fireToast('Logged out successfully');
  }, [fireToast]);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'qty'>, qty = 1) => {
      if (item.kind === 'product') {
        const prod = liveProducts.find((p) => p.id === item.id);
        if (prod && prod.stock <= 0) {
          fireToast(`${item.name} is currently out of stock`);
          return;
        }
        setCart((prev) => {
          const idx = prev.findIndex((c) => c.id === item.id);
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty, price: item.price };
            return copy;
          }
          return [...prev, { ...item, qty }];
        });
        if (prod && prod.stock < 10) {
          fireToast(`Low stock alert: Only ${prod.stock} left! Added to bag`);
        } else {
          fireToast(`${item.name} added to bag`);
        }
        return;
      }

      const crs = liveCourses.find((c) => c.id === item.id);
      if (crs && crs.seats <= 0) {
        fireToast(`No seats remaining for ${item.name}`);
        return;
      }
      setCart((prev) => {
        const idx = prev.findIndex((c) => c.id === item.id);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = { ...copy[idx], qty: 1, price: item.price, meta: item.meta };
          return copy;
        }
        return [...prev, { ...item, qty: 1 }];
      });
      fireToast(`${item.name} (${item.meta || 'Enrolled'}) added to bag`);
    },
    [fireToast, liveProducts, liveCourses]
  );

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: Math.max(0, qty) } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  const addReport = useCallback(
    (r: { customerName: string; category: ReportCategory; product: string; details: string }) => {
      const report: CustomerReport = {
        id: 'r-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        customerName: r.customerName,
        category: r.category,
        product: r.product,
        details: r.details,
        status: 'Open',
        timestamp: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setReports((prev) => [report, ...prev]);
      fireToast('Report submitted successfully');
    },
    [fireToast]
  );

  const updateReportStatus = useCallback(
    (id: string, status: CustomerReport['status']) => {
      setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      fireToast(`Issue marked as ${status}`);
    },
    [fireToast]
  );

  const addEnquiry = useCallback(
    (e: {
      name: string;
      email: string;
      phone?: string;
      topic?: string;
      message: string;
      source: 'Enquiry Page' | 'Footer Form';
    }) => {
      const entry: CustomerEnquiry = {
        id: 'eq-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        name: e.name.trim(),
        email: e.email.trim(),
        phone: e.phone?.trim() || undefined,
        topic: e.topic?.trim() || 'General Enquiry',
        message: e.message.trim(),
        source: e.source,
        status: 'New',
        timestamp: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setEnquiries((prev) => [entry, ...prev]);
      fireToast('Enquiry sent! Our team will respond shortly.');
    },
    [fireToast]
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryStatus) => {
      setEnquiries((prev) => prev.map((eq) => (eq.id === id ? { ...eq, status } : eq)));
      fireToast(`Enquiry marked as ${status}`);
    },
    [fireToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((s, c) => s + c.qty, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((s, c) => s + c.qty * c.price, 0),
    [cart]
  );

  const value: StoreState = {
    page,
    navigate,
    authIntent,
    openAuth,
    authRole: authState.role,
    authUser: authState.user,
    loginUser,
    updateUserProfile,
    logoutUser,
    liveProducts,
    updateProductPrice,
    updateProductStock,
    liveCourses,
    updateCourseFee,
    updateCourseSeats,
    enrollments,
    updateEnrollmentCompletion,
    incrementOfflineAttendance,
    toggleEnrollmentCertificate,
    resolveEnrollmentQuery,
    submitCourseQuery,
    cart,
    cartOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    cartCount,
    cartTotal,
    checkoutOpen,
    openCheckout,
    closeCheckout,
    reports,
    addReport,
    updateReportStatus,
    enquiries,
    addEnquiry,
    updateEnquiryStatus,
    toast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

export function findItem(id: string): { name: string; price: number } | undefined {
  const p = products.find((x) => x.id === id);
  if (p) return { name: p.name, price: p.price };
  const c = courses.find((x) => x.id === id);
  if (c) return { name: c.title, price: c.fee };
  return undefined;
}