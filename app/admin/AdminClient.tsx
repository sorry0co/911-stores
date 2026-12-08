'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { formatNaira } from '@/lib/products';
import { getOrders, getUsers } from '@/context/CartContext';

const ADMIN_USER = 'yalal';
const ADMIN_PASS = '12345678';

export default function AdminClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  const [hydrated, setHydrated] = useState(false);
  const [orders, setOrders] = useState<Array<{id: string; customerName: string; customerPhone: string; customerEmail?: string; address: string; landmark?: string; notes?: string; items: Array<{productId: string; productName: string; variant?: string; size?: string; quantity: number; price: number; total: number}>; subtotal: number; status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered'; createdAt: string}>>([]);
  const [users, setUsers] = useState<Array<{id: string; name: string; email: string; phone: string; orders: number; totalSpent: number; joined: string}>>([]);

  useEffect(() => {
    setHydrated(true);
    const token = localStorage.getItem('admin_token');
    if (token === 'admin_logged_in') {
      setIsLoggedIn(true);
      refreshData();
    }
    if (searchParams.get('logout') === 'true') {
      localStorage.removeItem('admin_token');
      setIsLoggedIn(false);
      router.push('/admin');
    }
  }, [router, searchParams]);

  const refreshData = () => {
    setOrders(getOrders());
    setUsers(getUsers());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem('admin_token', 'admin_logged_in');
      setIsLoggedIn(true);
      setError('');
      refreshData();
    } else {
      setError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsLoggedIn(false);
    router.push('/admin?logout=true');
  };

  const handleStatusChange = (orderId: string, newStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered') => {
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    localStorage.setItem('911-stores-orders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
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

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main id="main-content" className="flex-1 pt-20 pb-16 flex items-center justify-center">
          <div className="container max-w-md">
            <div className="bg-white border border-[#e5e5e5] rounded-2xl p-8">
              <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
              {error && (
                <div className="mb-4 p-3 bg-[#fef2f2] border border-[#fecaca] rounded-xl text-sm text-[#dc2626] flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium mb-1">Username</label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input"
                    placeholder="Enter username"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input"
                    placeholder="Enter password"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full py-3">
                  Sign In
                </button>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const stats = [
    { label: 'Total Products', value: '200+', icon: '📦', color: 'bg-[#0a0a0a]' },
    { label: 'Total Orders', value: orders.length.toString(), icon: '📋', color: 'bg-[#16a34a]' },
    { label: 'Total Revenue', value: formatNaira(orders.reduce((sum, o) => sum + o.subtotal, 0)), icon: '💰', color: 'bg-[#dc2626]' },
    { label: 'Active Users', value: users.length.toString(), icon: '👥', color: 'bg-[#2563eb]' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1 pt-20 pb-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-[#737373]">Welcome back</p>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>

          <nav className="flex gap-1 mb-8 bg-[#f5f5f5] rounded-xl p-1" aria-label="Admin tabs">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'products', label: 'Products' },
              { key: 'orders', label: 'Orders' },
              { key: 'users', label: 'Users' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-white text-[#0a0a0a] shadow-sm'
                    : 'text-[#737373] hover:text-[#0a0a0a]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={stat.label} className="bg-white border border-[#e5e5e5] rounded-2xl p-6 hover:shadow-lg transition-shadow animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-sm text-[#737373]">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#e5e5e5] rounded-2xl">
                <div className="p-6 border-b border-[#e5e5e5] flex items-center justify-between">
                  <h2 className="text-lg font-bold">Recent Orders</h2>
                  <button onClick={() => setActiveTab('orders')} className="text-sm text-[#0a0a0a] hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#fafafa]">
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Order ID</th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Customer</th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Items</th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Total</th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-t border-[#f5f5f5] hover:bg-[#fafafa]">
                          <td className="px-6 py-4 font-mono text-sm">{order.id}</td>
                          <td className="px-6 py-4">{order.customerName}</td>
                          <td className="px-6 py-4">{order.items.length}</td>
                          <td className="px-6 py-4 font-medium">{formatNaira(order.subtotal)}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                              order.status === 'Delivered' ? 'bg-[#16a34a]/10 text-[#16a34a]' :
                              order.status === 'Shipped' ? 'bg-[#2563eb]/10 text-[#2563eb]' :
                              order.status === 'Processing' ? 'bg-[#f59e0b]/10 text-[#f59e0b]' :
                              'bg-[#dc2626]/10 text-[#dc2626]'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-[#737373]">{order.createdAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="bg-white border border-[#e5e5e5] rounded-2xl overflow-hidden animate-fade-in">
              <div className="p-6 border-b border-[#e5e5e5] flex items-center justify-between">
                <h2 className="text-lg font-bold">All Products</h2>
                <Link href="/shop" className="btn btn-secondary text-sm">View Shop</Link>
              </div>
              <div className="p-6 text-center text-[#737373]">
                Product management - use the shop to browse products. Admin product CRUD coming soon.
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white border border-[#e5e5e5] rounded-2xl overflow-hidden animate-fade-in">
              <div className="p-6 border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold">All Orders</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#fafafa]">
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Order ID</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Customer</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Phone</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Items</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Total</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-t border-[#f5f5f5] hover:bg-[#fafafa]">
                        <td className="px-6 py-4 font-mono text-sm">{order.id}</td>
                        <td className="px-6 py-4">{order.customerName}</td>
                        <td className="px-6 py-4">{order.customerPhone}</td>
                        <td className="px-6 py-4">{order.items.length}</td>
                        <td className="px-6 py-4 font-medium">{formatNaira(order.subtotal)}</td>
                        <td className="px-6 py-4">
                          <select
                            className="px-2 py-1 border border-[#e5e5e5] rounded text-sm bg-white"
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value as 'Pending' | 'Processing' | 'Shipped' | 'Delivered')}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-[#737373]">{order.createdAt}</td>
                        <td className="px-6 py-4">
                          <button className="text-sm text-[#0a0a0a] hover:text-[#737373]">View Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {orders.length === 0 && (
                <div className="p-12 text-center text-[#737373]">No orders yet</div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-white border border-[#e5e5e5] rounded-2xl overflow-hidden animate-fade-in">
              <div className="p-6 border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold">All Users</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#fafafa]">
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">ID</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Phone</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Orders</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Total Spent</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Joined</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-[#737373]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-t border-[#f5f5f5] hover:bg-[#fafafa]">
                        <td className="px-6 py-4 font-mono text-sm">{user.id}</td>
                        <td className="px-6 py-4">{user.name}</td>
                        <td className="px-6 py-4">{user.email || '-'}</td>
                        <td className="px-6 py-4">{user.phone}</td>
                        <td className="px-6 py-4">{user.orders}</td>
                        <td className="px-6 py-4 font-medium">{formatNaira(user.totalSpent)}</td>
                        <td className="px-6 py-4 text-[#737373]">{user.joined}</td>
                        <td className="px-6 py-4">
                          <button className="text-sm text-[#0a0a0a] hover:text-[#737373]">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {users.length === 0 && (
                <div className="p-12 text-center text-[#737373]">No users yet</div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}