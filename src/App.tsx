import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { Toast } from '@/components/Toast';
import { StoreProvider, useStore } from '@/store/StoreContext';
import { HomePage } from '@/pages/HomePage';
import { ShopPage } from '@/pages/ShopPage';
import { CoursesPage } from '@/pages/CoursesPage';
import { HealthcarePage } from '@/pages/HealthcarePage';
import { JournalsPage } from '@/pages/JournalsPage';
import { AboutPage } from '@/pages/AboutPage';
import { EnquiryPage } from '@/pages/EnquiryPage';
import { DashboardPage } from '@/pages/DashboardPage';

function Pages() {
  const { page } = useStore();
  switch (page) {
    case 'shop':
      return <ShopPage />;
    case 'courses':
      return <CoursesPage />;
    case 'healthcare':
      return <HealthcarePage />;
    case 'journals':
      return <JournalsPage />;
    case 'about':
      return <AboutPage />;
    case 'enquiry':
      return <EnquiryPage />;
    case 'dashboard':
      return <DashboardPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Pages />
        </main>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <Toast />
      </div>
    </StoreProvider>
  );
}