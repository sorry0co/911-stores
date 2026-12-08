import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WHATSAPP_NUMBERS, DELIVERY_CITIES, formatNaira, FREE_DELIVERY_THRESHOLD } from '@/lib/products';

export const metadata: Metadata = {
  title: 'About Us | 911 Stores',
  description: '911 Stores - Premium football accessories. Shorts, trousers, shirts, slides, shoes & watches. Delivery to Kaduna & Abuja.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">About 911 Stores</h1>

          <div className="prose prose-gray max-w-none text-[#737373] space-y-6 mb-16">
            <p>
              Welcome to <strong>911 Stores</strong> — your trusted source for premium football accessories in Nigeria.
              We specialize in bringing you quality shorts, trousers, shirts, slides, shoes & watches.
            </p>
            <p>
              Founded with a passion for football and a commitment to quality, we understand that gear isn't just clothing —
              it's identity, pride, and connection to the beautiful game. Whether you're wearing it on the pitch, in the stands,
              or on the streets, you deserve gear that looks and feels authentic.
            </p>
          </div>

          <section className="mb-16" aria-labelledby="why-heading">
            <h2 id="why-heading" className="text-2xl font-bold mb-8 tracking-tight">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <article className="p-6 bg-white border border-[#e5e5e5] rounded-2xl">
                <h3 className="font-semibold text-lg mb-2">Quality Products</h3>
                <p className="text-[#737373]">Premium fabrics, accurate details. Every item passes our quality check.</p>
              </article>
              <article className="p-6 bg-white border border-[#e5e5e5] rounded-2xl">
                <h3 className="font-semibold text-lg mb-2">Authentic Quality</h3>
                <p className="text-[#737373]">Premium fabrics, accurate details, authentic badges. Every item passes our quality check.</p>
              </article>
              <article className="p-6 bg-white border border-[#e5e5e5] rounded-2xl">
                <h3 className="font-semibold text-lg mb-2">Local Delivery</h3>
                <p className="text-[#737373]">Fast delivery to {DELIVERY_CITIES.join(', ')}. Free on orders over {formatNaira(FREE_DELIVERY_THRESHOLD)}.</p>
              </article>
              <article className="p-6 bg-white border border-[#e5e5e5] rounded-2xl">
                <h3 className="font-semibold text-lg mb-2">Easy Payment</h3>
                <p className="text-[#737373]">Moniepoint bank transfer. Confirm order on WhatsApp. No cards, no hassle.</p>
              </article>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="products-heading">
            <h2 id="products-heading" className="text-2xl font-bold mb-8 tracking-tight">What We Offer</h2>
            <ul className="space-y-4 text-[#737373]">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-[#0a0a0a]">Shorts:</strong> Cargo shorts (₦14,000), regular shorts (₦7,000).
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-[#0a0a0a]">Apparel:</strong> Shirts (₦7,500), trousers (₦7,500), slides (₦7,500).
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-[#0a0a0a]">Footwear & Watches:</strong> Shoes (₦7,500), watches (₦7,500).
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-[#0a0a0a]">Watches:</strong> Premium timepieces — all ₦38,000. Curren, IEKE, Poedagar collections.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-[#0a0a0a]">Sizes:</strong> XS–XXL for apparel, 39–45 for shoes. Select your size before adding to cart.
                </div>
              </li>
            </ul>
          </section>

          <section className="mb-16 p-8 bg-white border border-[#e5e5e5] rounded-2xl" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold mb-6 tracking-tight">Get in Touch</h2>
            <p className="text-[#737373] mb-6">For more information, questions, or custom orders, reach out to us on WhatsApp:</p>
            <div className="flex flex-wrap gap-4">
              {WHATSAPP_NUMBERS.map((num, i) => (
                <a
                  key={i}
                  href={`https://wa.me/234${num.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex items-center gap-2"
                >
                  <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                  </svg>
                  {num}
                </a>
              ))}
            </div>
          </section>

          <section aria-labelledby="delivery-heading">
            <h2 id="delivery-heading" className="text-2xl font-bold mb-6 tracking-tight">Delivery Areas</h2>
            <p className="text-[#737373] mb-4">We currently deliver to:</p>
            <ul className="grid sm:grid-cols-3 gap-4 text-[#737373]">
              {DELIVERY_CITIES.map(city => (
                <li key={city} className="flex items-center gap-2 p-3 bg-[#f5f5f5] rounded-xl">
                  <svg className="w-5 h-5 text-[#16a34a]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {city}
                </li>
              ))}
            </ul>
            <p className="text-[#737373] mt-6"><em>Expanding to more cities soon. Stay tuned!</em></p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}