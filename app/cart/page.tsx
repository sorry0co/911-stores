'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { getProductById, formatNaira, FREE_DELIVERY_THRESHOLD } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CartPage() {
  const { state, removeItem, updateQuantity, clearCart, itemCount, subtotal, closeCart } = useCart();
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [showSizeError, setShowSizeError] = useState<string | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const total = subtotal; // Delivery is determined at checkout via WhatsApp

  // Check for items without size selection
  const itemsWithoutSize = state.items.filter(item => {
    const product = getProductById(item.productId);
    if (!product) return false;
    const sizes = product.category === 'Shoes' ? ['39', '40', '41', '42', '43', '44', '45'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    return sizes.length > 0 && !item.selectedSize;
  });

  const hasSizeError = itemsWithoutSize.length > 0;

  const handleProceedToCheckout = () => {
    if (hasSizeError) {
      setShowSizeError(itemsWithoutSize[0].productId);
      return;
    }
    router.push('/checkout');
  };

  if (!hydrated) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
          <div className="animate-fade-in">Loading cart...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (state.items.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <svg className="w-24 h-24 mx-auto text-[#d4d4d4] mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v18a2 2 0 002 2h12a2 2 0 002-2v-4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h1 className="text-2xl font-bold mb-3">Your Cart is Empty</h1>
            <p className="text-[#737373] mb-8">Looks like you haven't added any items yet.</p>
            <Link href="/shop" className="btn btn-primary w-full sm:w-auto">Start Shopping</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">Shopping Cart</h1>

          {hasSizeError && (
            <div className="mb-6 bg-[#fef2f2] border border-[#fecaca] rounded-xl animate-shake" role="alert">
              <div className="p-4 flex items-center gap-3">
                <svg className="w-5 h-5 text-[#dc2626] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#dc2626]">Size Required</p>
                  <p className="text-sm text-[#991b1b] mt-1">
                    {itemsWithoutSize.length === 1
                      ? 'Select a size for this item before checkout.'
                      : `Select sizes for ${itemsWithoutSize.length} items before checkout.`}
                  </p>
                </div>
                <button
                  onClick={() => setShowSizeError(itemsWithoutSize[0].productId)}
                  className="text-sm font-medium text-[#dc2626] hover:underline"
                >
                  Fix Now
                </button>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white border border-[#e5e5e5] rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full" role="table">
                    <thead>
                      <tr className="border-b border-[#e5e5e5] bg-[#fafafa]">
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#737373]">Product</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#737373]">Version</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#737373]">Size</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-[#737373]">Price</th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-[#737373]">Qty</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-[#737373]">Total</th>
                        <th className="px-4 py-3 text-right"><span className="visually-hidden">Remove</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.items.map((item, index) => {
                        const product = getProductById(item.productId);
                        if (!product) return null;

                        const price = product.variants && item.variant
                          ? product.variants[item.variant]?.price || 0
                          : product.basePrice || 0;

                        const variantLabel = product.variants && item.variant
                          ? (item.variant === 'PV' ? 'Player Version' : 'Fan Version')
                          : '';

                        const sizes = product.category === 'Shoes' ? ['39', '40', '41', '42', '43', '44', '45'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
                        const needsSize = sizes.length > 0 && !item.selectedSize;
                        const isCurrentError = showSizeError === item.productId;

                        return (
                          <tr key={`${item.productId}-${item.variant}-${item.selectedSize}-${index}`} className={`border-b border-[#f5f5f5] ${isCurrentError ? 'bg-[#fef2f2]' : ''}`}>
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-4">
                                {product.images[0] && (
                                  <img
                                    src={product.images[0]}
                                    alt=""
                                    className="w-16 h-16 object-cover rounded"
                                  />
                                )}
                                <div>
                                  <p className="font-medium">{product.name}</p>
                                  <p className="text-xs text-[#737373]">{product.team}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              {variantLabel && <span className="text-sm text-[#737373]">{variantLabel}</span>}
                            </td>
                            <td className="px-4 py-4">
                              {item.selectedSize ? (
                                <span className="inline-block px-2 py-1 text-xs bg-[#f5f5f5] rounded">{item.selectedSize}</span>
                              ) : (
                                <span className="text-[#dc2626] text-sm font-medium flex items-center gap-1">
                                  Select Size
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-4 text-right font-medium">{formatNaira(price)}</td>
                            <td className="px-4 py-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.productId, item.variant, item.selectedSize, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="w-8 h-8 flex items-center justify-center border border-[#e5e5e5] rounded hover:bg-[#f5f5f5] disabled:opacity-50 disabled:cursor-not-allowed"
                                  aria-label="Decrease quantity"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                                </button>
                                <span className="font-medium w-8 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.productId, item.variant, item.selectedSize, item.quantity + 1)}
                                  className="w-8 h-8 flex items-center justify-center border border-[#e5e5e5] rounded hover:bg-[#f5f5f5]"
                                  aria-label="Increase quantity"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                </button>
                              </div>
                            </td>
                            <td className="px-4 py-4 text-right font-semibold">{formatNaira(price * item.quantity)}</td>
                            <td className="px-4 py-4 text-right">
                              <button
                                onClick={() => removeItem(item.productId, item.variant, item.selectedSize)}
                                className="text-[#dc2626] hover:text-[#b91c1c] text-sm font-medium"
                                aria-label={`Remove ${product.name}`}
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border-t border-[#e5e5e5] flex justify-between">
                  <button
                    onClick={clearCart}
                    className="text-sm text-[#dc2626] hover:text-[#b91c1c] font-medium"
                  >
                    Clear Cart
                  </button>
                  <Link href="/shop" className="btn btn-secondary text-sm">Continue Shopping</Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <aside className="sticky top-24">
                <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6 space-y-4">
                  <h2 className="text-lg font-bold">Order Summary</h2>

                  <div className="space-y-3 border-t border-[#e5e5e5] pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#737373]">Subtotal ({itemCount} items)</span>
                      <span className="font-medium">{formatNaira(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#737373]">Delivery</span>
                      <span className="font-medium text-[#dc2626]">Contact WhatsApp for price</span>
                    </div>
                    <p className="text-xs text-[#a3a3a3]">Delivery price varies by location. Chat us on WhatsApp for exact quote.</p>
                    <div className="flex justify-between text-lg font-bold border-t border-[#e5e5e5] pt-4">
                      <span>Subtotal</span>
                      <span>{formatNaira(total)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleProceedToCheckout}
                    className="btn btn-primary w-full py-4 text-base font-semibold"
                    disabled={hasSizeError}
                  >
                    {hasSizeError ? 'Select Sizes First' : 'Proceed to Checkout'}
                  </button>

                  <p className="text-xs text-[#a3a3a3] text-center">
                    Pay via Moniepoint transfer · Confirm on WhatsApp
                  </p>

                  <div className="border-t border-[#e5e5e5] pt-4 space-y-3">
                    <h3 className="text-sm font-semibold">Payment Details</h3>
                    <div className="text-xs text-[#737373] space-y-1 font-mono">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-base font-bold text-[#0a0a0a]">5300185126</span>
                        <span className="text-xs text-[#a3a3a3]">Moniepoint</span>
                      </div>
                      <div className="mt-2 font-bold text-lg text-[#0a0a0a]">IMRAN AMINU</div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}