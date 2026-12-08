import Link from 'next/link';
import { allProducts, formatNaira, FREE_DELIVERY_THRESHOLD } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function HomePage() {
  const featuredProducts = allProducts.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20">
        <section className="relative h-[70vh] min-h-[500px] max-h-[700px] flex items-center" aria-labelledby="hero-heading">
          <div className="container">
            <div className="max-w-3xl animate-slide-up">
              <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                Premium Football Accessories
              </h1>
              <p className="text-lg md:text-xl text-[#737373] mb-8 max-w-2xl">
                Shorts, trousers, shirts, slides, shoes & watches.
                Delivery to Kaduna & Abuja. Free delivery over {formatNaira(FREE_DELIVERY_THRESHOLD)}.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="btn btn-primary text-base px-6 py-3">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#fafafa] to-transparent pointer-events-none" aria-hidden="true" />
        </section>

        <section className="py-16 md:py-24" aria-labelledby="features-heading">
          <div className="container">
            <h2 id="features-heading" className="visually-hidden">Why choose 911 Stores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <article className="text-center p-6">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#0a0a0a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">PV & Fan Versions</h3>
                <p className="text-[#737373] text-sm">Player Version ₦22,000 · Fan Version ₦15,000</p>
              </article>
              <article className="text-center p-6">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#0a0a0a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">Fast Local Delivery</h3>
                <p className="text-[#737373] text-sm">Kaduna & Abuja. Free over {formatNaira(FREE_DELIVERY_THRESHOLD)}.</p>
              </article>
              <article className="text-center p-6">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#0a0a0a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
                <p className="text-[#737373] text-sm">Moniepoint bank transfer. WhatsApp confirmation.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white" aria-labelledby="featured-heading">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <h2 id="featured-heading" className="text-2xl md:text-3xl font-bold tracking-tight">Featured Products</h2>
              <Link href="/shop" className="text-sm font-medium text-[#0a0a0a] hover:text-[#737373] transition-colors flex items-center gap-1">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>


        <section className="py-16 md:py-24 bg-white" aria-labelledby="cta-heading">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <h2 id="cta-heading" className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">Ready to Order?</h2>
              <p className="text-[#737373] mb-8">
                Browse our collection, add to cart, and checkout via WhatsApp.
                For more information, DM us on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop" className="btn btn-primary text-base px-6 py-3">
                  Start Shopping
                </Link>
                <a href={`https://wa.me/2348101454524`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-base px-6 py-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { Product } from '@/lib/products';

function ProductCard({ product }: { product: Product }) {
  const { formatNaira, hasDiscount, getVariantPrice, getVariantOriginalPrice } = require('@/lib/products');

  const pvPrice = product.variants ? getVariantPrice(product, 'PV') : product.basePrice || 0;
  const fanPrice = product.variants ? getVariantPrice(product, 'Fan') : product.basePrice || 0;
  const pvOriginal = product.variants ? getVariantOriginalPrice(product, 'PV') : undefined;

  const hasPV = product.variants && product.variants.PV && product.variants.PV.inStock && product.variants.PV.price > 0;
  const hasFan = product.variants && product.variants.Fan && product.variants.Fan.inStock && product.variants.Fan.price > 0;

  const showDiscount = product.variants && hasDiscount(product, 'PV');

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
          {showDiscount && (
            <span className="badge badge-discount absolute top-3 left-3 z-10">
              -{Math.round(((pvOriginal! - pvPrice) / pvOriginal!) * 100)}%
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
                    <div className="flex items-baseline gap-1">
                      <span className="price text-lg font-bold">{formatNaira(pvPrice)}</span>
                      {showDiscount && <span className="price-original text-sm">{formatNaira(pvOriginal!)}</span>}
                    </div>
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