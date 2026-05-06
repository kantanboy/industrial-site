'use client';

import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react';
import type { Product } from '@/types/product';

interface Props {
  products: Product[];
  locale: string;
  t: (key: string) => string;
  onAdd: () => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function ProductList({ products, locale, t, onAdd, onEdit, onDelete }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.nameZh.includes(q) || p.model.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
  });

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { l: locale === 'zh' ? '产品总数' : 'Total', v: products.length },
          { l: locale === 'zh' ? '类别' : 'Categories', v: new Set(products.map(p => p.category)).size },
          { l: locale === 'zh' ? '品牌' : 'Brands', v: new Set(products.map(p => p.brand)).size },
          { l: locale === 'zh' ? '有现货' : 'In Stock', v: products.filter(p => p.inStock).length },
          { l: 'Hot', v: products.filter(p => p.hot).length },
        ].map((s, i) => (
          <div key={i} className="gradient-card rounded-xl p-4">
            <div className="text-3xl font-bold text-accent-cyan">{s.v}</div>
            <div className="text-industrial-400 text-sm mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={locale === 'zh' ? '搜索产品...' : 'Search products...'}
            className="w-full pl-10 pr-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-sm text-white placeholder-industrial-500 focus:outline-none focus:border-accent-cyan/60" />
        </div>
        <button onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-teal text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-cyan/25 transition-all">
          <Plus size={16} />{t('add_product')}
        </button>
      </div>

      <div className="gradient-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-industrial-600/30 text-industrial-400 text-left">
                <th className="p-3 font-medium">{locale === 'zh' ? '产品名称' : 'Name'}</th>
                <th className="p-3 font-medium hidden sm:table-cell">Category</th>
                <th className="p-3 font-medium hidden md:table-cell">Brand</th>
                <th className="p-3 font-medium hidden md:table-cell">Model</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-b border-industrial-600/20 hover:bg-industrial-800/40">
                  <td className="p-3">
                    <div className="text-white font-medium">{locale === 'zh' ? product.nameZh : product.name}</div>
                    <div className="text-industrial-500 text-xs">{locale === 'zh' ? product.name : product.nameZh}</div>
                  </td>
                  <td className="p-3 hidden sm:table-cell">
                    <span className="px-2 py-0.5 rounded text-xs bg-industrial-700/50 text-industrial-300">{product.category}</span>
                  </td>
                  <td className="p-3 hidden md:table-cell text-industrial-300">{product.brand}</td>
                  <td className="p-3 hidden md:table-cell text-industrial-400">{product.model}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      {product.inStock && <span className="px-1.5 py-0.5 rounded text-xs bg-green-500/20 text-green-400">{locale === 'zh' ? '现货' : 'Stock'}</span>}
                      {product.hot && <span className="px-1.5 py-0.5 rounded text-xs bg-accent-orange/20 text-accent-orange">Hot</span>}
                    </div>
                  </td>
                  <td className="p-3">
                    {deleteConfirm === product.id ? (
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-xs text-red-400">{locale === 'zh' ? '确认删除？' : 'Confirm?'}</span>
                        <button onClick={() => { onDelete(product.id); }} className="p-1.5 rounded bg-red-500/20 text-red-400"><Trash2 size={14} /></button>
                        <button onClick={() => setDeleteConfirm(null)} className="p-1.5 rounded text-industrial-400 hover:text-white"><X size={14} /></button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => onEdit(product)} className="p-1.5 rounded text-industrial-400 hover:text-accent-cyan hover:bg-industrial-700"><Pencil size={14} /></button>
                        <button onClick={() => setDeleteConfirm(product.id)} className="p-1.5 rounded text-industrial-400 hover:text-red-400 hover:bg-industrial-700"><Trash2 size={14} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-industrial-400">{locale === 'zh' ? '未找到产品' : 'No products'}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
