import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalModal, ProductDetailModal } from './components/Modals';
import { ProductsPage } from './components/ProductsPage';
import { OfficialCategoryName } from './data/catalog';
import { ProductItem } from './data/products';
import { LegalDocumentType, PageTab, parseTabFromHash } from './types/navigation';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>(() =>
    typeof window !== 'undefined' ? parseTabFromHash(window.location.hash) : 'inicio'
  );
  const [productsInitialCategory, setProductsInitialCategory] =
    useState<OfficialCategoryName | null>(null);
  const [productsNavKey, setProductsNavKey] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocumentType>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(parseTabFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    tab: PageTab,
    options?: { category?: OfficialCategoryName | null }
  ) => {
    if (tab === 'produtos') {
      setProductsInitialCategory(options?.category ?? null);
      setProductsNavKey((prev) => prev + 1);
    }
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const nextHash = tab === 'inicio' ? '' : `#${tab}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash || window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F9] text-[#0F172A]">
      <Header
        activeTab={activeTab}
        onNavigate={(tab) => handleNavigate(tab)}
      />

      <main className="flex-1 bg-[#F4F7F9]">
        {activeTab === 'inicio' && <HomePage onNavigate={handleNavigate} />}
        {activeTab === 'produtos' && (
          <ProductsPage
            key={productsNavKey}
            initialCategory={productsInitialCategory}
            onNavigateHome={() => handleNavigate('inicio')}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}
        {activeTab === 'sobre' && (
          <AboutPage onNavigateHome={() => handleNavigate('inicio')} />
        )}
        {activeTab === 'contactos' && (
          <ContactPage onNavigateHome={() => handleNavigate('inicio')} />
        )}
      </main>

      <Footer
        onNavigate={(tab) => handleNavigate(tab)}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
