import { Layout } from './components/Layout';
import { AppLink, NavigationProvider, useNavigation } from './components/NavigationContext';
import { usePageMeta } from './hooks/usePageMeta';
import { AboutPage } from './pages/AboutPage';
import { AcademicIntegrityPage } from './pages/AcademicIntegrityPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage, RefundsPage, TermsPage } from './pages/LegalPages';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';
import { PAGE_META, type RoutePath } from './utils/router';

function NotFoundPage() {
  return (
    <section className="bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-16">
        <h1 className="font-serif text-[32px] font-semibold text-[#14213D]">Page not found</h1>
        <p className="mt-3 text-[17px] text-[#3F4E69] prose-measure">
          The page you asked for does not exist at this address.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <AppLink
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[#14213D] text-white text-[15px] font-semibold hover:bg-[#1E3158] transition-colors"
          >
            Go to Home
          </AppLink>
          <AppLink
            href="/services"
            className="inline-flex items-center justify-center px-5 py-2.5 border border-[#14213D] bg-white text-[#14213D] text-[15px] font-semibold hover:bg-[#F3F6F9] transition-colors"
          >
            View Services
          </AppLink>
        </div>
      </div>
    </section>
  );
}

function RoutedApp() {
  const { pathname } = useNavigation();

  const knownMeta = PAGE_META[pathname as RoutePath] ?? {
    title: 'Page not found — LemmaScholar',
    description: 'The requested page could not be found on LemmaScholar.',
    path: pathname,
  };

  usePageMeta(knownMeta);

  const renderPage = () => {
    switch (pathname) {
      case '/':
        return <HomePage />;
      case '/services':
        return <ServicesPage />;
      case '/pricing':
        return <PricingPage />;
      case '/about':
        return <AboutPage />;
      case '/academic-integrity':
        return <AcademicIntegrityPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <PrivacyPage />;
      case '/terms':
        return <TermsPage />;
      case '/refunds':
        return <RefundsPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <NavigationProvider>
      <RoutedApp />
    </NavigationProvider>
  );
}
