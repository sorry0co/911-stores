import { Metadata } from 'next';
import Link from 'next/link';
import { allProducts, ProductCategory, getProductsByCategory, formatNaira } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Categories | 911 Stores',
  description: 'Browse jerseys, shorts, trousers, shirts, slides, shoes & watches.',
};

export default function CategoriesPage() {
  const categories: { value: ProductCategory | 'Jersey'; label: string; icon: React.ReactNode }[] = [
    { value: 'Jersey', label: 'Jerseys', icon: <JerseyIcon /> },
    { value: 'Shorts', label: 'Shorts', icon: <ShortsIcon /> },
    { value: 'Trousers', label: 'Trousers', icon: <TrousersIcon /> },
    { value: 'Shirts', label: 'Shirts', icon: <ShirtIcon /> },
    { value: 'Slides', label: 'Slides', icon: <SlidesIcon /> },
    { value: 'Shoes', label: 'Shoes', icon: <ShoesIcon /> },
    { value: 'Watches', label: 'Watches', icon: <WatchesIcon /> },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">Categories</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
            {categories.map((cat) => {
              const products = getProductsByCategory(cat.value);
              const count = products.length;

              return (
                <Link
                  key={cat.value}
                  href={`/shop?category=${cat.value}`}
                  className="group relative overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-[#0a0a0a] hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#f5f5f5] to-[#e5e5e5] rounded-xl flex items-center justify-center mb-4 group-hover:from-[#0a0a0a] group-hover:to-[#1a1a1a] group-hover:text-white transition-all duration-300">
                    {cat.icon}
                  </div>
                  <h2 className="text-lg font-semibold mb-1">{cat.label}</h2>
                  <p className="text-sm text-[#737373]">{count} product{count !== 1 ? 's' : ''}</p>
                  {cat.value === 'Jersey' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">PV ₦22k · Fan ₦15k</p>
                  )}
                  {cat.value === 'Shorts' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">Cargo ₦14k · Regular ₦7k</p>
                  )}
                  {cat.value === 'Shirts' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">All ₦17k</p>
                  )}
                  {cat.value === 'Slides' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">₦22k / ₦25k</p>
                  )}
                  {cat.value === 'Watches' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">All ₦38k</p>
                  )}
                  {cat.value === 'Shoes' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">Base + ₦4k</p>
                  )}
                  {cat.value === 'Trousers' && (
                    <p className="text-xs text-[#16a34a] font-medium mt-2">All ₦18k</p>
                  )}
                </Link>
              );
            })}
          </div>

          <section aria-labelledby="all-products-heading">
            <div className="flex items-center justify-between mb-8">
              <h2 id="all-products-heading" className="text-2xl font-bold tracking-tight">All Products</h2>
              <Link href="/shop" className="btn btn-secondary text-sm">View Full Shop</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts.slice(0, 12).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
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
      <Link href={`/product/${product.id}`} className="block" aria-label={`View ${product.name}`}>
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
      </Link>
    </article>
  );
}


function ShortsIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.5 14h-.79a2 2 0 01-1.96-2.24l-.08-1.78A2 2 0 1010.36 11H6.84a2 2 0 100 4h-.58a4 4 0 110-8h1.91l1.06 3.29a2 2 0 001.94 1.64h4.72a2 2 0 001.96-1.76l1.6-4.8a4 4 0 013.97-1.2h.26a4 4 0 013.97 1.2l1.6 4.8a2 2 0 001.95 1.76h.08a2 2 0 011.7 3.24l-.14 3.28a2 2 0 01-2.16 2H22v-4h-6.5z" />
    </svg>
  );
}

function TrousersIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 01-6.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
  );
}

function ShirtIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v2m0 0h6a2 2 0 012 2v10a4 4 0 01-4 4H7zm0 0h12a2 2 0 002-2v-2m-2 2h-4m0 0a2 2 0 110-4h4M7 17a4 4 0 118 0h-8z" />
    </svg>
  );
}

function SlidesIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18l4-4m0 0l2.14-2.14M6 18l-2-2m10 0l-4 4m0 0l-2.14 2.14M18 6l2 2m0 0l2.14 2.14M18 6l4-4m-4 4l2.14-2.14M6 6l4 4m0 0l2.14 2.14M6 6l-2 2m0 0l-2.14 2.14" />
    </svg>
  );
}

function ShoesIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18l4-4m0 0l2.14-2.14M6 18l-2-2m10 0l-4 4m0 0l-2.14 2.14M18 6l2 2m0 0l2.14 2.14M18 6l4-4m-4 4l2.14-2.14M6 6l4 4m0 0l2.14 2.14M6 6l-2 2m0 0l-2.14 2.14" />
    </svg>
  );
}

function WatchesIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 119.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  );
}

function JerseyIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v18M6 12h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v4a2 2 0 002 2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h8M8 14h8" />
    </svg>
  );
}