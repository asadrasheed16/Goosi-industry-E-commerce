'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/mock-data';
import toast from 'react-hot-toast';

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name:'',slug:'',description:'',details:'',category_id:CATEGORIES[0]?.id||'',fabric:'',gsm:'',moq:'50',price:'',compare_price:'',sizes:[] as string[],colors:[] as {name:string;hex:string}[],images:[''],tags:'',featured:false,active:true,sku:'',stock:'' });
  const [newSize,setNewSize]=useState('');
  const [newColorName,setNewColorName]=useState('');
  const [newColorHex,setNewColorHex]=useState('#000000');

  const set=(k:string)=>(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>{
    const val=e.target.type==='checkbox'?(e.target as HTMLInputElement).checked:e.target.value;
    if(k==='name'){setForm(f=>({...f,name:e.target.value,slug:(e.target.value as string).toLowerCase().replace(/\s+/g,'-').replace(/[^\w-]/g,'')}));}
    else setForm(f=>({...f,[k]:val}));
  };

  const handleSubmit=async(e:React.FormEvent)=>{e.preventDefault();if(!form.name||!form.price||!form.stock){toast.error('Name, price and stock required');return;}setSaving(true);await new Promise(r=>setTimeout(r,800));toast.success('Product created!');router.push('/admin/products');};
  const addSize=()=>{if(newSize.trim()&&!form.sizes.includes(newSize.trim())){setForm(f=>({...f,sizes:[...f.sizes,newSize.trim()]}));setNewSize('');}};
  const addColor=()=>{if(newColorName.trim()){setForm(f=>({...f,colors:[...f.colors,{name:newColorName.trim(),hex:newColorHex}]}));setNewColorName('');setNewColorHex('#000000');}};

  const L="block text-[10px] tracking-[0.12em] uppercase font-semibold text-white/40 mb-1.5";
  const I="w-full bg-[#111] border border-white/10 text-white/80 text-sm px-3 py-2.5 focus:outline-none focus:border-brand-red/50 placeholder:text-white/15";

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="text-white/40 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
        <h1 className="font-display font-light text-2xl text-white">New Product</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-4">
          <h2 className="text-xs tracking-widest uppercase text-white/50 font-semibold">Basic Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className={L}>Product Name *</label><input className={I} value={form.name} onChange={set('name')} placeholder="Classic Oxford Shirt" /></div>
            <div><label className={L}>SKU</label><input className={I} value={form.sku} onChange={set('sku')} placeholder="GI-MS-001" /></div>
            <div><label className={L}>Category</label><select className={I+' cursor-pointer'} value={form.category_id} onChange={set('category_id')}>{CATEGORIES.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className={L}>Fabric</label><input className={I} value={form.fabric} onChange={set('fabric')} placeholder="100% Cotton" /></div>
            <div className="sm:col-span-2"><label className={L}>Description</label><textarea className={I+' resize-none'} rows={3} value={form.description} onChange={set('description')} placeholder="Product description..." /></div>
          </div>
        </div>
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-4">
          <h2 className="text-xs tracking-widest uppercase text-white/50 font-semibold">Pricing & Inventory</h2>
          <div className="grid sm:grid-cols-4 gap-4">
            <div><label className={L}>Price (PKR) *</label><input type="number" className={I} value={form.price} onChange={set('price')} placeholder="1200" /></div>
            <div><label className={L}>Compare Price</label><input type="number" className={I} value={form.compare_price} onChange={set('compare_price')} placeholder="1500" /></div>
            <div><label className={L}>MOQ</label><input type="number" className={I} value={form.moq} onChange={set('moq')} placeholder="50" /></div>
            <div><label className={L}>Stock *</label><input type="number" className={I} value={form.stock} onChange={set('stock')} placeholder="500" /></div>
          </div>
        </div>
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-3">
          <h2 className="text-xs tracking-widest uppercase text-white/50 font-semibold">Sizes</h2>
          <div className="flex flex-wrap gap-2">{form.sizes.map(s=><span key={s} className="flex items-center gap-1.5 bg-white/5 px-3 py-1 text-xs text-white/70">{s}<button type="button" onClick={()=>setForm(f=>({...f,sizes:f.sizes.filter(x=>x!==s)}))}><X className="w-3 h-3"/></button></span>)}</div>
          <div className="flex gap-2"><input className={I+' max-w-xs'} value={newSize} onChange={e=>setNewSize(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(e.preventDefault(),addSize())} placeholder="S, M, L, XL..." /><button type="button" onClick={addSize} className="bg-white/5 hover:bg-white/10 text-white px-3 py-2"><Plus className="w-4 h-4"/></button></div>
          <div className="flex flex-wrap gap-1">{['XS','S','M','L','XL','XXL','3XL'].map(s=><button key={s} type="button" onClick={()=>!form.sizes.includes(s)&&setForm(f=>({...f,sizes:[...f.sizes,s]}))} className="text-xs px-2.5 py-1 border border-white/10 text-white/40 hover:border-brand-red hover:text-brand-red transition-colors">{s}</button>)}</div>
        </div>
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-3">
          <h2 className="text-xs tracking-widest uppercase text-white/50 font-semibold">Colors</h2>
          <div className="flex flex-wrap gap-2">{form.colors.map(c=><span key={c.name} className="flex items-center gap-1.5 bg-white/5 px-3 py-1 text-xs text-white/70"><span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{backgroundColor:c.hex}}/>{c.name}<button type="button" onClick={()=>setForm(f=>({...f,colors:f.colors.filter(x=>x.name!==c.name)}))}><X className="w-3 h-3"/></button></span>)}</div>
          <div className="flex gap-2"><input className={I+' flex-1'} value={newColorName} onChange={e=>setNewColorName(e.target.value)} placeholder="Color name e.g. Navy Blue"/><input type="color" value={newColorHex} onChange={e=>setNewColorHex(e.target.value)} className="w-10 h-10 bg-transparent border border-white/10 cursor-pointer"/><button type="button" onClick={addColor} className="bg-white/5 hover:bg-white/10 text-white px-3 py-2"><Plus className="w-4 h-4"/></button></div>
        </div>
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-3">
          <h2 className="text-xs tracking-widest uppercase text-white/50 font-semibold">Images (URLs)</h2>
          {form.images.map((img,i)=>(
            <div key={i} className="flex gap-2">
              <input className={I+' flex-1'} value={img} onChange={e=>setForm(f=>({...f,images:f.images.map((x,j)=>j===i?e.target.value:x)}))} placeholder="https://images.unsplash.com/..."/>
              {form.images.length>1&&<button type="button" onClick={()=>setForm(f=>({...f,images:f.images.filter((_,j)=>j!==i)}))} className="text-white/30 hover:text-red-400 px-2"><X className="w-4 h-4"/></button>}
            </div>
          ))}
          <button type="button" onClick={()=>setForm(f=>({...f,images:[...f.images,'']}))} className="flex items-center gap-2 text-xs text-white/40 hover:text-brand-red transition-colors"><Plus className="w-3.5 h-3.5"/>Add image URL</button>
        </div>
        <div className="bg-[#1a1a1a] border border-white/5 p-5 space-y-4">
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={set('featured')} className="accent-brand-red w-4 h-4"/><span className="text-sm text-white/70">Featured</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.active} onChange={set('active')} className="accent-brand-red w-4 h-4"/><span className="text-sm text-white/70">Active</span></label>
          </div>
          <div><label className={L}>Tags</label><input className={I} value={form.tags} onChange={set('tags')} placeholder="shirt, oxford, formal, men"/></div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="bg-brand-red hover:bg-brand-red-d text-white text-sm font-semibold px-8 py-3 transition-colors disabled:opacity-50">{saving?'Creating...':'Create Product'}</button>
          <Link href="/admin/products" className="px-8 py-3 border border-white/10 text-white/60 hover:text-white text-sm font-medium transition-colors">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
