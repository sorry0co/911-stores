'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WHATSAPP_NUMBERS, BANK_ACCOUNTS, DELIVERY_CITIES } from '@/lib/products';

export default function ContactClient() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">Contact Us</h1>

          <div className="prose prose-gray max-w-none text-[#737373] mb-12">
            <p>We'd love to hear from you. Whether you have questions about products, need help with an order, or want to inquire about bulk purchases — reach out on WhatsApp for the fastest response.</p>
          </div>

          <section className="mb-12" aria-labelledby="whatsapp-heading">
            <h2 id="whatsapp-heading" className="text-2xl font-bold mb-6 tracking-tight">WhatsApp Support</h2>
            <div className="space-y-4">
              {WHATSAPP_NUMBERS.map((num, i) => (
                <a
                  key={i}
                  href={`https://wa.me/234${num.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#e5e5e5] rounded-2xl hover:border-[#0a0a0a] transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a0a0a]">Chat on WhatsApp</p>
                    <p className="text-sm text-[#737373]">{num} {i === 0 ? '(Primary)' : '(Secondary)'}</p>
                  </div>
                  <svg className="ml-auto w-5 h-5 text-[#a3a3a3] group-hover:text-[#0a0a0a] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
            <p className="text-sm text-[#a3a3a3] mt-4">Available daily 9 AM – 9 PM. We typically respond within minutes.</p>
          </section>

          <section className="mb-12" aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="text-2xl font-bold mb-6 tracking-tight">Payment Account</h2>
            <p className="text-[#737373] mb-4">Transfer to the Moniepoint account below. After payment, send receipt on WhatsApp with your order details.</p>
            <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6">
              {BANK_ACCOUNTS.map((acc, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xl font-bold text-[#0a0a0a]">{acc.accountNumber}</span>
                    <span className="px-2 py-1 text-xs bg-[#f5f5f5] rounded">{acc.bank}</span>
                  </div>
                  <p className="font-bold text-lg text-[#0a0a0a]">{acc.name}</p>
                  <button
                    onClick={() => navigator.clipboard.writeText(acc.accountNumber)}
                    className="mt-3 text-sm text-[#0a0a0a] hover:text-[#737373] flex items-center gap-1 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copy Account Number
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12" aria-labelledby="delivery-heading">
            <h2 id="delivery-heading" className="text-2xl font-bold mb-6 tracking-tight">Delivery Information</h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {DELIVERY_CITIES.map(city => (
                <div key={city} className="bg-white border border-[#e5e5e5] rounded-2xl p-4 text-center">
                  <svg className="w-8 h-8 mx-auto text-[#16a34a] mb-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="font-semibold">{city}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#a3a3a3]"><em>Expanding to more cities soon. Stay tuned!</em></p>
          </section>

          <section className="mb-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold mb-6 tracking-tight">Quick Answers</h2>
            <dl className="space-y-6">
              <div>
                <dt className="font-semibold text-[#0a0a0a]">What's the difference between PV and Fan versions?</dt>
                <dd className="text-[#737373] mt-1">PV (Player Version) is the match-ready spec with premium fabric, authentic details, and tighter fit — ₦22,000. Fan Version is the stadium replica with comfortable fit for everyday wear — ₦15,000.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0a0a0a]">How do I know my size?</dt>
                <dd className="text-[#737373] mt-1">Select your size (XS–XXL for apparel, 39–45 for shoes) on the product page before adding to cart. If unsure, message us on WhatsApp with your measurements and we'll help.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0a0a0a]">How long does delivery take?</dt>
                <dd className="text-[#737373] mt-1">Typically 1–3 business days within Kaduna and Abuja after payment confirmation.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0a0a0a]">Can I return or exchange?</dt>
                <dd className="text-[#737373] mt-1">Yes, within 7 days if unworn with tags. Contact us on WhatsApp to initiate. Size exchanges are free; returns may have a restocking fee.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0a0a0a]">Do you sell authentic jerseys?</dt>
                <dd className="text-[#737373] mt-1">Yes. We source high-quality replicas with accurate badges, fabrics, and details. Every item passes our quality check before shipping.</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="visit-heading">
            <h2 id="visit-heading" className="text-2xl font-bold mb-6 tracking-tight">Visit Our Store</h2>
            <p className="text-[#737373]">We're primarily an online store with local delivery. For in-person pickup or bulk orders, message us on WhatsApp to arrange.</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}