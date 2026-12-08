import { Suspense } from 'react';
import AdminClient from './AdminClient';

export default function AdminPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#e5e5e5]">
          <nav className="container" aria-label="Main navigation">
            <div className="flex items-center justify-between h-16">
              <span className="font-black text-2xl tracking-tighter text-[#0a0a0a]">911</span>
            </div>
          </nav>
        </div>
        <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
          <div className="animate-fade-in">Loading...</div>
        </main>
      </div>
    }>
      <AdminClient />
    </Suspense>
  );
}