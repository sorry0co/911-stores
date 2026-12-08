import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, allProducts, formatNaira, hasDiscount, getVariantPrice, getVariantOriginalPrice, ProductVariant, SIZES, SHOE_SIZES } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetailClient from './ProductDetailClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: 'Product Not Found | 911 Stores' };
  }

  return {
    title: `${product.name} | 911 Stores`,
    description: product.description || `Buy ${product.name}. PV & Fan versions available. Delivery to Kaduna & Abuja.`,
    openGraph: {
      title: product.name,
      description: product.description || '',
      images: product.images[0] ? [`https://911stores.com${product.images[0]}`] : [],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter(p => p.id !== id && (p.category === product.category || p.team === product.team))
    .slice(0, 4);

  const pvPrice = product.variants ? getVariantPrice(product, 'PV') : product.basePrice || 0;
  const fanPrice = product.variants ? getVariantPrice(product, 'Fan') : product.basePrice || 0;
  const pvOriginal = product.variants ? getVariantOriginalPrice(product, 'PV') : undefined;
  const showDiscount = product.variants && hasDiscount(product, 'PV');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <nav className="mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-[#737373]">
              <li><a href="/" className="hover:text-[#0a0a0a] transition-colors">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/shop" className="hover:text-[#0a0a0a] transition-colors">Shop</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#0a0a0a] font-medium truncate max-w-xs">{product.name}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-[#f5f5f5] rounded-lg overflow-hidden relative">
                {product.images[0] && (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {showDiscount && (
                  <span className="badge badge-discount absolute top-4 left-4 z-10">
                    -{Math.round(((pvOriginal! - pvPrice) / pvOriginal!) * 100)}%
                  </span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.slice(1).map((img, i) => (
                    <button
                      key={i}
                      className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-[#e5e5e5] hover:border-[#0a0a0a] transition-colors"
                      aria-label={`View image ${i + 2}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-[#737373] uppercase tracking-wide mb-2">{product.team}</p>
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{product.name}</h1>

              {product.variants ? (
                <>
                  <div className="space-y-6 mb-6">
                    <div className="p-4 bg-[#f5f5f5] rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Player Version (PV)</span>
                        {showDiscount && (
                          <span className="badge badge-discount text-xs">
                            Save {formatNaira(pvOriginal! - pvPrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold">{formatNaira(pvPrice)}</span>
                        {showDiscount && (
                          <span className="price-original text-xl">{formatNaira(pvOriginal!)}</span>
                        )}
                      </div>
                      <p className="text-xs text-[#737373] mt-1">Match-ready specs · Premium fabric · Authentic details</p>
                    </div>

                    <div className="p-4 border border-[#e5e5e5] rounded-lg">
                      <span className="font-semibold">Fan Version</span>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-2xl font-bold">{formatNaira(fanPrice)}</span>
                      </div>
                      <p className="text-xs text-[#737373] mt-1">Stadium replica · Comfortable fit · Great value</p>
                    </div>
                  </div>

                  <ProductDetailClient
                    product={product}
                    pvPrice={pvPrice}
                    fanPrice={fanPrice}
                    showDiscount={showDiscount}
                    pvOriginal={pvOriginal}
                  />
                </>
              ) : (
                <>
                  <div className="mb-6">
                    <span className="text-3xl font-bold">{formatNaira(product.basePrice || 0)}</span>
                  </div>
                  <ProductDetailClient
                    product={product}
                    pvPrice={pvPrice}
                    fanPrice={fanPrice}
                    showDiscount={showDiscount}
                    pvOriginal={pvOriginal}
                  />
                </>
              )}

              <div className="mt-8 pt-8 border-t border-[#e5e5e5] space-y-4">
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Delivery to Kaduna & Abuja</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <svg className="w-5 h-5 text-[#dc2626] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#dc2626]">Contact WhatsApp for delivery price</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Pay via Moniepoint transfer · Confirm on WhatsApp</span>
                </div>
              </div>
            </div>
          </div>

          {product.description && (
            <section className="mb-16" aria-labelledby="description-heading">
              <h2 id="description-heading" className="text-xl font-bold mb-4">Description</h2>
              <div className="prose prose-gray max-w-none text-[#737373]">
                <p>{product.description}</p>
              </div>
            </section>
          )}

          {relatedProducts.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-2xl font-bold mb-8">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ProductCard({ product }: { product: typeof allProducts[0] }) {
  const pvPrice = product.variants ? getVariantPrice(product, 'PV') : product.basePrice || 0;
  const fanPrice = product.variants ? getVariantPrice(product, 'Fan') : product.basePrice || 0;
  const pvOriginal = product.variants ? getVariantOriginalPrice(product, 'PV') : undefined;
  const showDiscount = product.variants && hasDiscount(product, 'PV');

  return (
    <article className="card overflow-hidden group">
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
          {showDiscount && (
            <span className="badge badge-discount absolute top-3 left-3 z-10">
              -{Math.round(((pvOriginal! - pvPrice) / pvOriginal!) * 100)}%
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs text-[#737373] uppercase tracking-wide mb-1">{product.team}</p>
          <h3 className="font-medium text-sm mb-2 line-clamp-1">{product.name}</h3>
          <div className="flex items-baseline gap-2 flex-wrap">
            {product.variants ? (
              <>
                <div className="flex flex-col">
                  <span className="text-xs text-[#737373]">PV</span>
                  <div className="flex items-baseline gap-1">
                    <span className="price">{formatNaira(pvPrice)}</span>
                    {showDiscount && <span className="price-original">{formatNaira(pvOriginal!)}</span>}
                  </div>
                </div>
                <div className="flex flex-col ml-4">
                  <span className="text-xs text-[#737373]">Fan</span>
                  <span className="price">{formatNaira(fanPrice)}</span>
                </div>
              </>
            ) : (
              <span className="price">{formatNaira(product.basePrice || 0)}</span>
            )}
          </div>
        </div>
      </a>
    </article>
  );
}