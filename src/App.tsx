import faqImage from './assets/images/faq.svg';
import { Layout } from './components/Layout';
import { AppLink, NavigationProvider, useNavigation } from './components/NavigationContext';
import { BUTTON, PageHeader } from './components/ui';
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
    <div className="grow bg-marigold">
      <PageHeader title="Page not found" image={faqImage}>
        <p>The page you asked for does not exist at this address.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <AppLink href="/" className={BUTTON.primary}>
            Go to Home
          </AppLink>
          <AppLink href="/services" className={BUTTON.outlineOnDark}>
            View Services
          </AppLink>
        </div>
      </PageHeader>
    </div>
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
