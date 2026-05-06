'use client';

import { Plus, X, Save } from 'lucide-react';
import type { Product, ProductSpec } from '@/types/product';
import RichTextEditor from '@/components/ui/RichTextEditor';

interface Props {
  product: Product;
  isAdding: boolean;
  saving: boolean;
  locale: string;
  onChange: (product: Product) => void;
  onSave: () => void;
  onCancel: () => void;
}

export default function ProductEditor({ product, isAdding, saving, locale, onChange, onSave, onCancel }: Props) {
  const update = (patch: Partial<Product>) => onChange({ ...product, ...patch });

  const updateSpec = (i: number, field: keyof ProductSpec, value: string) => {
    const specs = [...product.specs];
    specs[i] = { ...specs[i], [field]: value };
    update({ specs });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">
          {isAdding ? (locale === 'zh' ? '添加产品' : 'Add Product') : (locale === 'zh' ? '编辑产品' : 'Edit Product')}
        </h2>
        <button onClick={onCancel} className="p-2 rounded-lg text-industrial-400 hover:text-white hover:bg-industrial-800"><X size={20} /></button>
      </div>

      <div className="gradient-card rounded-2xl p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="block text-sm text-industrial-300 mb-1">Name (EN)</label><input type="text" value={product.name} onChange={e => update({ name: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" /></div>
          <div><label className="block text-sm text-industrial-300 mb-1">名称 (中文)</label><input type="text" value={product.nameZh} onChange={e => update({ nameZh: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" /></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div><label className="block text-sm text-industrial-300 mb-1">Category</label><select value={product.category} onChange={e => update({ category: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60"><option value="plc">PLC</option><option value="hmi">HMI</option><option value="siemens">Siemens</option><option value="mitsubishi">Mitsubishi</option><option value="ai-vision">AI Vision & Audio</option></select></div>
          <div><label className="block text-sm text-industrial-300 mb-1">Brand</label><input type="text" value={product.brand} onChange={e => update({ brand: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" /></div>
          <div><label className="block text-sm text-industrial-300 mb-1">Model</label><input type="text" value={product.model} onChange={e => update({ model: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white focus:outline-none focus:border-accent-cyan/60" /></div>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={product.inStock} onChange={e => update({ inStock: e.target.checked })} className="w-4 h-4 rounded bg-industrial-800 border-industrial-500 text-accent-cyan" /><span className="text-sm text-industrial-200">{locale === 'zh' ? '有现货' : 'In Stock'}</span></label>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={product.hot} onChange={e => update({ hot: e.target.checked })} className="w-4 h-4 rounded bg-industrial-800 border-industrial-500 text-accent-cyan" /><span className="text-sm text-industrial-200">Hot</span></label>
        </div>
        <div><label className="block text-sm text-industrial-300 mb-1">Image URL</label><input type="text" value={product.image} onChange={e => update({ image: e.target.value })} className="w-full px-4 py-2 bg-industrial-800 border border-industrial-600/40 rounded-lg text-white placeholder-industrial-500 focus:outline-none focus:border-accent-cyan/60" /></div>

        <div>
          <div className="flex items-center justify-between mb-2"><label className="text-sm text-industrial-300">Specifications</label><button onClick={() => update({ specs: [...product.specs, { label: '', labelZh: '', value: '' }] })} className="text-xs text-accent-cyan flex items-center gap-1"><Plus size={12} />{locale === 'zh' ? '添加' : 'Add'}</button></div>
          <div className="space-y-2">
            {product.specs.map((spec, i) => (
              <div key={i} className="grid grid-cols-7 gap-2">
                <input type="text" value={spec.label} placeholder="Label" onChange={e => updateSpec(i, 'label', e.target.value)} className="col-span-2 px-3 py-1.5 text-sm bg-industrial-800 border border-industrial-600/40 rounded text-white focus:outline-none focus:border-accent-cyan/60" />
                <input type="text" value={spec.labelZh} placeholder="标签" onChange={e => updateSpec(i, 'labelZh', e.target.value)} className="col-span-2 px-3 py-1.5 text-sm bg-industrial-800 border border-industrial-600/40 rounded text-white focus:outline-none focus:border-accent-cyan/60" />
                <input type="text" value={spec.value} placeholder="Value" onChange={e => updateSpec(i, 'value', e.target.value)} className="col-span-2 px-3 py-1.5 text-sm bg-industrial-800 border border-industrial-600/40 rounded text-white focus:outline-none focus:border-accent-cyan/60" />
                <button onClick={() => { if (product.specs.length > 1) update({ specs: product.specs.filter((_, idx) => idx !== i) }); }} className="p-1.5 text-industrial-400 hover:text-red-400"><X size={14} /></button>
              </div>
            ))}
          </div>
        </div>

        {(['features', 'featuresZh'] as const).map((field, fi) => (
          <div key={field}>
            <label className="block text-sm text-industrial-300 mb-1">{field === 'features' ? 'Features (EN)' : '特点 (中文)'}</label>
            <div className="space-y-1.5">
              {product[field].map((f, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={f} onChange={e => { const arr = [...product[field]]; arr[i] = e.target.value; update({ [field]: arr }); }} className="flex-1 px-3 py-1.5 text-sm bg-industrial-800 border border-industrial-600/40 rounded text-white focus:outline-none focus:border-accent-cyan/60" />
                  <button onClick={() => { if (product[field].length > 1) update({ [field]: product[field].filter((_, idx) => idx !== i) }); }} className="p-1.5 text-industrial-400 hover:text-red-400"><X size={14} /></button>
                </div>
              ))}
              <button onClick={() => update({ [field]: [...product[field], ''] })} className="text-xs text-accent-cyan flex items-center gap-1"><Plus size={12} />{fi === 0 ? 'Add Feature' : '添加特点'}</button>
            </div>
          </div>
        ))}

        <div><label className="block text-sm text-industrial-300 mb-1">Description (EN) - Rich Text</label><RichTextEditor content={product.description} onChange={html => update({ description: html })} placeholder="Product description..." /></div>
        <div><label className="block text-sm text-industrial-300 mb-1">描述 (中文) - 富文本</label><RichTextEditor content={product.descriptionZh} onChange={html => update({ descriptionZh: html })} placeholder="中文产品描述..." /></div>

        <div className="flex gap-3 pt-4 border-t border-industrial-600/30">
          <button onClick={onSave} disabled={saving} className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-teal text-white font-medium hover:shadow-lg disabled:opacity-50"><Save size={16} />{saving ? 'Saving...' : (locale === 'zh' ? '保存' : 'Save')}</button>
          <button onClick={onCancel} className="px-6 py-2.5 rounded-lg border border-industrial-500/50 text-industrial-300 hover:text-white hover:bg-industrial-800">{locale === 'zh' ? '取消' : 'Cancel'}</button>
        </div>
      </div>
    </div>
  );
}
