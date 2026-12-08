import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WHATSAPP_NUMBERS, BANK_ACCOUNTS } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Order Placed | 911 Stores',
  description: 'Your order has been placed successfully. Complete payment and send receipt via WhatsApp.',
};

export default function OrderSuccessPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
        <div className="container max-w-2xl text-center px-4">
          <div className="animate-slide-up">
            <div className="w-24 h-24 mx-auto mb-8 bg-[#16a34a] rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">Order Placed Successfully!</h1>
            <p className="text-lg text-[#737373] mb-10">
              Thank you for shopping with 911 Stores. Your order details have been sent to WhatsApp.
            </p>

            <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6 md:p-8 text-left mb-10">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                </svg>
                Next Steps
              </h2>
              <ol className="space-y-4 text-sm text-[#737373]">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0a0a0a] text-white text-xs font-bold flex items-center justify-center">1</span>
                  <div>
                    <p className="font-medium text-[#0a0a0a]">Transfer payment</p>
                    <p>Send to the Moniepoint account below</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0a0a0a] text-white text-xs font-bold flex items-center justify-center">2</span>
                  <div>
                    <p className="font-medium text-[#0a0a0a]">Send receipt on WhatsApp</p>
                    <p>Your order summary is already in the chat — just attach the receipt</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0a0a0a] text-white text-xs font-bold flex items-center justify-center">3</span>
                  <div>
                    <p className="font-medium text-[#0a0a0a]">Order confirmed</p>
                    <p>We'll confirm and process your delivery</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="bg-[#f5f5f5] rounded-2xl p-6 mb-10">
              <h3 className="font-semibold mb-4">Payment Account (Moniepoint)</h3>
              <div className="space-y-3">
                {BANK_ACCOUNTS.map((acc, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-[#e5e5e5]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-lg font-bold text-[#0a0a0a]">{acc.accountNumber}</span>
                      <span className="text-sm text-[#737373]">{acc.bank}</span>
                    </div>
                    <div className="font-bold text-lg text-[#0a0a0a] mt-1">{acc.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`https://wa.me/234${WHATSAPP_NUMBERS[0].slice(1)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                </svg>
                Open WhatsApp Chat
              </a>
              <Link href="/shop" className="btn btn-secondary w-full sm:w-auto">Continue Shopping</Link>
            </div>

            <p className="text-xs text-[#a3a3a3] mt-8">
              For more information, DM us on WhatsApp: {WHATSAPP_NUMBERS[0]} or {WHATSAPP_NUMBERS[1]}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}