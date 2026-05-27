import { useEffect, useState } from 'react';
import { Plus, Save } from 'lucide-react';
import { DataState } from '../components/DataState.jsx';
import { api } from '../services/api.js';

export function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    sku: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    tags: '',
    status: 'active',
    isFeatured: false,
    isRecommended: false
  });

  async function load() {
    setLoading(true);
    try {
      const [productsRes, categoriesRes] = await Promise.all([api.get('/admin/products?limit=60'), api.get('/admin/categories')]);
      setProducts(productsRes.data.items);
      setCategories(categoriesRes.data.items);
    } catch (err) {
      setError(err.response?.data?.message ?? err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(event) {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      images: [],
      pointsMultiplier: 1
    };
    await api.post('/products', payload);
    setForm({ ...form, name: '', sku: '', price: '', stock: '', description: '', tags: '' });
    await load();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <div className="mb-5 flex items-center gap-2">
          <Plus className="text-neon" />
          <h2 className="text-lg font-semibold">Nuevo producto</h2>
        </div>
        <div className="grid gap-4">
          <input className="premium-input" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="premium-input" placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input className="premium-input" placeholder="Precio" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <input className="premium-input" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <select className="premium-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="">Categoría</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
          <textarea
            className="premium-input min-h-28"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input className="premium-input" placeholder="Tags separados por coma" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <label className="flex items-center gap-3 text-sm text-white/60">
            <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
            Destacado
          </label>
          <label className="flex items-center gap-3 text-sm text-white/60">
            <input type="checkbox" checked={form.isRecommended} onChange={(e) => setForm({ ...form, isRecommended: e.target.checked })} />
            Recomendado
          </label>
          <button className="premium-button flex items-center justify-center gap-2">
            <Save size={16} />
            Guardar producto
          </button>
        </div>
      </form>

      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Catálogo</h2>
        <DataState loading={loading} error={error} empty={!products.length}>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-white/45">
                <tr>
                  <th className="py-3">Producto</th>
                  <th>SKU</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-white/10">
                    <td className="py-4">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-xs text-white/40">{product.category?.name}</p>
                    </td>
                    <td>{product.sku}</td>
                    <td>${product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span className="rounded-full bg-neon/10 px-3 py-1 text-xs text-neon">{product.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataState>
      </section>
    </div>
  );
}
