'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { BANK_ACCOUNTS, WHATSAPP_NUMBERS, DELIVERY_CITIES, FREE_DELIVERY_THRESHOLD, formatNaira } from '@/lib/products';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-8" role="contentinfo">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="911 Stores Home">
              <svg className="w-10 h-10 text-white" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="6" fill="white"/>
                <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="bold" fill="#0a0a0a">911</text>
              </svg>
              <span className="font-bold text-xl tracking-tight">911 Stores</span>
            </Link>
            <p className="text-[#a3a3a3] text-sm leading-relaxed mb-6 max-w-xs">
              Premium football jerseys & accessories. Player Version & Fan Version available. Authentic quality, fair prices.
            </p>
            <div className="flex items-center gap-3 text-sm text-[#a3a3a3]">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 2 16.09 5.77 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
                Kaduna, Abuja
              </span>
            </div>
          </div>

          <nav aria-label="Shop links">
            <h3 className="font-semibold text-base mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-[#a3a3a3]">
              <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=Jersey" className="hover:text-white transition-colors">Jerseys (PV & Fan)</Link></li>
              <li><Link href="/shop?category=Shorts" className="hover:text-white transition-colors">Shorts</Link></li>
              <li><Link href="/shop?category=Trousers" className="hover:text-white transition-colors">Trousers</Link></li>
              <li><Link href="/shop?category=Shirts" className="hover:text-white transition-colors">Shirts</Link></li>
              <li><Link href="/shop?category=Slides" className="hover:text-white transition-colors">Slides</Link></li>
              <li><Link href="/shop?category=Shoes" className="hover:text-white transition-colors">Shoes</Link></li>
              <li><Link href="/shop?category=Watches" className="hover:text-white transition-colors">Watches</Link></li>
            </ul>
          </nav>

          <nav aria-label="Support links">
            <h3 className="font-semibold text-base mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-[#a3a3a3]">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/categories" className="hover:text-white transition-colors">Categories</Link></li>
              <li>
                <a href={`https://wa.me/234${WHATSAPP_NUMBERS[0].slice(1)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                  </svg>
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold text-base mb-4">Payment & Delivery</h3>
            <div className="space-y-4 text-sm text-[#a3a3a3]">
              <div>
                <h4 className="font-medium text-white mb-2">Bank Account (Moniepoint)</h4>
                <div className="bg-[#1a1a1a] px-4 py-3 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-white">{BANK_ACCOUNTS[0].accountNumber}</span>
                    <span className="text-xs text-[#737373]">{BANK_ACCOUNTS[0].bank}</span>
                  </div>
                  <div className="font-bold text-lg text-white mt-2">{BANK_ACCOUNTS[0].name}</div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Delivery</h4>
                <p className="text-xs text-[#a3a3a3]">Delivery to Kaduna & Abuja only. Contact WhatsApp for price.</p>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">WhatsApp Orders</h4>
                <ul className="space-y-1">
                  {WHATSAPP_NUMBERS.map((num, i) => (
                    <li key={i}>
                      <a href={`https://wa.me/234${num.slice(1)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-1.137-.058 9.86 9.86 0 01-4.518 3.733A9.875 9.875 0 01.52 15.286a9.875 9.875 0 015.053-8.945 9.872 9.872 0 019.786 3.305c.305.33.537.623.681.912a3.203 3.203 0 01.681 1.224v.083c0 .405-.08.805-.212 1.174a9.867 9.867 0 01-2.627 3.432 3.29 3.29 0 01-1.584.421c-.158 0-.317-.013-.475-.038l-.053-.01A3.22 3.22 0 0112.05 21.786z" />
                        </svg>
                        {num}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#262626] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#737373]">
            &copy; {currentYear} 911 Stores. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#737373]">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}