'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import {
  Lock, User, LogIn, LogOut, Home, Package, MessageSquare,
  FileText, BarChart3, Bell,
} from 'lucide-react';
import type { Product } from '@/types/product';
import ProductList from '@/components/admin/ProductList';
import ProductEditor from '@/components/admin/ProductEditor';
import InquiryList from '@/components/admin/InquiryList';
import PageContentEditor from '@/components/admin/PageContentEditor';
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard';
import NotificationConfig from '@/components/admin/NotificationConfig';

interface Inquiry {
  id: string; name: string; company: string; email: string;
  phone: string; subject: string; message: string; createdAt: string; status: string;
}

const emptyProduct: Product = {
  id: '', name: '', nameZh: '', category: 'plc', brand: '', model: '',
  specs: [{ label: '', labelZh: '', value: '' }],
  features: [''], featuresZh: [''],
  description: '', descriptionZh: '', image: '',
  inStock: true, hot: false,
};

type Tab = 'products' | 'inquiries' | 'page_content' | 'analytics' | 'notifications';

const tabs: { key: Tab; icon: React.ElementType; label: string; labelZh: string }[] = [
  { key: 'products', icon: Package, label: 'Products', labelZh: '产品管理' },
  { key: 'inquiries', icon: MessageSquare, label: 'Inquiries', labelZh: '客户咨询' },
  { key: 'page_content', icon: FileText, label: 'Page Content', labelZh: '页面内容' },
  { key: 'analytics', icon: BarChart3, label: 'Analytics', labelZh: '数据分析' },
  { key: 'notifications', icon: Bell, label: 'Notifications', labelZh: '通知推送' },
];

export default function AdminPage() {
  const locale = useLocale();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('products');

  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);

  const getToken = () => sessionStorage.getItem('admin_token') || '';

  useEffect(() => {
    if (sessionStorage.getItem('admin_token')) setIsLoggedIn(true);
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/products', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (res.ok) setProducts(await res.json());
    } catch { /* ignore */ }
  }, []);

  const fetchInquiries = useCallback(async () => {
    setInquiriesLoading(true);
    try {
      const res = await fetch('/api/admin', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (res.ok) setInquiries(await res.json());
    } catch { setInquiries([]); }
    finally { setInquiriesLoading(false); }
  }, []);

  useEffect(() => {
    if (isLoggedIn) { fetchProducts(); fetchInquiries(); }
  }, [isLoggedIn, fetchProducts, fetchInquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', username, password }),
      });
      const data = await res.json();
      if (data.success) {
        sessionStorage.setItem('admin_token', data.token);
        setIsLoggedIn(true);
      } else {
        setError(locale === 'zh' ? '用户名或密码错误' : 'Invalid credentials');
      }
    } catch { setError(locale === 'zh' ? '登录失败' : 'Login failed'); }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    setIsLoggedIn(false);
  };

  // Product CRUD
  const handleAdd = () => {
    setEditingProduct({ ...emptyProduct });
    setIsAdding(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct({ ...product, specs: [...product.specs], features: [...product.features], featuresZh: [...product.featuresZh] });
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingProduct(null); setIsAdding(false);
  };

  const handleSave = async () => {
    if (!editingProduct) return;
    setSaving(true);
    try {
      const url = '/api/admin/products';
      const method = isAdding ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(editingProduct),
      });
      if (res.ok) {
        setEditingProduct(null); setIsAdding(false);
        fetchProducts();
      }
    } catch { /* ignore */ }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (res.ok) fetchProducts();
    } catch { /* ignore */ }
  };

  const handleChangeProduct = (product: Product) => setEditingProduct(product);

  // Login form
  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-industrial-950 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-teal flex items-center justify-center mx-auto mb-4">
              <Lock size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">{locale === 'zh' ? '管理员登录' : 'Admin Login'}</h1>
          </div>
          <form onSubmit={handleLogin} className="gradient-card rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-industrial-300 mb-1.5">{locale === 'zh' ? '用户名' : 'Username'}</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-500" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" required />
              </div>
            </div>
            <div>
              <label className="block text-sm text-industrial-300 mb-1.5">{locale === 'zh' ? '密码' : 'Password'}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-500" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" required />
              </div>
            </div>
            {error && <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}
            <button type="submit" className="w-full py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-teal text-white font-medium hover:shadow-lg hover:shadow-accent-cyan/25 transition-all flex items-center justify-center gap-2">
              <LogIn size={18} />{locale === 'zh' ? '登录' : 'Login'}
            </button>
          </form>
          <Link href={`/${locale}`} className="flex items-center justify-center gap-2 mt-4 text-industrial-400 hover:text-white text-sm transition-colors">
            <Home size={14} />{locale === 'zh' ? '返回首页' : 'Back to Home'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Admin Header */}
      <div className="bg-industrial-900 border-b border-industrial-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <nav className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); handleCancel(); }}
                  className={`px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    activeTab === tab.key ? 'bg-accent-cyan/20 text-accent-cyan' : 'text-industrial-300 hover:text-white'
                  }`}
                >
                  <tab.icon size={14} />
                  {locale === 'zh' ? tab.labelZh : tab.label}
                  {tab.key === 'inquiries' && inquiries.length > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-accent-orange/20 text-accent-orange text-xs">{inquiries.length}</span>
                  )}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link href={`/${locale}`} className="text-industrial-400 hover:text-white text-sm transition-colors">
                {locale === 'zh' ? '查看网站' : 'View Site'}
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-industrial-400 hover:text-red-400 text-sm transition-colors">
                <LogOut size={14} />{locale === 'zh' ? '退出登录' : 'Logout'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
        {editingProduct ? (
          <ProductEditor
            product={editingProduct}
            isAdding={isAdding}
            saving={saving}
            locale={locale}
            onChange={handleChangeProduct}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : activeTab === 'products' ? (
          <ProductList
            products={products}
            locale={locale}
            t={(key: string) => key === 'add_product' ? (locale === 'zh' ? '添加产品' : 'Add Product') : key}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ) : activeTab === 'inquiries' ? (
          <InquiryList
            inquiries={inquiries}
            loading={inquiriesLoading}
            locale={locale}
            t={(key: string) => key === 'no_inquiries' ? (locale === 'zh' ? '暂无咨询记录' : 'No inquiries yet') : key}
          />
        ) : activeTab === 'page_content' ? (
          <PageContentEditor token={getToken()} locale={locale} />
        ) : activeTab === 'analytics' ? (
          <AnalyticsDashboard token={getToken()} locale={locale} />
        ) : activeTab === 'notifications' ? (
          <NotificationConfig token={getToken()} locale={locale} />
        ) : null}
      </div>
    </>
  );
}
