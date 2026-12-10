import { FormEvent, useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Baby,
  Bone,
  ChevronRight,
  Droplets,
  Eye,
  Heart,
  HeartHandshake,
  HeartPulse,
  MessageCircle,
  Package,
  Pill,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  ToyBrick,
  Utensils,
  Wind,
  X,
} from 'lucide-react';
import { getWhatsAppHref } from '../config/contact';
import {
  CATALOG_PRODUCTS,
  CATEGORY_GROUP_FILTERS,
  CatalogProduct,
  CategoryGroupFilterId,
  OfficialCategoryName,
  filterCatalogProducts,
  filterCategorySummariesByGroup,
  getCategorySummaries,
} from '../data/catalog';
import { ProductItem } from '../data/products';

interface ProductsPageProps {
  initialCategory?: OfficialCategoryName | null;
  onNavigateHome: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

const WHATSAPP_HELP_URL = getWhatsAppHref(
  'Olá Joyfarma, preciso de ajuda para encontrar um medicamento.'
);

const CATEGORY_ICONS: Record<OfficialCategoryName, typeof Pill> = {
  VITAMINAS: Sparkles,
  'AFTÁMICOS': Eye,
  'ANTI CONCEPCIONAIS': ShieldCheck,
  'ANTI DIABÉTICOS': Activity,
  'ANTI TÚSSICOS': Wind,
  'ANTIBIÓTICOS': Stethoscope,
  'ÁREA SEXUAL': HeartHandshake,
  'BRINQUEDOS E ACESSÓRIOS INFANTIS': ToyBrick,
  'SAÚDE ORAL': Smile,
  GASTRITE: Utensils,
  'HIGIENE FEMININA': Heart,
  'INJECTÁVEL': Syringe,
  HIPERTENSOS: HeartPulse,
  'LEITE INFANTIL': Baby,
  SUPLEMENTOS: Package,
  'CUIDADOS DA PELE': Droplets,
  ORTOPEDIA: Bone,
};

export function ProductsPage({
  initialCategory = null,
  onNavigateHome,
  onSelectProduct,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroupFilter, setActiveGroupFilter] =
    useState<CategoryGroupFilterId>('all');
  const [selectedCategory, setSelectedCategory] =
    useState<OfficialCategoryName | null>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categorySummaries = useMemo(
    () => getCategorySummaries(CATALOG_PRODUCTS),
    []
  );

  const visibleCategorySummaries = useMemo(
    () => filterCategorySummariesByGroup(categorySummaries, activeGroupFilter),
    [categorySummaries, activeGroupFilter]
  );

  const activeCategorySummary = useMemo(
    () =>
      selectedCategory
        ? categorySummaries.find((c) => c.name === selectedCategory) ?? null
        : null,
    [categorySummaries, selectedCategory]
  );

  const hasSearchQuery = searchQuery.trim().length > 0;
  const isShowingProductList = hasSearchQuery || selectedCategory !== null;

  const filteredProducts = useMemo(() => {
    if (hasSearchQuery) {
      return filterCatalogProducts(CATALOG_PRODUCTS, {
        query: searchQuery,
      });
    }
    if (selectedCategory) {
      return filterCatalogProducts(CATALOG_PRODUCTS, {
        category: selectedCategory,
        subcategory: selectedSubcategory,
      });
    }
    return [];
  }, [hasSearchQuery, searchQuery, selectedCategory, selectedSubcategory]);

  const groupedBySubcategory = useMemo(() => {
    if (!selectedCategory || hasSearchQuery || selectedSubcategory) {
      return [];
    }
    const groups: { name: string; items: CatalogProduct[] }[] = [];
    const summarySubs = activeCategorySummary?.subcategories ?? [];
    for (const sub of summarySubs) {
      const items = filteredProducts.filter((p) => p.subcategory === sub.name);
      if (items.length > 0) {
        groups.push({
          name: sub.name,
          items,
        });
      }
    }
    return groups;
  }, [
    selectedCategory,
    hasSearchQuery,
    selectedSubcategory,
    activeCategorySummary,
    filteredProducts,
  ]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchQuery('');
    }
  };

  const handleSelectCategory = (category: OfficialCategoryName) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
    setSearchQuery('');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSelectSubcategory = (subcategoryName: string | null) => {
    setSelectedSubcategory(subcategoryName);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSearchQuery('');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const renderProductCard = (product: CatalogProduct) => (
    <article
      key={product.id}
      data-testid="product-card"
      className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between h-full transition-all duration-150 hover:-translate-y-0.5 hover:border-[#15803D]/40"
    >
      <div className="h-[120px] w-full flex items-center justify-center bg-white rounded-lg overflow-hidden mb-3.5 p-1">
        {failedImages[product.id] ? (
          <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center text-slate-400 gap-1 rounded-lg px-2 text-center">
            <Pill className="w-7 h-7 text-[#15803D]/60" aria-hidden="true" />
            <span className="text-[11px] font-medium text-slate-500">
              {product.name}
            </span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(product.id)}
            className="max-h-[112px] max-w-full object-contain mix-blend-multiply contrast-[1.06] brightness-[1.03]"
          />
        )}
      </div>

      <div className="pt-3 border-t border-slate-100">
        {hasSearchQuery && (
          <p className="text-[11px] font-semibold text-[#15803D] truncate mb-1">
            {product.officialCategory} • {product.subcategory}
          </p>
        )}
        <div className="flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h2
              title={product.name}
              className="text-[14.5px] font-bold text-[#0F172A] leading-snug line-clamp-2"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            aria-label={`Ver ficha de ${product.name}`}
            className="px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            Ver ficha
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section
      aria-labelledby="produtos-heading"
      className="bg-[#F4F7F9] py-8 md:py-10"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Navegação estrutural"
          className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-slate-500 mb-3"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#15803D] transition-colors"
          >
            Início
          </button>
          <span aria-hidden="true">&gt;</span>
          <button
            type="button"
            onClick={handleBackToCategories}
            className={`${
              selectedCategory
                ? 'hover:text-[#15803D] transition-colors'
                : 'text-[#0F3557] font-semibold'
            }`}
          >
            Produtos
          </button>
          {selectedCategory && activeCategorySummary && !hasSearchQuery && (
            <>
              <span aria-hidden="true">&gt;</span>
              <span className="text-[#0F3557] font-semibold">
                {activeCategorySummary.order}. {activeCategorySummary.name}
              </span>
            </>
          )}
        </nav>

        {/* Title & Subtitle */}
        <div>
          <h1
            id="produtos-heading"
            className="text-[28px] sm:text-[32px] font-extrabold text-[#0F3557] tracking-tight leading-tight"
          >
            Catálogo de Produtos
          </h1>
          <p className="mt-1.5 text-[14.5px] text-slate-600 leading-relaxed">
            Consulte medicamentos, suplementos, dermocosmética e cuidados de
            saúde organizados por especialidade.
          </p>
        </div>

        {/* Full-Width Search Bar matching Reference Image 2 */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-5 bg-white rounded-xl border border-slate-200/80 shadow-xs p-2.5 sm:p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="relative flex-1">
            <label htmlFor="product-search" className="sr-only">
              Pesquisar por nome do medicamento, princípio ativo ou sintoma
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar por nome do medicamento, princípio ativo ou sintoma..."
              className="w-full pl-10 pr-9 py-2.5 text-[13.5px] text-[#0F172A] placeholder:text-slate-400 bg-white border border-slate-200/80 rounded-lg focus:outline-none focus:border-[#15803D] focus:ring-1 focus:ring-[#15803D]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar pesquisa"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Pesquisar
          </button>
        </form>

        {/* Filter Buttons Row matching Reference Image 2 */}
        {!isShowingProductList && (
          <div
            role="group"
            aria-label="Filtrar grupos de categorias"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {CATEGORY_GROUP_FILTERS.map((group) => {
              const isActive = activeGroupFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupFilter(group.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold border transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#15803D]/10 text-[#15803D] border-[#15803D]/40'
                      : 'bg-white text-[#0F3557] border-slate-200 hover:border-[#15803D]/40'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        )}

        {/* VIEW 1: 17 Official Categories Grid */}
        {!isShowingProductList && (
          <div className="mt-6">
            <div
              data-testid="categories-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {visibleCategorySummaries.map((cat) => {
                const IconComponent = CATEGORY_ICONS[cat.name];
                return (
                  <button
                    key={cat.name}
                    type="button"
                    data-testid="category-card"
                    onClick={() => handleSelectCategory(cat.name)}
                    aria-label={`${cat.order}. ${cat.name}`}
                    className="group text-left bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between h-full transition-all duration-150 hover:-translate-y-0.5 hover:border-[#15803D] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-10 h-10 rounded-lg bg-[#F4F7F9] border border-slate-200/60 text-[#15803D] flex items-center justify-center shrink-0">
                          <IconComponent
                            className="w-5 h-5 stroke-[1.8]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#F4F7F9] text-[11.5px] font-bold tabular-nums text-slate-600 flex items-center justify-center shrink-0">
                          {String(cat.order).padStart(2, '0')}
                        </span>
                      </div>

                      <h2 className="mt-3.5 text-[15px] font-extrabold text-[#0F3557] leading-snug group-hover:text-[#15803D] transition-colors">
                        {cat.name}
                      </h2>
                      <p className="mt-1.5 text-[12.5px] text-slate-600 leading-relaxed line-clamp-2">
                        {cat.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[12px] font-semibold">
                      <span className="text-slate-500">
                        {cat.subcategories.length}{' '}
                        {cat.subcategories.length === 1
                          ? 'subcategoria'
                          : 'subcategorias'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#0F3557] group-hover:text-[#15803D] group-hover:translate-x-0.5 transition-all">
                        <span>Explorar</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: Category & Subcategory Drill-down OR Search Results */}
        {isShowingProductList && (
          <div className="mt-6 space-y-6">
            {selectedCategory && activeCategorySummary && !hasSearchQuery && (
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <nav
                    aria-label="Navegação do catálogo"
                    className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-slate-500"
                  >
                    <button
                      type="button"
                      onClick={handleBackToCategories}
                      className="text-[#15803D] hover:underline font-semibold"
                    >
                      Categorias
                    </button>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => setSelectedSubcategory(null)}
                      className={`${
                        selectedSubcategory
                          ? 'text-[#0F3557] hover:underline font-semibold'
                          : 'text-[#0F3557] font-bold'
                      }`}
                    >
                      {activeCategorySummary.order}. {activeCategorySummary.name}
                    </button>
                    {selectedSubcategory && (
                      <>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="text-[#0F3557] font-bold">
                          {selectedSubcategory}
                        </span>
                      </>
                    )}
                  </nav>

                  <div className="flex flex-wrap items-center gap-2">
                    {selectedSubcategory && (
                      <button
                        type="button"
                        onClick={() => setSelectedSubcategory(null)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[#0F3557] text-[12px] font-semibold transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        <span>Voltar para {activeCategorySummary.name}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleBackToCategories}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F3557] hover:bg-[#0B2742] text-white text-[12px] font-semibold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Voltar às categorias</span>
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <h2 className="text-[20px] font-extrabold text-[#0F3557] tracking-tight">
                    {activeCategorySummary.order}. {activeCategorySummary.name}
                  </h2>
                  <p className="text-[13.5px] text-slate-600 mt-1">
                    {activeCategorySummary.subtitle}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Subcategorias
                  </p>
                  <div
                    role="group"
                    aria-label={`Subcategorias de ${activeCategorySummary.name}`}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSubcategory(null)}
                      aria-pressed={selectedSubcategory === null}
                      className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold border transition-colors ${
                        selectedSubcategory === null
                          ? 'bg-[#15803D] text-white border-[#15803D]'
                          : 'bg-white text-[#0F3557] border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Todas ({activeCategorySummary.totalCount})
                    </button>

                    {activeCategorySummary.subcategories.map((sub) => {
                      const isActive = selectedSubcategory === sub.name;
                      return (
                        <button
                          key={sub.name}
                          type="button"
                          onClick={() => setSelectedSubcategory(sub.name)}
                          aria-pressed={isActive}
                          className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold border transition-colors text-left ${
                            isActive
                              ? 'bg-[#15803D] text-white border-[#15803D]'
                              : 'bg-white text-[#0F3557] border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {sub.name} ({sub.count})
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {hasSearchQuery && (
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13.5px] text-[#0F3557]">
                  Resultados para{' '}
                  <strong className="font-bold">&ldquo;{searchQuery}&rdquo;</strong>:{' '}
                  <span className="font-semibold text-[#15803D]">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? 'produto' : 'produtos'}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={handleBackToCategories}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#15803D] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voltar às categorias</span>
                </button>
              </div>
            )}

            {filteredProducts.length > 0 ? (
              groupedBySubcategory.length > 0 ? (
                <div className="space-y-8">
                  {groupedBySubcategory.map((group) => (
                    <div key={group.name} className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[16px] font-bold text-[#0F3557]">
                            {group.name}
                          </h3>
                          <span className="text-[12px] font-semibold text-slate-500">
                            ({group.items.length})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectSubcategory(group.name)}
                          className="text-[12.5px] font-semibold text-[#15803D] hover:underline"
                        >
                          Ver subcategoria
                        </button>
                      </div>

                      <div
                        data-testid="products-grid"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                      >
                        {group.items.map(renderProductCard)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  data-testid="products-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                >
                  {filteredProducts.map(renderProductCard)}
                </div>
              )
            ) : (
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs py-12 px-6 text-center">
                <p className="text-[15px] font-semibold text-[#0F3557]">
                  Nenhum produto encontrado para &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="mt-1 text-[13px] text-slate-500">
                  Tente pesquisar outro nome ou limpar os filtros.
                </p>
                <button
                  type="button"
                  onClick={handleBackToCategories}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[13px] font-semibold transition-colors"
                >
                  Mostrar todas as categorias
                </button>
              </div>
            )}
          </div>
        )}

        {/* Bottom WhatsApp Helper Strip matching Reference Image 2 */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200/80 shadow-xs px-5 py-3 flex items-center justify-center text-center">
          <a
            href={WHATSAPP_HELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enviar receita pelo WhatsApp para a Joyfarma"
            className="inline-flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-slate-600 hover:text-[#15803D] transition-colors"
          >
            <MessageCircle
              className="w-4 h-4 text-[#15803D] shrink-0"
              aria-hidden="true"
            />
            <span>
              Precisa de ajuda para encontrar um medicamento?{' '}
              <strong className="font-bold text-[#0F3557] hover:text-[#15803D] underline decoration-[#15803D]/40 underline-offset-2">
                Envie receita pelo WhatsApp
              </strong>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
