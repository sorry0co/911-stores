import { Metadata } from 'next';
import Link from 'next/link';
import { allProducts, ProductCategory, formatNaira, searchProducts, getProductsByCategory } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Shop | 911 Stores',
  description: 'Browse jerseys, shorts, trousers, shirts, slides, shoes & watches. Delivery to Kaduna & Abuja.',
};

interface ShopPageProps {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { q, category, page = '1' } = await searchParams;
  const currentPage = parseInt(page, 10) || 1;
  const ITEMS_PER_PAGE = 12;

  let filteredProducts = allProducts;

  if (q) {
    filteredProducts = searchProducts(q);
  } else if (category && category !== 'All') {
    filteredProducts = getProductsByCategory(category as ProductCategory);
  }

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const categories: { value: string; label: string; count: number }[] = [
    { value: 'All', label: 'All Products', count: allProducts.length },
    { value: 'Jersey', label: `Jerseys (${getProductsByCategory('Jersey').length})`, count: getProductsByCategory('Jersey').length },
    { value: 'Shorts', label: `Shorts (${getProductsByCategory('Shorts').length})`, count: getProductsByCategory('Shorts').length },
    { value: 'Trousers', label: `Trousers (${getProductsByCategory('Trousers').length})`, count: getProductsByCategory('Trousers').length },
    { value: 'Shirts', label: `Shirts (${getProductsByCategory('Shirts').length})`, count: getProductsByCategory('Shirts').length },
    { value: 'Slides', label: `Slides (${getProductsByCategory('Slides').length})`, count: getProductsByCategory('Slides').length },
    { value: 'Shoes', label: `Shoes (${getProductsByCategory('Shoes').length})`, count: getProductsByCategory('Shoes').length },
    { value: 'Watches', label: `Watches (${getProductsByCategory('Watches').length})`, count: getProductsByCategory('Watches').length },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Shop</h1>
            <p className="text-[#737373]">
              {q ? `Search results for "${q}"` : category && category !== 'All' ? categories.find(c => c.value === category)?.label : 'All products'}
              <span className="font-medium text-[#0a0a0a]"> · {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}</span>
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0" aria-label="Filters">
              <div className="sticky top-24 space-y-6">
                <div>
                  <h2 className="font-semibold mb-4">Categories</h2>
                  <nav>
                    <ul className="space-y-2" role="list">
                      {categories.map((cat) => (
                        <li key={cat.value}>
                          <Link
                            href={`/shop${cat.value === 'All' ? '' : `?category=${cat.value}`}`}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors block ${category === cat.value || (!category && cat.value === 'All') ? 'bg-[#0a0a0a] text-white' : 'text-[#737373] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]'}`}
                          >
                            <span className="flex items-center justify-between">
                              {cat.label}
                              <span className="text-xs font-medium opacity-70">{cat.count}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="p-4 bg-[#f5f5f5] rounded-lg">
                  <h3 className="font-semibold mb-2">Delivery</h3>
                  <p className="text-sm text-[#737373]">Contact WhatsApp for delivery price to your location</p>
                </div>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 mx-auto text-[#d4d4d4] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h2 className="text-xl font-medium mb-2">No products found</h2>
                  <p className="text-[#737373] mb-6">Try adjusting your search or filters.</p>
                  <a href="/shop" className="btn btn-primary">View All Products</a>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
                      <Link
                        href={currentPage > 1 ? `/shop${q ? `?q=${encodeURIComponent(q)}` : category ? `?category=${category}` : ''}&page=${currentPage - 1}` : '#'}
                        className={`btn btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed ${currentPage === 1 ? 'pointer-events-none opacity-50' : ''}`}
                        aria-label="Previous page"
                        aria-disabled={currentPage === 1}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </Link>

                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum: number;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        return (
                          <Link
                            key={pageNum}
                            href={`/shop${q ? `?q=${encodeURIComponent(q)}` : category ? `?category=${category}` : ''}&page=${pageNum}`}
                            className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors flex items-center justify-center ${currentPage === pageNum ? 'bg-[#0a0a0a] text-white' : 'text-[#737373] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]'}`}
                            aria-label={`Page ${pageNum}`}
                            aria-current={currentPage === pageNum ? 'page' : undefined}
                          >
                            {pageNum}
                          </Link>
                        );
                      })}

                      <Link
                        href={currentPage < totalPages ? `/shop${q ? `?q=${encodeURIComponent(q)}` : category ? `?category=${category}` : ''}&page=${currentPage + 1}` : '#'}
                        className={`btn btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed ${currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}`}
                        aria-label="Next page"
                        aria-disabled={currentPage === totalPages}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ProductCard({ product }: { product: typeof allProducts[0] }) {
  const { formatNaira, getVariantPrice } = require('@/lib/products');

  const pvPrice = product.variants ? getVariantPrice(product, 'PV') : product.basePrice || 0;
  const fanPrice = product.variants ? getVariantPrice(product, 'Fan') : product.basePrice || 0;
  const hasPV = product.variants && product.variants.PV && product.variants.PV.inStock && product.variants.PV.price > 0;
  const hasFan = product.variants && product.variants.Fan && product.variants.Fan.inStock && product.variants.Fan.price > 0;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white transition-all duration-300 hover:border-[#0a0a0a] hover:shadow-xl">
      <a href={`/product/${product.id}`} className="block" aria-label={`View ${product.name}`}>
        <div className="aspect-[3/4] bg-[#f5f5f5] relative overflow-hidden">
          {product.images[0] && (
            <img
              src={product.images[0]}
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          )}
          {(product.variants || product.basePrice) && (
            <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-[#0a0a0a]">
              {product.variants
                ? (hasPV && hasFan ? `PV ${formatNaira(pvPrice)} | Fan ${formatNaira(fanPrice)}` : hasFan ? `Fan ${formatNaira(fanPrice)}` : hasPV ? `PV ${formatNaira(pvPrice)}` : '')
                : formatNaira(product.basePrice)}
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs text-[#737373] uppercase tracking-wide mb-1">{product.team}</p>
          <h3 className="font-medium text-sm mb-2 line-clamp-1 group-hover:text-[#0a0a0a] transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2 flex-wrap">
            {product.variants ? (
              <>
                {hasPV && (
                  <div className="flex flex-col">
                    <span className="text-xs text-[#737373]">PV</span>
                    <span className="price text-lg font-bold">{formatNaira(pvPrice)}</span>
                  </div>
                )}
                {hasFan && (
                  <div className="flex flex-col ml-4">
                    <span className="text-xs text-[#737373]">Fan</span>
                    <span className="price text-lg font-bold">{formatNaira(fanPrice)}</span>
                  </div>
                )}
              </>
            ) : (
              <span className="price text-xl font-bold">{formatNaira(product.basePrice || 0)}</span>
            )}
          </div>
        </div>
      </a>
    </article>
  );
}