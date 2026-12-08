'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { getProductById, formatNaira, BANK_ACCOUNTS, WHATSAPP_NUMBERS } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  state: string;
  address: string;
  landmark: string;
  notes: string;
}

const initialForm: FormData = {
  fullName: '',
  phone: '',
  email: '',
  state: '',
  address: '',
  landmark: '',
  notes: '',
};

export default function CheckoutPage() {
  const { state, subtotal, clearCart, closeCart, placeOrder } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && state.items.length === 0) {
      router.push('/cart');
    }
  }, [hydrated, state.items.length, router]);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9]{11}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Enter a valid 11-digit Nigerian number';
    if (!formData.state) newErrors.state = 'Please select your state';
    if (!formData.address.trim()) newErrors.address = 'Delivery address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const orderData = {
        customerName: formData.fullName,
        customerPhone: formData.phone,
        customerEmail: formData.email || undefined,
        address: formData.address,
        landmark: formData.landmark || undefined,
        notes: formData.notes || undefined,
        items: state.items,
        subtotal,
      };

      placeOrder(orderData);

      const items = state.items.map(item => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const price = product.variants && item.variant
          ? product.variants[item.variant]?.price || 0
          : product.basePrice || 0;
        const variantLabel = product.variants && item.variant
          ? (item.variant === 'PV' ? 'PV' : 'Fan')
          : '';
        return {
          name: product.name,
          team: product.team,
          variant: variantLabel,
          size: item.selectedSize || 'N/A',
          quantity: item.quantity,
          price,
          total: price * item.quantity,
        };
      }).filter(Boolean);

      const total = subtotal;

      const orderSummary = `
*911 Stores - New Order*

*Customer Details:*
Name: ${formData.fullName}
Phone: ${formData.phone}
${formData.email ? `Email: ${formData.email}` : ''}
State: ${formData.state}
Address: ${formData.address}
${formData.landmark ? `Landmark: ${formData.landmark}` : ''}
${formData.notes ? `Notes: ${formData.notes}` : ''}

*Order Items:*
${items.map(item => `• ${item!.name} (${item!.team}) ${item!.variant ? `· ${item!.variant}` : ''} ${item!.size !== 'N/A' ? `· Size ${item!.size}` : ''} × ${item!.quantity} = ${formatNaira(item!.total)}`).join('\n')}

*Summary:*
Subtotal: ${formatNaira(subtotal)}
Delivery: Contact WhatsApp for price
*Total: ${formatNaira(total)} + Delivery*

*Payment:*
Please transfer to:
${BANK_ACCOUNTS[0].accountNumber} (${BANK_ACCOUNTS[0].bank}) - ${BANK_ACCOUNTS[0].name}

After payment, send receipt to this WhatsApp chat.
      `.trim();

      const whatsappUrl = `https://wa.me/234${WHATSAPP_NUMBERS[0].slice(1)}?text=${encodeURIComponent(orderSummary)}`;

      closeCart();
      window.open(whatsappUrl, '_blank');
      router.push('/order-success');
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
          <div className="animate-fade-in">Loading...</div>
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
          <div className="text-center">
            <p className="text-[#737373]">Your cart is empty.</p>
            <a href="/cart" className="btn btn-primary mt-4">Back to Cart</a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const total = subtotal;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                <section className="bg-white border border-[#e5e5e5] rounded-2xl p-6 space-y-6">
                  <h2 className="text-lg font-bold">Contact Information</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium mb-1">Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`input ${errors.fullName ? 'border-[#dc2626]' : ''}`}
                        placeholder="John Doe"
                        required
                      />
                      {errors.fullName && <p className="text-xs text-[#dc2626] mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone Number *</label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`input ${errors.phone ? 'border-[#dc2626]' : ''}`}
                        placeholder="08012345678"
                        required
                      />
                      {errors.phone && <p className="text-xs text-[#dc2626] mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1">Email (Optional)</label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </section>

                <section className="bg-white border border-[#e5e5e5] rounded-2xl p-6 space-y-6">
                  <h2 className="text-lg font-bold">Delivery Address</h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium mb-1">State *</label>
                      <select
                        id="state"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className={`input ${errors.state ? 'border-[#dc2626]' : ''}`}
                        required
                      >
                        <option value="">Select State</option>
                        <option value="Kaduna">Kaduna</option>
                        <option value="Abuja">Abuja (FCT)</option>
                      </select>
                      {errors.state && <p className="text-xs text-[#dc2626] mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label htmlFor="address" className="block text-sm font-medium mb-1">Detailed Address *</label>
                      <textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className={`input ${errors.address ? 'border-[#dc2626]' : ''} min-h-[100px] resize-y`}
                        placeholder="House number, street, area..."
                        required
                      />
                      {errors.address && <p className="text-xs text-[#dc2626] mt-1">{errors.address}</p>}
                    </div>
                    <div>
                      <label htmlFor="landmark" className="block text-sm font-medium mb-1">Landmark (Optional)</label>
                      <input
                        id="landmark"
                        type="text"
                        value={formData.landmark}
                        onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                        className="input"
                        placeholder="Nearest bus stop, popular building, etc."
                      />
                    </div>
                  </div>
                  <p className="text-xs text-[#a3a3a3]">Delivery to Kaduna & Abuja only. Contact WhatsApp for exact price.</p>
                </section>

                <section className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
                  <label htmlFor="notes" className="block text-sm font-medium mb-1">Order Notes (Optional)</label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="input min-h-[80px] resize-y"
                    placeholder="Special instructions, preferred delivery time, etc."
                  />
                </section>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full py-4 text-base font-semibold disabled:opacity-50"
                >
                  {submitting ? 'Processing...' : 'Place Order & Continue to WhatsApp'}
                </button>

                <p className="text-xs text-[#a3a3a3] text-center">
                  By placing this order, you agree to pay via Moniepoint transfer and send the receipt on WhatsApp.
                </p>
              </form>
            </div>

            <div className="lg:col-span-1">
              <aside className="sticky top-24 space-y-6">
                <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6 space-y-4">
                  <h2 className="text-lg font-bold">Order Summary</h2>

                  <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                    {state.items.map((item, index) => {
                      const product = getProductById(item.productId);
                      if (!product) return null;
                      const price = product.variants && item.variant
                        ? product.variants[item.variant]?.price || 0
                        : product.basePrice || 0;
                      const variantLabel = product.variants && item.variant
                        ? (item.variant === 'PV' ? 'PV' : 'Fan')
                        : '';

                      return (
                        <div key={`${item.productId}-${item.variant}-${item.selectedSize}-${index}`} className="flex gap-3">
                          {product.images[0] && (
                            <img src={product.images[0]} alt="" className="w-16 h-16 object-cover rounded flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-xs text-[#737373]">{product.team} {variantLabel && `· ${variantLabel}`} {item.selectedSize && `· Size ${item.selectedSize}`}</p>
                            <p className="text-sm font-medium">{formatNaira(price)} × {item.quantity}</p>
                          </div>
                          <span className="font-medium text-right whitespace-nowrap">{formatNaira(price * item.quantity)}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-[#e5e5e5] pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#737373]">Subtotal</span>
                      <span>{formatNaira(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#737373]">Delivery</span>
                      <span className="text-[#dc2626]">Contact WhatsApp for price</span>
                    </div>
                    <p className="text-xs text-[#a3a3a3]">Chat us on WhatsApp for exact quote</p>
                    <div className="flex justify-between text-lg font-bold border-t border-[#e5e5e5] pt-3">
                      <span>Subtotal</span>
                      <span>{formatNaira(total)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f5f5f5] rounded-2xl p-6 space-y-4">
                  <h3 className="font-semibold">Payment Instructions</h3>
                  <div className="space-y-3 text-sm text-[#737373]">
                    <p>Transfer to:</p>
                    <div className="bg-white p-4 rounded-lg border border-[#e5e5e5]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-lg font-bold">{BANK_ACCOUNTS[0].accountNumber}</span>
                        <span className="text-xs text-[#a3a3a3]">{BANK_ACCOUNTS[0].bank}</span>
                      </div>
                      <div className="text-sm font-bold text-[#0a0a0a] mt-2">{BANK_ACCOUNTS[0].name}</div>
                    </div>
                    <p className="pt-2 border-t border-[#e5e5e5]">After payment, you'll be redirected to WhatsApp to send your receipt.</p>
                  </div>
                </div>

                <div className="bg-[#f5f5f5] rounded-2xl p-6">
                  <h3 className="font-semibold mb-3">Need Help?</h3>
                  <a href={`https://wa.me/234${WHATSAPP_NUMBERS[0].slice(1)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#0a0a0a] hover:text-[#737373] transition-colors">
                    <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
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