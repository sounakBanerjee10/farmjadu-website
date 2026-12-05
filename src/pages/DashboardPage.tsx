import { useEffect, useState } from 'react';
import {
  User, Mail, Lock, ShoppingBag, BookOpen, TrendingUp, LogIn, ArrowRight,
  Droplets, Gauge, AlertTriangle, Users, Settings, Activity, Boxes,
  ShieldCheck, Zap, X, CheckCircle2, Inbox, PackageX, Wrench, Send, Clock,
  RotateCcw, UserPlus, KeyRound, RefreshCw, MessageSquare, ExternalLink, Award,
  GraduationCap, Video, Bell, MapPin, Phone, Camera, Save, Cpu,
} from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import type { AuthRole } from '@/store/StoreContext';
import { formatINR } from '@/data/catalog';
import type { ReportCategory, ReportStatus, CourseMode } from '@/data/catalog';

interface CustomerRow {
  name: string;
  kit: string;
  moisture: number;
  saved: string;
  status: 'OK' | 'Fault';
}

const mockCustomers: CustomerRow[] = [
  { name: 'Dr. Kalyan Sen', kit: 'Balcony Solar Kit', moisture: 58, saved: '420 L', status: 'OK' },
  { name: 'Eden Gardens Pilot', kit: 'AgriPro Solar Field Station', moisture: 71, saved: '1,240 L', status: 'OK' },
  { name: 'Rooftop Farm, Salt Lake', kit: 'Nursery Wireless Hub', moisture: 22, saved: '310 L', status: 'Fault' },
  { name: 'Ananya Roy', kit: 'Home Garden Wired Unit', moisture: 64, saved: '180 L', status: 'OK' },
  { name: 'Botanical Lab', kit: 'Balcony Basic Wired Kit', moisture: 49, saved: '95 L', status: 'OK' },
];

const weekTrend = [42, 48, 45, 55, 52, 60, 58];

const REPORT_CATEGORIES: ReportCategory[] = [
  'Delivery Delay',
  'Product Not Received',
  'Installation Not Done',
  'Internal Hardware / Sensor Fault',
];

const COURSE_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    badge: 'Lab Notice',
    tone: 'amber',
    title: 'Industrial PLC Programming (Offline Batch) — Weekend Lab Slot',
    date: 'Updated 2 days ago',
    body: 'In-person relay & ladder logic workbench sessions run every Saturday & Sunday (10:30 AM – 1:30 PM) at our Jadavpur, Kolkata lab. Carry your lab notebook.',
  },
  {
    id: 'ann-2',
    badge: 'Online & Hybrid',
    tone: 'tech',
    title: 'MATLAB Simulation & Circuit Prototyping — Live Link & Kit Checklist',
    date: 'Updated 4 days ago',
    body: 'Live online classes open 10 minutes before schedule via the direct class link below. Hybrid learners can collect breadboard & multimeter kits during lab hours.',
  },
  {
    id: 'ann-3',
    badge: 'Certification',
    tone: 'leaf',
    title: 'Final Capstone Evaluation & Certificate Issuance',
    date: 'This Month',
    body: 'Complete 100% of your course modules (and minimum 75% physical lab attendance for Offline/Hybrid tracks) to unlock your verified FarmJADU certificate.',
  },
];

type SignupStep = 'details' | 'otp' | 'password';
type CustomerSubPage = 'systems' | 'courses' | 'profile';

export function DashboardPage() {
  const {
    cart,
    cartTotal,
    cartCount,
    navigate,
    openCart,
    reports,
    addReport,
    updateReportStatus,
    enquiries,
    updateEnquiryStatus,
    authIntent,
    authRole,
    authUser,
    loginUser,
  } = useStore();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>(authIntent);
  const [role, setRole] = useState<AuthRole>('customer');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [signupStep, setSignupStep] = useState<SignupStep>('details');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const clearFields = () => {
    setFullName('');
    setEmail('');
    setPassword('');
    setSignupStep('details');
    setGeneratedOtp('');
    setOtpInput('');
    setOtpError('');
    setConfirmPassword('');
    setPasswordError('');
  };

  useEffect(() => {
    setAuthMode(authIntent);
    clearFields();
  }, [authIntent]);

  const generateNewOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpInput('');
    setOtpError('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    const derivedName =
      role === 'admin'
        ? 'FarmJADU Admin'
        : email.split('@')[0].replace(/[._]/g, ' ');
    loginUser(role, { name: derivedName, email, provider: 'email' });
    clearFields();
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    generateNewOtp();
    setSignupStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setOtpError('Invalid OTP. Please enter the 6-digit code shown above.');
      return;
    }
    setOtpError('');
    setPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setSignupStep('password');
  };

  const handleCompleteSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match. Please re-enter carefully.');
      return;
    }
    setPasswordError('');
    loginUser('customer', {
      name: fullName.trim(),
      email: email.trim(),
      provider: 'email',
    });
    clearFields();
  };

  const handleGoogleSignup = () => {
    loginUser('customer', {
      name: 'Google Grower',
      email: 'grower.google@gmail.com',
      provider: 'google',
    });
    clearFields();
  };

  const handleDemoSignup = () => {
    loginUser('customer', {
      name: 'New Demo Grower',
      email: 'new.grower@farmjadu.com',
      provider: 'demo',
    });
    clearFields();
  };

  const demoLogin = (r: AuthRole) => {
    setRole(r);
    loginUser(r);
    clearFields();
  };

  if (!authRole) {
    return (
      <div className="mx-auto flex min-h-[82vh] max-w-md animate-fade-in flex-col justify-center px-4 pb-12 pt-24 sm:px-6">
        <div className="card p-8">
          <div className="flex items-center justify-between">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-forest-800 text-leaf-400">
              {authMode === 'login' ? <LogIn className="h-6 w-6" /> : <UserPlus className="h-6 w-6" />}
            </div>

            <div className="flex rounded-xl bg-forest-50 p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  clearFields();
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  authMode === 'login'
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'text-forest-600 hover:text-forest-900'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  clearFields();
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  authMode === 'signup'
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'text-forest-600 hover:text-forest-900'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {authMode === 'login' ? (
            <>
              <h1 className="mt-4 font-display text-2xl font-extrabold text-forest-900">Welcome back</h1>
              <p className="mt-1 text-sm text-forest-600">
                Log in to your FarmJADU account — customer or admin.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-forest-50 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setRole('customer');
                    clearFields();
                  }}
                  className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                    role === 'customer' ? 'bg-white text-forest-900 shadow-sm' : 'text-forest-500'
                  }`}
                >
                  Customer Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole('admin');
                    clearFields();
                  }}
                  className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                    role === 'admin' ? 'bg-white text-forest-900 shadow-sm' : 'text-forest-500'
                  }`}
                >
                  Admin Login
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} autoComplete="off" className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">Email</label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                    <Mail className="h-4 w-4 text-forest-400" />
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'admin' ? 'admin@farmjadu.com' : 'you@example.com'}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">Password</label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                    <Lock className="h-4 w-4 text-forest-400" />
                    <input
                      type="password"
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Login <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => demoLogin('customer')}
                  className="rounded-xl border border-leaf-200 bg-leaf-50 px-3 py-2.5 text-xs font-bold text-leaf-700 transition-all hover:bg-leaf-100"
                >
                  <Zap className="mr-1 inline h-3.5 w-3.5" /> Demo Customer Login
                </button>
                <button
                  type="button"
                  onClick={() => demoLogin('admin')}
                  className="rounded-xl border border-tech-200 bg-tech-50 px-3 py-2.5 text-xs font-bold text-tech-700 transition-all hover:bg-tech-100"
                >
                  <ShieldCheck className="mr-1 inline h-3.5 w-3.5" /> Demo Admin Login
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="mt-4 font-display text-2xl font-extrabold text-forest-900">Create an account</h1>
              <p className="mt-1 text-sm text-forest-600">
                Join FarmJADU to monitor your irrigation kits and track course enrollments.
              </p>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleGoogleSignup}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:bg-slate-50"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Sign up with Google
                </button>

                <button
                  type="button"
                  onClick={handleDemoSignup}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-leaf-200 bg-leaf-50 px-4 py-2.5 text-xs font-bold text-leaf-700 transition-all hover:bg-leaf-100"
                >
                  <Zap className="h-3.5 w-3.5" /> Instant Demo Sign Up (1-Click)
                </button>
              </div>

              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-forest-100" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-forest-400">
                  or sign up with email OTP
                </span>
                <div className="h-px flex-1 bg-forest-100" />
              </div>

              <div className="mb-4 flex items-center justify-between rounded-xl bg-forest-50 px-3 py-2 text-[11px] font-bold">
                <span className={signupStep === 'details' ? 'text-forest-900' : 'text-leaf-600'}>
                  1. Email
                </span>
                <span className="text-forest-300">→</span>
                <span
                  className={
                    signupStep === 'otp'
                      ? 'text-forest-900'
                      : signupStep === 'password'
                      ? 'text-leaf-600'
                      : 'text-forest-400'
                  }
                >
                  2. Verify OTP
                </span>
                <span className="text-forest-300">→</span>
                <span className={signupStep === 'password' ? 'text-forest-900' : 'text-forest-400'}>
                  3. Password
                </span>
              </div>

              {signupStep === 'details' && (
                <form onSubmit={handleSendOtp} autoComplete="off" className="space-y-3.5">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Full Name
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <User className="h-4 w-4 text-forest-400" />
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Sounak Banerjee"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Email Address
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <Mail className="h-4 w-4 text-forest-400" />
                      <input
                        type="email"
                        required
                        autoComplete="off"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Verification OTP <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}

              {signupStep === 'otp' && (
                <form onSubmit={handleVerifyOtp} autoComplete="off" className="animate-fade-in space-y-3.5">
                  <div className="flex items-center justify-between rounded-xl border border-forest-100 bg-forest-50/70 px-3 py-2 text-xs">
                    <span className="truncate font-semibold text-forest-800">
                      OTP sent to <span className="text-leaf-700">{email}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSignupStep('details');
                        setOtpError('');
                      }}
                      className="ml-2 shrink-0 font-bold text-tech-600 hover:underline"
                    >
                      Change
                    </button>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
                    Preview Test OTP: <span className="font-mono text-sm font-extrabold tracking-widest">{generatedOtp}</span>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Enter 6-Digit OTP
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <KeyRound className="h-4 w-4 text-forest-400" />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        autoComplete="one-time-code"
                        value={otpInput}
                        onChange={(e) => {
                          setOtpInput(e.target.value.replace(/\D/g, ''));
                          setOtpError('');
                        }}
                        placeholder="• • • • • •"
                        className="w-full bg-transparent text-center font-mono text-base font-bold tracking-[0.35em] outline-none"
                      />
                    </div>
                    {otpError && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{otpError}</p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Verify OTP <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={generateNewOtp}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-forest-600 hover:text-leaf-700"
                    >
                      <RefreshCw className="h-3 w-3" /> Resend OTP
                    </button>
                  </div>
                </form>
              )}

              {signupStep === 'password' && (
                <form onSubmit={handleCompleteSignup} autoComplete="off" className="animate-fade-in space-y-3.5">
                  <div className="flex items-center gap-2 rounded-xl border border-leaf-200 bg-leaf-50 px-3 py-2 text-xs font-semibold text-leaf-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-600" />
                    <span className="truncate">{email} verified! Set your password below.</span>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Create Password
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <Lock className="h-4 w-4 text-forest-400" />
                      <input
                        type="password"
                        required
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setPasswordError('');
                        }}
                        placeholder="Min. 6 characters"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Re-enter Password
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <Lock className="h-4 w-4 text-forest-400" />
                      <input
                        type="password"
                        required
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          setPasswordError('');
                        }}
                        placeholder="Re-enter your password"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                    {passwordError && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{passwordError}</p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Create Account &amp; Login <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </>
          )}

          <p className="mt-4 text-center text-xs text-forest-400">
            Preview authentication — Firebase Auth connects in Phase 3.
          </p>
        </div>
      </div>
    );
  }

  return authRole === 'admin' ? (
    <AdminPanel
      reports={reports}
      updateReportStatus={updateReportStatus}
      enquiries={enquiries}
      updateEnquiryStatus={updateEnquiryStatus}
    />
  ) : (
    <CustomerDashboard
      userName={authUser?.name ?? 'Customer'}
      userEmail={authUser?.email ?? ''}
      cart={cart}
      cartTotal={cartTotal}
      cartCount={cartCount}
      navigate={navigate}
      openCart={openCart}
      reports={reports}
      addReport={addReport}
    />
  );
}

/* ---------------- Customer Portal (3 Sub-Pages) ---------------- */

interface CustomerProps {
  userName: string;
  userEmail: string;
  cart: ReturnType<typeof useStore>['cart'];
  cartTotal: number;
  cartCount: number;
  navigate: ReturnType<typeof useStore>['navigate'];
  openCart: () => void;
  reports: ReturnType<typeof useStore>['reports'];
  addReport: ReturnType<typeof useStore>['addReport'];
}

function CustomerDashboard({
  userName,
  userEmail,
  cart,
  cartTotal,
  cartCount,
  navigate,
  openCart,
  reports,
  addReport,
}: CustomerProps) {
  const {
    authUser,
    updateUserProfile,
    liveProducts,
    liveCourses,
    enrollments,
    submitCourseQuery,
  } = useStore();

  const [subPage, setSubPage] = useState<CustomerSubPage>('systems');
  const [fault, setFault] = useState(false);
  const [joinedLinkMsg, setJoinedLinkMsg] = useState<string | null>(null);
  const moisture = 58;

  // Report issue form state (Sub-page 1: Smart Systems)
  const productOptions = [
    ...liveProducts.map((p) => p.name),
    ...liveCourses.map((c) => c.title),
  ];
  const [repCategory, setRepCategory] = useState<ReportCategory>('Delivery Delay');
  const [repProduct, setRepProduct] = useState(productOptions[0] ?? '');
  const [repDetails, setRepDetails] = useState('');

  // Course mentor query form state (Sub-page 2: My Courses)
  const [queryCourseId, setQueryCourseId] = useState(liveCourses[0]?.id ?? 'c-basic-electronics');
  const [queryMode, setQueryMode] = useState<CourseMode>('Hybrid');
  const [courseQuestion, setCourseQuestion] = useState('');

  // Personal Profile form state (Sub-page 3: Personal Info)
  const [profileName, setProfileName] = useState(authUser?.name ?? userName);
  const [profilePhone, setProfilePhone] = useState(authUser?.phone ?? '+91 98304 51290');
  const [profileAddress, setProfileAddress] = useState(
    authUser?.address ?? '188, Raja S.C. Mallick Road, Jadavpur'
  );
  const [profileCity, setProfileCity] = useState(authUser?.city ?? 'Kolkata');
  const [profileState, setProfileState] = useState(authUser?.state ?? 'West Bengal');
  const [profilePincode, setProfilePincode] = useState(authUser?.pincode ?? '700032');
  const [profileAvatar, setProfileAvatar] = useState(authUser?.avatar ?? '');

  useEffect(() => {
    if (authUser) {
      setProfileName(authUser.name);
      setProfilePhone(authUser.phone ?? '+91 98304 51290');
      setProfileAddress(authUser.address ?? '188, Raja S.C. Mallick Road, Jadavpur');
      setProfileCity(authUser.city ?? 'Kolkata');
      setProfileState(authUser.state ?? 'West Bengal');
      setProfilePincode(authUser.pincode ?? '700032');
      setProfileAvatar(authUser.avatar ?? '');
    }
  }, [authUser]);

  const hardwareItems = cart.filter((c) => c.kind === 'product');
  const courseItems = cart.filter((c) => c.kind === 'course');

  // Combine user's matching enrollments + enrolled courses in cart + starter sample courses
  const userEnrollments = enrollments.filter(
    (e) => e.studentEmail.toLowerCase() === userEmail.toLowerCase()
  );
  const displayedEnrollments =
    userEnrollments.length > 0 ? userEnrollments : enrollments.slice(0, 3);

  const submitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repDetails.trim()) return;
    addReport({
      customerName: userName,
      category: repCategory,
      product: repProduct,
      details: repDetails,
    });
    setRepDetails('');
  };

  const handleSendCourseQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseQuestion.trim()) return;
    const targetCourse = liveCourses.find((c) => c.id === queryCourseId) ?? liveCourses[0];
    submitCourseQuery({
      studentName: userName,
      studentEmail: userEmail || 'customer@farmjadu.com',
      courseId: targetCourse.id,
      courseTitle: targetCourse.title,
      selectedMode: queryMode,
      query: courseQuestion,
    });
    setCourseQuestion('');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfileAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: profileName.trim() || userName,
      phone: profilePhone.trim(),
      address: profileAddress.trim(),
      city: profileCity.trim(),
      state: profileState.trim(),
      pincode: profilePincode.trim(),
      avatar: profileAvatar,
    });
  };

  const initials = (authUser?.name || userName || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Top User Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {profileAvatar ? (
            <img
              src={profileAvatar}
              alt={userName}
              className="h-14 w-14 rounded-full object-cover shadow-md ring-2 ring-leaf-500/40"
            />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-forest-700 to-forest-900 font-display text-lg font-extrabold text-leaf-300 shadow-md">
              {initials}
            </div>
          )}
          <div>
            <h1 className="font-display text-2xl font-extrabold text-forest-900">
              Welcome, <span className="text-leaf-600">{userName}</span>
            </h1>
            <p className="text-sm text-forest-500">
              {userEmail ? `${userEmail} · ` : ''}FarmJADU Member Portal
            </p>
          </div>
        </div>

        {/* 3 Customer Portal Sub-Page Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-forest-100 bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setSubPage('systems')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              subPage === 'systems'
                ? 'bg-forest-800 text-white shadow-sm'
                : 'text-forest-600 hover:bg-forest-50 hover:text-forest-900'
            }`}
          >
            <Cpu className="h-4 w-4" /> 1. Smart Systems
          </button>

          <button
            type="button"
            onClick={() => setSubPage('courses')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              subPage === 'courses'
                ? 'bg-tech-600 text-white shadow-sm'
                : 'text-forest-600 hover:bg-forest-50 hover:text-forest-900'
            }`}
          >
            <GraduationCap className="h-4 w-4" /> 2. My Courses
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                subPage === 'courses'
                  ? 'bg-white/20 text-white'
                  : 'bg-tech-100 text-tech-700'
              }`}
            >
              {COURSE_ANNOUNCEMENTS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubPage('profile')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              subPage === 'profile'
                ? 'bg-leaf-600 text-white shadow-sm'
                : 'text-forest-600 hover:bg-forest-50 hover:text-forest-900'
            }`}
          >
            <User className="h-4 w-4" /> 3. Personal Info
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SUB-PAGE 1: TRACK SMART SYSTEMS                                       */}
      {/* ===================================================================== */}
      {subPage === 'systems' && (
        <div className="animate-fade-in">
          {/* Active Devices Strip */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="card flex items-center justify-between border-leaf-200 bg-gradient-to-r from-leaf-50/70 to-white p-4">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-forest-800 text-leaf-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-leaf-700">
                    Active Device · Zone 01
                  </span>
                  <p className="font-display text-base font-bold text-forest-900">
                    FarmJADU Balcony Solar Kit
                  </p>
                  <p className="text-xs text-forest-500">Solar Battery: 94% · Telemetry Online</p>
                </div>
              </div>
              <span className="chip bg-leaf-100 text-leaf-800">Online</span>
            </div>

            <div className="card flex items-center justify-between p-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-forest-500">
                  Expand Your Setup
                </span>
                <p className="font-display text-base font-bold text-forest-900">
                  Need additional sensor nodes or kits?
                </p>
                <p className="text-xs text-forest-500">
                  Explore wired, solar, and LoRa wireless smart systems.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="btn-primary px-4 py-2 text-xs"
              >
                Add System <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* IoT telemetry cards */}
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="card p-6 lg:col-span-1">
              <div className="flex items-center gap-2 text-forest-600">
                <Gauge className="h-5 w-5 text-leaf-600" />
                <h2 className="font-display text-lg font-bold text-forest-900">Live Soil Moisture</h2>
              </div>
              <div className="mt-4 flex flex-col items-center">
                <div className="relative grid h-36 w-36 place-items-center">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="#dcede0" strokeWidth="12" />
                    <circle
                      cx="60" cy="60" r="52" fill="none" stroke="#22C55E" strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 52}
                      strokeDashoffset={2 * Math.PI * 52 * (1 - moisture / 100)}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="font-display text-3xl font-extrabold text-forest-900">{moisture}%</p>
                    <p className="text-xs font-semibold text-leaf-600">Optimal</p>
                  </div>
                </div>
              </div>
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">7-day trend</p>
                <div className="flex h-20 items-end justify-between gap-1.5">
                  {weekTrend.map((v, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t bg-gradient-to-t from-leaf-500 to-leaf-300 transition-all"
                        style={{ height: `${(v / 80) * 100}%` }}
                      />
                      <span className="text-[9px] text-forest-400">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card p-6 lg:col-span-2">
              <div className="flex items-center gap-2 text-forest-600">
                <Droplets className="h-5 w-5 text-tech-500" />
                <h2 className="font-display text-lg font-bold text-forest-900">Water Saved &amp; Consumed</h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-gradient-to-br from-leaf-50 to-leaf-100/50 p-5">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-500 text-white">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold text-forest-900">420 L</p>
                  <p className="text-sm text-forest-600">Water saved this month</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-tech-50 to-tech-100/50 p-5">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-tech-500 text-white">
                    <Droplets className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold text-forest-900">18.5 L</p>
                  <p className="text-sm text-forest-600">Water used today</p>
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-forest-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-forest-700">Monthly savings vs. manual watering</span>
                  <span className="font-bold text-leaf-600">~63% reduction</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-forest-200">
                  <div className="h-full w-[63%] rounded-full bg-gradient-to-r from-leaf-500 to-tech-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Fault detection */}
          <div className="mt-6 card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-forest-600">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                <h2 className="font-display text-lg font-bold text-forest-900">System Fault Detection</h2>
              </div>
              <button
                onClick={() => setFault(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-amber-600"
              >
                <Zap className="h-3.5 w-3.5" /> Simulate Fault Alert
              </button>
            </div>
            {!fault ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-leaf-50 p-4">
                <CheckCircle2 className="h-5 w-5 text-leaf-600" />
                <p className="text-sm font-semibold text-forest-800">All systems nominal — no active faults detected.</p>
              </div>
            ) : (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-red-50 p-4 ring-1 ring-red-200">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-bold text-red-700">Internal Fault Alert: Low Soil Moisture</p>
                  <p className="text-xs text-red-600">Pump flow check required — moisture below threshold for 2+ hours.</p>
                </div>
                <button onClick={() => setFault(false)} className="ml-auto rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700">
                  Acknowledge
                </button>
              </div>
            )}
          </div>

          {/* Report a Delivery / System Issue + My Reports */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <div className="flex items-center gap-2 text-forest-600">
                <Inbox className="h-5 w-5 text-forest-700" />
                <h2 className="font-display text-lg font-bold text-forest-900">Report a Delivery or System Issue</h2>
              </div>
              <form onSubmit={submitReport} className="mt-4 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">Issue category</label>
                  <select
                    value={repCategory}
                    onChange={(e) => setRepCategory(e.target.value as ReportCategory)}
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-semibold text-forest-900 outline-none focus:border-leaf-500"
                  >
                    {REPORT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">Product / System</label>
                  <select
                    value={repProduct}
                    onChange={(e) => setRepProduct(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-semibold text-forest-900 outline-none focus:border-leaf-500"
                  >
                    {productOptions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">Details</label>
                  <textarea
                    required
                    value={repDetails}
                    onChange={(e) => setRepDetails(e.target.value)}
                    rows={3}
                    placeholder="Describe the issue you are experiencing…"
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf-500"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Send className="h-4 w-4" /> Submit Report
                </button>
              </form>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-2 text-forest-600">
                <Clock className="h-5 w-5 text-forest-700" />
                <h2 className="font-display text-lg font-bold text-forest-900">My Submitted Reports</h2>
              </div>
              {reports.length === 0 ? (
                <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest-200 py-10 text-center">
                  <Inbox className="h-8 w-8 text-forest-300" />
                  <p className="mt-2 text-sm text-forest-600">No reports submitted yet.</p>
                </div>
              ) : (
                <ul className="mt-4 space-y-3">
                  {reports.map((r) => (
                    <li key={r.id} className="rounded-xl border border-forest-100 bg-forest-50/40 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-forest-900">{r.category}</p>
                          <p className="text-xs text-forest-500">{r.product}</p>
                        </div>
                        <StatusBadge status={r.status} />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-forest-600">{r.details}</p>
                      <p className="mt-1.5 text-[10px] text-forest-400">{r.timestamp}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Bag / orders summary */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="card p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-forest-900">Current Bag &amp; Orders</h2>
                <button onClick={openCart} className="text-sm font-semibold text-leaf-600 hover:text-leaf-700">
                  Open bag
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-forest-50 p-3 text-center">
                  <p className="font-display text-xl font-extrabold text-forest-900">{hardwareItems.length}</p>
                  <p className="text-xs text-forest-500">Systems in bag</p>
                </div>
                <div className="rounded-xl bg-tech-50 p-3 text-center">
                  <p className="font-display text-xl font-extrabold text-forest-900">{courseItems.length}</p>
                  <p className="text-xs text-forest-500">Courses in bag</p>
                </div>
                <div className="rounded-xl bg-leaf-50 p-3 text-center">
                  <p className="font-display text-xl font-extrabold text-forest-900">{formatINR(cartTotal)}</p>
                  <p className="text-xs text-forest-500">Bag total · {cartCount} items</p>
                </div>
              </div>
              {cart.length === 0 ? (
                <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest-200 py-8 text-center">
                  <ShoppingBag className="h-8 w-8 text-forest-300" />
                  <p className="mt-2 text-sm text-forest-600">Your bag is empty.</p>
                  <button onClick={() => navigate('shop')} className="btn-primary mt-3">Browse systems</button>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-forest-100">
                  {cart.map((c) => (
                    <li key={c.id} className="flex items-center justify-between py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-forest-900">{c.name}</p>
                        <p className="text-xs text-forest-500">
                          {c.kind === 'course' ? `Course (${c.meta ?? 'Standard'})` : 'Hardware'} · Qty {c.qty}
                        </p>
                      </div>
                      <span className="font-semibold text-forest-900">{formatINR(c.price * c.qty)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="card p-6">
              <h2 className="font-display text-lg font-bold text-forest-900">Need Hardware Support?</h2>
              <p className="mt-1 text-sm text-forest-600">
                Contact our Kolkata engineering team for calibration or sensor help.
              </p>
              <a
                href="mailto:farmjadu@gmail.com"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-leaf-600 hover:text-leaf-700"
              >
                <Mail className="h-4 w-4" /> farmjadu@gmail.com
              </a>
              <button
                type="button"
                onClick={() => navigate('enquiry')}
                className="btn-ghost mt-4 w-full text-xs"
              >
                Open Enquiry Page <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {fault && <FaultModal onClose={() => setFault(false)} />}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-PAGE 2: MY COURSES, LIVE CLASS LINKS, ANNOUNCEMENTS & MENTOR CHAT */}
      {/* ===================================================================== */}
      {subPage === 'courses' && (
        <div className="mt-7 animate-fade-in space-y-8">
          {/* Live Online Class Link Launch Banner */}
          {joinedLinkMsg && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-tech-300 bg-tech-50 px-5 py-3.5 text-sm text-tech-950 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Video className="h-5 w-5 text-tech-600" />
                <span className="font-semibold">{joinedLinkMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setJoinedLinkMsg(null)}
                className="rounded-lg p-1 text-tech-700 hover:bg-tech-200/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Enrolled Courses & Direct Online Class Links */}
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow text-tech-600">Learning Dashboard</p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-forest-900">
                  My Courses, Progress &amp; Direct Online Class Links
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="btn-primary px-4 py-2 text-xs"
              >
                Enroll in Another Course <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {displayedEnrollments.map((enr) => {
                const courseInfo = liveCourses.find((c) => c.id === enr.courseId);
                const hasOnlineClass =
                  enr.selectedMode === 'Online' || enr.selectedMode === 'Hybrid';
                const hasOfflineLab =
                  enr.selectedMode === 'Offline' || enr.selectedMode === 'Hybrid';

                return (
                  <div
                    key={enr.id}
                    className="flex flex-col justify-between rounded-2xl border border-forest-100 bg-forest-50/40 p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`chip ${
                            enr.selectedMode === 'Offline'
                              ? 'bg-amber-100 text-amber-800'
                              : enr.selectedMode === 'Hybrid'
                              ? 'bg-leaf-100 text-leaf-800'
                              : 'bg-tech-100 text-tech-800'
                          }`}
                        >
                          {enr.selectedMode} Mode
                        </span>

                        {enr.certificateIssued ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-leaf-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                            <Award className="h-3 w-3" /> Certified
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold text-forest-500">In Progress</span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-base font-bold leading-snug text-forest-900">
                        {enr.courseTitle}
                      </h3>
                      <p className="mt-1 text-xs text-forest-500">
                        Duration: {courseInfo?.duration ?? '6 weeks'} ·{' '}
                        {courseInfo?.topics.length ?? 5} Modules
                      </p>

                      {/* Progress bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-forest-700">Course Completion</span>
                          <span className="font-extrabold text-forest-900">{enr.completion}%</span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-forest-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-leaf-500 to-tech-500 transition-all"
                            style={{ width: `${enr.completion}%` }}
                          />
                        </div>
                      </div>

                      {/* Offline / Hybrid attendance summary */}
                      {hasOfflineLab && typeof enr.attendanceTotal === 'number' && (
                        <div className="mt-3 rounded-xl border border-forest-100 bg-white px-3 py-2 text-xs">
                          <span className="font-semibold text-forest-600">Lab Attendance: </span>
                          <span className="font-bold text-forest-900">
                            {enr.attendancePresent ?? 0} / {enr.attendanceTotal} sessions
                          </span>
                        </div>
                      )}

                      {enr.certificateIssued && enr.certificateId && (
                        <div className="mt-3 rounded-xl border border-leaf-200 bg-leaf-50 px-3 py-2 text-xs text-leaf-900">
                          Certificate ID: <span className="font-mono font-bold">{enr.certificateId}</span>
                        </div>
                      )}
                    </div>

                    {/* Direct Links Section */}
                    <div className="mt-5 space-y-2 border-t border-forest-100 pt-4">
                      {hasOnlineClass && (
                        <button
                          type="button"
                          onClick={() =>
                            setJoinedLinkMsg(
                              `Live Classroom Ready for "${enr.courseTitle}" — Meeting Room ID: FJ-${enr.courseId.toUpperCase()}-2026 (Live class portal links activate during scheduled hours).`
                            )
                          }
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-tech-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-tech-700"
                        >
                          <Video className="h-3.5 w-3.5" /> Join Live Online Class{' '}
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      )}

                      {hasOfflineLab && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-[11px] font-semibold text-amber-900">
                          Offline Lab: FarmJADU Lab, Jadavpur, Kolkata · Sat &amp; Sun 10:30 AM
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Announcements + Connect to Teaching Team */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Course Announcements */}
            <div className="card p-6 lg:col-span-7">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-amber-500" />
                <h2 className="font-display text-lg font-bold text-forest-900">
                  Course Announcements &amp; Important Notifications
                </h2>
              </div>

              <div className="mt-4 space-y-3.5">
                {COURSE_ANNOUNCEMENTS.map((ann) => (
                  <div
                    key={ann.id}
                    className="rounded-2xl border border-forest-100 bg-forest-50/40 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`chip ${
                          ann.tone === 'amber'
                            ? 'bg-amber-100 text-amber-800'
                            : ann.tone === 'tech'
                            ? 'bg-tech-100 text-tech-800'
                            : 'bg-leaf-100 text-leaf-800'
                        }`}
                      >
                        {ann.badge}
                      </span>
                      <span className="text-[11px] font-medium text-forest-400">{ann.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-forest-900">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-forest-600">{ann.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connect with FarmJADU Course & Engineering Team */}
            <div className="card p-6 lg:col-span-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-tech-600" />
                <h2 className="font-display text-lg font-bold text-forest-900">
                  Connect With the Teaching Team
                </h2>
              </div>
              <p className="mt-1 text-xs text-forest-600">
                Have a technical doubt, lab slot request, or syllabus question? Message our
                instructors directly—your query goes straight to the Admin Course Desk.
              </p>

              <form onSubmit={handleSendCourseQuery} className="mt-4 space-y-3.5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Select Course
                  </label>
                  <select
                    value={queryCourseId}
                    onChange={(e) => setQueryCourseId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-semibold text-forest-900 outline-none focus:border-leaf-500"
                  >
                    {liveCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Your Batch Mode
                  </label>
                  <div className="mt-1 grid grid-cols-3 gap-1.5">
                    {(['Online', 'Hybrid', 'Offline'] as CourseMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setQueryMode(m)}
                        className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                          queryMode === m
                            ? 'border-forest-800 bg-forest-800 text-white'
                            : 'border-forest-200 bg-white text-forest-700 hover:bg-forest-50'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Your Question or Request
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={courseQuestion}
                    onChange={(e) => setCourseQuestion(e.target.value)}
                    placeholder="Ask about PLC ladder logic, MATLAB scripts, or offline lab timing..."
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf-500"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  <Send className="h-4 w-4" /> Send Message to Team
                </button>
              </form>

              <div className="mt-4 border-t border-forest-100 pt-3 text-xs text-forest-500">
                Or email mentors directly at{' '}
                <a
                  href="mailto:farmjadu@gmail.com"
                  className="font-bold text-leaf-700 hover:underline"
                >
                  farmjadu@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-PAGE 3: PERSONAL INFORMATION ONLY                                 */}
      {/* ===================================================================== */}
      {subPage === 'profile' && (
        <div className="mx-auto mt-8 max-w-3xl animate-fade-in">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  {profileAvatar ? (
                    <img
                      src={profileAvatar}
                      alt={profileName}
                      className="h-20 w-20 rounded-full object-cover shadow-md ring-4 ring-leaf-500/20"
                    />
                  ) : (
                    <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-forest-700 to-forest-900 font-display text-2xl font-extrabold text-leaf-300 shadow-md">
                      {initials}
                    </div>
                  )}
                  <label
                    htmlFor="avatar-upload"
                    className="absolute -bottom-1 -right-1 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-leaf-600 text-white shadow-md hover:bg-leaf-700"
                    title="Upload profile picture"
                  >
                    <Camera className="h-4 w-4" />
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <p className="eyebrow">Account Profile</p>
                  <h2 className="font-display text-xl font-extrabold text-forest-900">
                    {profileName || userName}
                  </h2>
                  <p className="text-xs text-forest-500">{userEmail}</p>
                  {profileAvatar && (
                    <button
                      type="button"
                      onClick={() => setProfileAvatar('')}
                      className="mt-1 text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      Remove custom photo
                    </button>
                  )}
                </div>
              </div>

              <span className="chip bg-leaf-100 text-leaf-800">Verified Member</span>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Full Name
                  </label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                    <User className="h-4 w-4 text-forest-400" />
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-transparent text-sm font-medium outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Email Address (Read-Only)
                  </label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-100 bg-forest-50/70 px-3 py-2.5 text-forest-500">
                    <Mail className="h-4 w-4 text-forest-400" />
                    <input
                      type="email"
                      readOnly
                      value={userEmail}
                      className="w-full cursor-not-allowed bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Phone / WhatsApp Number
                  </label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                    <Phone className="h-4 w-4 text-forest-400" />
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-transparent text-sm font-medium outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    PIN Code
                  </label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                    <MapPin className="h-4 w-4 text-forest-400" />
                    <input
                      type="text"
                      value={profilePincode}
                      onChange={(e) => setProfilePincode(e.target.value)}
                      placeholder="700032"
                      className="w-full bg-transparent text-sm font-medium outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                  Street / Residential Address
                </label>
                <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                  <MapPin className="h-4 w-4 shrink-0 text-forest-400" />
                  <input
                    type="text"
                    value={profileAddress}
                    onChange={(e) => setProfileAddress(e.target.value)}
                    placeholder="House / Flat, Street, Locality"
                    className="w-full bg-transparent text-sm font-medium outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    City
                  </label>
                  <input
                    type="text"
                    value={profileCity}
                    onChange={(e) => setProfileCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-leaf-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    State
                  </label>
                  <input
                    type="text"
                    value={profileState}
                    onChange={(e) => setProfileState(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-leaf-500"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button type="submit" className="btn-primary">
                  <Save className="h-4 w-4" /> Save Personal Information
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function FaultModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 animate-fade-in bg-forest-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md animate-scale-in overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-red-600 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6" />
            <h3 className="font-display text-lg font-bold">Internal Fault Alert</h3>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/20" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">
          <p className="font-bold text-red-700">Low Soil Moisture / Pump Flow Check Required</p>
          <p className="mt-2 text-sm text-forest-600">
            Your system has reported soil moisture below the safe threshold for over 2 hours.
            A pump flow check is required. Please inspect the drip line and pump intake for blockages.
          </p>
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600">
            Sensor node: Balcony Solar Kit · Zone 1 · Reading: 18% (threshold: 30%)
          </div>
          <button onClick={onClose} className="btn-primary mt-5 w-full">Acknowledge &amp; Resolve</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Admin Control Panel ---------------- */

interface AdminProps {
  reports: ReturnType<typeof useStore>['reports'];
  updateReportStatus: ReturnType<typeof useStore>['updateReportStatus'];
  enquiries: ReturnType<typeof useStore>['enquiries'];
  updateEnquiryStatus: ReturnType<typeof useStore>['updateEnquiryStatus'];
}

function AdminPanel({
  reports,
  updateReportStatus,
  enquiries,
  updateEnquiryStatus,
}: AdminProps) {
  const {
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
  } = useStore();

  const [ticketTab, setTicketTab] = useState<'active' | 'resolved'>('active');
  const [reportFilter, setReportFilter] = useState<'All' | 'Delivery & Installation' | 'Internal Faults'>('All');
  const [enquiryTab, setEnquiryTab] = useState<'new' | 'replied'>('new');
  const [courseFilter, setCourseFilter] = useState<'ALL' | 'QUERIES' | 'CERTIFIED'>('ALL');

  const faults = mockCustomers.filter((c) => c.status === 'Fault').length;
  const totalSaved = mockCustomers.reduce((s, c) => s + parseInt(c.saved.replace(/[^0-9]/g, '')), 0);

  const activeCount = reports.filter((r) => r.status !== 'Resolved').length;
  const resolvedCount = reports.filter((r) => r.status === 'Resolved').length;

  const newEnquiriesCount = enquiries.filter((eq) => eq.status === 'New').length;
  const repliedEnquiriesCount = enquiries.filter((eq) => eq.status === 'Replied').length;
  const visibleEnquiries = enquiries.filter((eq) =>
    enquiryTab === 'new' ? eq.status === 'New' : eq.status === 'Replied'
  );

  const totalCandidates = enrollments.length;
  const certificatesIssuedCount = enrollments.filter((e) => e.certificateIssued).length;
  const openCourseQueriesCount = enrollments.filter((e) => e.query && !e.queryResolved).length;
  const avgCompletion = totalCandidates
    ? Math.round(enrollments.reduce((sum, e) => sum + e.completion, 0) / totalCandidates)
    : 0;

  const filteredEnrollments = enrollments.filter((enr) => {
    if (courseFilter === 'QUERIES') return Boolean(enr.query && !enr.queryResolved);
    if (courseFilter === 'CERTIFIED') return enr.certificateIssued;
    return true;
  });

  const isInternalFault = (cat: ReportCategory) => cat === 'Internal Hardware / Sensor Fault';
  const filteredReports = reports.filter((r) => {
    const matchesTab = ticketTab === 'active' ? r.status !== 'Resolved' : r.status === 'Resolved';
    if (!matchesTab) return false;
    if (reportFilter === 'All') return true;
    if (reportFilter === 'Internal Faults') return isInternalFault(r.category);
    return !isInternalFault(r.category);
  });

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-tech-600 to-forest-900 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-forest-900">Admin Control Panel</h1>
            <p className="text-sm text-forest-500">FarmJADU operations · live pricing, inventory, courses &amp; telemetry</p>
          </div>
        </div>
      </div>

      {/* Summary metric cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ReportCard icon={<Users className="h-5 w-5" />} tone="forest" value={String(mockCustomers.length)} label="Active hardware customers" />
        <ReportCard icon={<GraduationCap className="h-5 w-5" />} tone="tech" value={String(totalCandidates)} label="Course candidates enrolled" />
        <ReportCard icon={<AlertTriangle className="h-5 w-5" />} tone="amber" value={String(faults + activeCount)} label="Active faults & tickets" />
        <ReportCard icon={<Activity className="h-5 w-5" />} tone="leaf" value={`${totalSaved} L`} label="Total water saved" />
      </div>

      {/* Live Inventory, Seats & Storefront Price Manager */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <InventoryTable
          title="Irrigation & Electronics Pricing / Stock"
          subtitle="Price & stock changes reflect live on Smart Systems & Home pages"
          icon={<Boxes className="h-5 w-5 text-forest-700" />}
          rows={liveProducts.map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            stock: p.stock,
          }))}
          onUpdateStock={(id, d) => {
            const current = liveProducts.find((p) => p.id === id)?.stock ?? 0;
            updateProductStock(id, current + d);
          }}
          onUpdatePrice={(id, price) => updateProductPrice(id, price)}
          lowThreshold={10}
        />
        <InventoryTable
          title="Courses Pricing & Available Seats"
          subtitle="Fee & seat updates reflect live on the Courses purchase page"
          icon={<BookOpen className="h-5 w-5 text-forest-700" />}
          rows={liveCourses.map((c) => ({
            id: c.id,
            name: c.title,
            price: c.fee,
            stock: c.seats,
          }))}
          onUpdateStock={(id, d) => {
            const current = liveCourses.find((c) => c.id === id)?.seats ?? 0;
            updateCourseSeats(id, current + d);
          }}
          onUpdatePrice={(id, fee) => updateCourseFee(id, fee)}
          stockLabel="Seats"
          lowThreshold={10}
        />
      </div>

      {/* Course Enrollments, Completion, Offline Attendance & Certificates */}
      <div className="mt-8 card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-100 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-tech-600" />
              <h2 className="font-display text-lg font-bold text-forest-900">
                Course Candidates — Progress, Offline Attendance &amp; Certificates
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-forest-500">
              Track enrolled students, completion percentage, physical lab attendance, certificates, and course queries
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCourseFilter('ALL')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                courseFilter === 'ALL'
                  ? 'bg-forest-800 text-white'
                  : 'border border-forest-200 bg-white text-forest-600 hover:border-forest-400'
              }`}
            >
              All Candidates ({totalCandidates})
            </button>
            <button
              onClick={() => setCourseFilter('QUERIES')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                courseFilter === 'QUERIES'
                  ? 'bg-amber-600 text-white'
                  : 'border border-forest-200 bg-white text-forest-600 hover:border-forest-400'
              }`}
            >
              Open Queries ({openCourseQueriesCount})
            </button>
            <button
              onClick={() => setCourseFilter('CERTIFIED')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                courseFilter === 'CERTIFIED'
                  ? 'bg-leaf-600 text-white'
                  : 'border border-forest-200 bg-white text-forest-600 hover:border-forest-400'
              }`}
            >
              Certified ({certificatesIssuedCount})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-b border-forest-100 bg-forest-50/50 px-6 py-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white p-3 ring-1 ring-forest-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">Total Candidates</p>
            <p className="mt-0.5 font-display text-xl font-extrabold text-forest-900">{totalCandidates}</p>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-forest-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">Certificates Issued</p>
            <p className="mt-0.5 font-display text-xl font-extrabold text-leaf-600">{certificatesIssuedCount}</p>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-forest-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">Active Queries</p>
            <p className="mt-0.5 font-display text-xl font-extrabold text-amber-600">{openCourseQueriesCount}</p>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-forest-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">Avg. Completion</p>
            <p className="mt-0.5 font-display text-xl font-extrabold text-tech-600">{avgCompletion}%</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-50 text-xs font-bold uppercase tracking-wider text-forest-500">
              <tr>
                <th className="px-6 py-3">Candidate</th>
                <th className="px-4 py-3">Course &amp; Mode</th>
                <th className="px-4 py-3">Completion</th>
                <th className="px-4 py-3">Offline Attendance</th>
                <th className="px-4 py-3">Certificate</th>
                <th className="px-4 py-3">Student Query</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100">
              {filteredEnrollments.map((enr) => {
                const hasOffline =
                  (enr.selectedMode === 'Offline' || enr.selectedMode === 'Hybrid') &&
                  typeof enr.attendanceTotal === 'number';
                const attPercent = hasOffline
                  ? Math.round(((enr.attendancePresent ?? 0) / enr.attendanceTotal!) * 100)
                  : null;
                const hasOpenQuery = Boolean(enr.query && !enr.queryResolved);

                return (
                  <tr key={enr.id} className="hover:bg-forest-50/40">
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-forest-900">{enr.studentName}</p>
                      <p className="text-xs text-forest-500">{enr.studentEmail}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="max-w-[220px] font-medium text-forest-800">{enr.courseTitle}</p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          enr.selectedMode === 'Offline'
                            ? 'bg-amber-100 text-amber-800'
                            : enr.selectedMode === 'Hybrid'
                            ? 'bg-leaf-100 text-leaf-800'
                            : 'bg-tech-100 text-tech-800'
                        }`}
                      >
                        {enr.selectedMode}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-20 overflow-hidden rounded-full bg-forest-100">
                          <div
                            className="h-full rounded-full bg-leaf-500 transition-all"
                            style={{ width: `${enr.completion}%` }}
                          />
                        </div>
                        <span className="w-9 text-xs font-bold text-forest-900">{enr.completion}%</span>
                        <button
                          type="button"
                          onClick={() => updateEnrollmentCompletion(enr.id, enr.completion + 10)}
                          className="rounded-md border border-forest-200 px-1.5 py-0.5 text-[10px] font-bold text-forest-700 hover:bg-forest-100"
                          title="Increase completion by 10%"
                        >
                          +10%
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      {hasOffline ? (
                        <div className="flex items-center gap-2">
                          <div>
                            <p className="text-xs font-bold text-forest-900">
                              {enr.attendancePresent}/{enr.attendanceTotal} sessions ({attPercent}%)
                            </p>
                            <p className="text-[10px] text-forest-500">In-person lab record</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => incrementOfflineAttendance(enr.id, 1)}
                            disabled={(enr.attendancePresent ?? 0) >= enr.attendanceTotal!}
                            className="rounded-full bg-forest-100 px-2 py-0.5 text-[11px] font-bold text-forest-800 hover:bg-forest-200 disabled:opacity-40"
                            title="Mark +1 session present"
                          >
                            +1
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-forest-400">Online mode (N/A)</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {enr.certificateIssued ? (
                        <div className="space-y-1">
                          <span className="chip bg-leaf-100 text-leaf-800">
                            <Award className="h-3 w-3" /> Issued
                          </span>
                          <p className="font-mono text-[10px] text-forest-500">{enr.certificateId}</p>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleEnrollmentCertificate(enr.id)}
                          className="rounded-full border border-leaf-300 bg-leaf-50 px-3 py-1 text-[11px] font-bold text-leaf-800 transition-colors hover:bg-leaf-600 hover:text-white"
                        >
                          Issue Certificate
                        </button>
                      )}
                    </td>
                    <td className="max-w-xs px-4 py-3.5">
                      {hasOpenQuery ? (
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-amber-900">{enr.query}</p>
                          <button
                            type="button"
                            onClick={() => resolveEnrollmentQuery(enr.id)}
                            className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-amber-600"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Resolve Query
                          </button>
                        </div>
                      ) : enr.query ? (
                        <span className="text-xs font-semibold text-leaf-700">Resolved</span>
                      ) : (
                        <span className="text-xs text-forest-400">No queries</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Telemetry Table */}
      <div className="mt-8 card overflow-hidden">
        <div className="flex items-center gap-2 border-b border-forest-100 px-6 py-4">
          <Settings className="h-5 w-5 text-forest-700" />
          <h2 className="font-display text-lg font-bold text-forest-900">All Hardware Customers — Live Telemetry</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-50 text-xs font-bold uppercase tracking-wider text-forest-500">
              <tr>
                <th className="px-6 py-3">Customer</th>
                <th className="px-4 py-3">Installed Kit</th>
                <th className="px-4 py-3">Soil Moisture</th>
                <th className="px-4 py-3">Water Saved</th>
                <th className="px-4 py-3">Fault Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-100">
              {mockCustomers.map((c, i) => (
                <tr key={i} className="hover:bg-forest-50/40">
                  <td className="px-6 py-3 font-semibold text-forest-900">{c.name}</td>
                  <td className="px-4 py-3 text-forest-600">{c.kit}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-forest-100">
                        <div
                          className={`h-full rounded-full ${c.moisture < 30 ? 'bg-red-500' : 'bg-leaf-500'}`}
                          style={{ width: `${c.moisture}%` }}
                        />
                      </div>
                      <span className="font-semibold text-forest-900">{c.moisture}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-forest-600">{c.saved}</td>
                  <td className="px-4 py-3">
                    {c.status === 'Fault' ? (
                      <span className="chip bg-red-100 text-red-700"><AlertTriangle className="h-3 w-3" /> Fault</span>
                    ) : (
                      <span className="chip bg-leaf-100 text-leaf-700"><CheckCircle2 className="h-3 w-3" /> OK</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Enquiries Inbox */}
      <div className="mt-8 card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-100 px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-tech-600" />
              <h2 className="font-display text-lg font-bold text-forest-900">
                Customer Enquiries Inbox
              </h2>
            </div>
            <div className="flex rounded-xl bg-forest-50 p-1">
              <button
                onClick={() => setEnquiryTab('new')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  enquiryTab === 'new'
                    ? 'bg-white text-forest-900 shadow-sm'
                    : 'text-forest-500 hover:text-forest-800'
                }`}
              >
                New Enquiries ({newEnquiriesCount})
              </button>
              <button
                onClick={() => setEnquiryTab('replied')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  enquiryTab === 'replied'
                    ? 'bg-white text-leaf-700 shadow-sm'
                    : 'text-forest-500 hover:text-forest-800'
                }`}
              >
                Replied History ({repliedEnquiriesCount})
              </button>
            </div>
          </div>
          <span className="text-xs text-forest-500">
            Captures submissions from Enquiry Page &amp; Footer Form
          </span>
        </div>

        {visibleEnquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <MessageSquare className="h-10 w-10 text-forest-300" />
            <p className="mt-3 text-sm font-medium text-forest-600">
              {enquiryTab === 'new'
                ? 'No new enquiries waiting right now.'
                : 'No replied enquiries in history yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-forest-50 text-xs font-bold uppercase tracking-wider text-forest-500">
                <tr>
                  <th className="px-6 py-3">Visitor</th>
                  <th className="px-4 py-3">Topic &amp; Source</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100">
                {visibleEnquiries.map((eq) => (
                  <tr key={eq.id} className="hover:bg-forest-50/40">
                    <td className="px-6 py-3">
                      <p className="font-semibold text-forest-900">{eq.name}</p>
                      <a
                        href={`mailto:${eq.email}?subject=${encodeURIComponent('Re: ' + eq.topic + ' — FarmJADU Technologies')}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-tech-600 hover:underline"
                      >
                        {eq.email} <ExternalLink className="h-3 w-3" />
                      </a>
                      {eq.phone && (
                        <p className="text-[11px] text-forest-500">{eq.phone}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-forest-800">{eq.topic}</p>
                      <span className="mt-1 inline-block rounded-full bg-forest-100 px-2 py-0.5 text-[10px] font-semibold text-forest-700">
                        {eq.source}
                      </span>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs leading-relaxed text-forest-600">
                      {eq.message}
                    </td>
                    <td className="px-4 py-3 text-xs text-forest-500">{eq.timestamp}</td>
                    <td className="px-4 py-3">
                      {eq.status === 'New' ? (
                        <div className="flex justify-end gap-1.5">
                          <a
                            href={`mailto:${eq.email}?subject=${encodeURIComponent('Re: ' + eq.topic + ' — FarmJADU Technologies')}`}
                            className="rounded-full border border-tech-200 bg-tech-50 px-3 py-1 text-[11px] font-bold text-tech-700 hover:bg-tech-100"
                          >
                            Reply Email
                          </a>
                          <button
                            onClick={() => updateEnquiryStatus(eq.id, 'Replied')}
                            className="inline-flex items-center gap-1 rounded-full bg-leaf-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-leaf-700"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Mark Replied
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-leaf-700">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Replied
                          </span>
                          <button
                            onClick={() => updateEnquiryStatus(eq.id, 'New')}
                            className="inline-flex items-center gap-1 rounded-full border border-forest-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-600 hover:bg-forest-50"
                          >
                            <RotateCcw className="h-3 w-3" /> Reopen
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Reports & Faults Inbox */}
      <div className="mt-8 card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-100 px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Inbox className="h-5 w-5 text-forest-700" />
              <h2 className="font-display text-lg font-bold text-forest-900">Customer Reports &amp; Internal Faults</h2>
            </div>
            <div className="flex rounded-xl bg-forest-50 p-1">
              <button
                onClick={() => setTicketTab('active')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  ticketTab === 'active'
                    ? 'bg-white text-forest-900 shadow-sm'
                    : 'text-forest-500 hover:text-forest-800'
                }`}
              >
                Active Issues ({activeCount})
              </button>
              <button
                onClick={() => setTicketTab('resolved')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  ticketTab === 'resolved'
                    ? 'bg-white text-leaf-700 shadow-sm'
                    : 'text-forest-500 hover:text-forest-800'
                }`}
              >
                Resolved History ({resolvedCount})
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {(['All', 'Delivery & Installation', 'Internal Faults'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setReportFilter(f)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  reportFilter === f
                    ? 'bg-forest-800 text-white'
                    : 'border border-forest-200 bg-white text-forest-600 hover:border-forest-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Inbox className="h-10 w-10 text-forest-300" />
            <p className="mt-3 text-sm font-medium text-forest-600">
              {ticketTab === 'active'
                ? 'No active customer issues right now.'
                : 'No resolved tickets in history yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-forest-50 text-xs font-bold uppercase tracking-wider text-forest-500">
                <tr>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-4 py-3">System Model</th>
                  <th className="px-4 py-3">Issue</th>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100">
                {filteredReports.map((r) => (
                  <tr key={r.id} className="hover:bg-forest-50/40">
                    <td className="px-6 py-3 font-semibold text-forest-900">{r.customerName}</td>
                    <td className="px-4 py-3 text-forest-600">{r.product}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {isInternalFault(r.category) ? (
                          <Wrench className="h-3.5 w-3.5 text-red-500" />
                        ) : (
                          <PackageX className="h-3.5 w-3.5 text-amber-500" />
                        )}
                        <span className="font-medium text-forest-800">{r.category}</span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-forest-500">{r.details}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-forest-500">{r.timestamp}</td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-4 py-3">
                      {r.status !== 'Resolved' ? (
                        <div className="flex justify-end gap-1.5">
                          {r.status === 'Open' && (
                            <button
                              onClick={() => updateReportStatus(r.id, 'In Progress')}
                              className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800 transition-all hover:bg-amber-200"
                            >
                              Mark In Progress
                            </button>
                          )}
                          <button
                            onClick={() => updateReportStatus(r.id, 'Resolved')}
                            className="inline-flex items-center gap-1 rounded-full bg-leaf-600 px-3 py-1 text-[11px] font-bold text-white transition-all hover:bg-leaf-700"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Mark Resolved
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-leaf-700">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Closed
                          </span>
                          <button
                            onClick={() => updateReportStatus(r.id, 'Open')}
                            className="inline-flex items-center gap-1 rounded-full border border-forest-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-600 hover:bg-forest-50"
                          >
                            <RotateCcw className="h-3 w-3" /> Reopen
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ReportStatus }) {
  const styles: Record<ReportStatus, string> = {
    Open: 'bg-amber-100 text-amber-700',
    'In Progress': 'bg-tech-100 text-tech-700',
    Resolved: 'bg-leaf-100 text-leaf-700',
  };
  return <span className={`chip ${styles[status]}`}>{status}</span>;
}

function ReportCard({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: string; label: string }) {
  const tones: Record<string, string> = {
    forest: 'bg-forest-800 text-leaf-400',
    tech: 'bg-tech-600 text-white',
    leaf: 'bg-leaf-500 text-white',
    amber: 'bg-amber-500 text-white',
  };
  return (
    <div className="card p-5">
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}>{icon}</div>
      <p className="mt-3 font-display text-2xl font-extrabold text-forest-900">{value}</p>
      <p className="text-xs text-forest-500">{label}</p>
    </div>
  );
}

interface InvRow {
  id: string;
  name: string;
  price: number;
  stock: number;
}

function InventoryTable({
  title,
  subtitle,
  icon,
  rows,
  onUpdateStock,
  onUpdatePrice,
  stockLabel = 'Stock',
  lowThreshold = 10,
}: {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  rows: InvRow[];
  onUpdateStock: (id: string, delta: number) => void;
  onUpdatePrice: (id: string, price: number) => void;
  stockLabel?: string;
  lowThreshold?: number;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-forest-100 px-5 py-4">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="font-display text-lg font-bold text-forest-900">{title}</h2>
        </div>
        {subtitle && <p className="mt-0.5 text-xs text-forest-500">{subtitle}</p>}
      </div>
      <div className="divide-y divide-forest-100">
        {rows.map((row) => {
          const isLow = row.stock < lowThreshold;
          return (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-forest-900">{row.name}</p>
                {isLow && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                    <AlertTriangle className="h-3 w-3" /> Below {lowThreshold} ({row.stock} left)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-forest-500">₹</span>
                <input
                  type="number"
                  min={0}
                  value={row.price}
                  onChange={(e) => onUpdatePrice(row.id, Number(e.target.value))}
                  className="w-24 rounded-lg border border-forest-200 bg-white px-2.5 py-1 text-sm font-semibold text-forest-900 outline-none focus:border-leaf-500"
                />
              </div>
              <div className="flex items-center gap-1 rounded-full border border-forest-200 bg-white p-0.5">
                <button
                  onClick={() => onUpdateStock(row.id, -1)}
                  className="grid h-7 w-7 place-items-center rounded-full text-forest-700 hover:bg-forest-50"
                  aria-label="Decrease"
                >
                  −
                </button>
                <span
                  className={`w-10 text-center text-sm font-bold ${
                    isLow ? 'text-amber-700' : 'text-forest-900'
                  }`}
                >
                  {row.stock}
                </span>
                <button
                  onClick={() => onUpdateStock(row.id, 1)}
                  className="grid h-7 w-7 place-items-center rounded-full text-forest-700 hover:bg-forest-50"
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
              <span className="w-12 text-right text-xs font-semibold text-forest-500">{stockLabel}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}