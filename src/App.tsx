import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuoteModal } from './components/QuoteModal';
import { ClientDashboardPage } from './pages/ClientDashboardPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductExplorerPage } from './pages/ProductExplorerPage';
import { ProductListPage } from './pages/ProductListPage';
import { QualityGmpPage } from './pages/QualityGmpPage';
import { usePageSeo } from './hooks/usePageSeo';
import { LanguageCode, RouteId } from './types';

const VALID_ROUTES: RouteId[] = [
  'home',
  'explorer',
  'dashboard',
  'quality',
  'catalog',
  'contact',
];

function getInitialRoute(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

interface QuoteState {
  open: boolean;
  scope: string;
  defaultCompany?: string;
  defaultEmail?: string;
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>(getInitialRoute);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [explorerTarget, setExplorerTarget] = useState<{
    productId: string | null;
    focusStudio: boolean;
  }>({ productId: null, focusStudio: false });
  const [quoteState, setQuoteState] = useState<QuoteState>({
    open: false,
    scope: 'General B2B Export Quotation',
  });

  usePageSeo(activeRoute);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setActiveRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    if (typeof window !== 'undefined') {
      const desiredHash = route === 'home' ? '#home' : `#${route}`;
      if (window.location.hash !== desiredHash) {
        window.history.pushState(null, '', desiredHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleOpenQuote = useCallback(
    (scope: string, defaults?: { company?: string; email?: string }) => {
      setQuoteState({
        open: true,
        scope,
        defaultCompany: defaults?.company,
        defaultEmail: defaults?.email,
      });
    },
    []
  );

  const handleCloseQuote = useCallback(() => {
    setQuoteState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleHeaderQuote = useCallback(() => {
    if (activeRoute === 'contact') {
      const el = document.getElementById('contact-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    handleOpenQuote('General B2B Export Quotation');
  }, [activeRoute, handleOpenQuote]);

  const handleEditInStudio = useCallback(
    (productId: string) => {
      setExplorerTarget({ productId, focusStudio: true });
      navigate('explorer');
    },
    [navigate]
  );

  const handleOpenExplorer = useCallback(() => {
    setExplorerTarget({ productId: null, focusStudio: false });
    navigate('explorer');
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-midnight-navy text-dark-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={navigate}
        language={language}
        onLanguageChange={setLanguage}
        onRequestQuote={handleHeaderQuote}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            language={language}
            onOpenQuote={handleOpenQuote}
            onEditInStudio={handleEditInStudio}
          />
        )}
        {activeRoute === 'explorer' && (
          <ProductExplorerPage
            requestedProductId={explorerTarget.productId}
            focusStudio={explorerTarget.focusStudio}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {activeRoute === 'dashboard' && (
          <ClientDashboardPage
            onOpenQuote={handleOpenQuote}
            onEditInStudio={handleEditInStudio}
            onOpenExplorer={handleOpenExplorer}
          />
        )}
        {activeRoute === 'quality' && (
          <QualityGmpPage onOpenQuote={handleOpenQuote} onNavigate={navigate} />
        )}
        {activeRoute === 'catalog' && (
          <ProductListPage onOpenQuote={handleOpenQuote} onNavigate={navigate} />
        )}
        {activeRoute === 'contact' && <ContactPage onOpenQuote={handleOpenQuote} />}
      </main>

      <Footer
        activeRoute={activeRoute}
        onNavigate={navigate}
        onOpenQuote={handleOpenQuote}
      />

      <QuoteModal
        open={quoteState.open}
        scope={quoteState.scope}
        defaultCompany={quoteState.defaultCompany}
        defaultEmail={quoteState.defaultEmail}
        onClose={handleCloseQuote}
      />
    </div>
  );
}
