import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Lock, PackageCheck, ShieldCheck, Sparkles, Star, Trophy } from 'lucide-react';
import { api } from './services/api.js';

const fallbackProducts = [
  {
    _id: '1',
    name: 'Aura Silk Massager',
    price: 1890,
    subtitle: 'Silencioso, elegante, recargable',
    images: [{ url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85' }]
  },
  {
    _id: '2',
    name: 'Noir Couple Kit',
    price: 2490,
    subtitle: 'Gift box premium para parejas',
    images: [{ url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85' }]
  },
  {
    _id: '3',
    name: 'Diamond VIP Box',
    price: 3190,
    subtitle: 'Curaduría mensual discreta',
    images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85' }]
  }
];

export function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });

  useEffect(() => {
    api.get('/products?featured=true&limit=6').then((res) => {
      if (res.data.items?.length) setProducts(res.data.items);
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      <header className="fixed left-0 right-0 top-0 z-20 border-b border-white/10 bg-obsidian/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-neon font-black text-obsidian">H</span>
            <span className="font-semibold">Hush Haven</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/65 md:flex">
            <a href="#catalogo">Catálogo</a>
            <a href="#rewards">Rewards</a>
            <a href="#privacidad">Privacidad</a>
          </div>
          <a className="cta" href="#catalogo">Explorar</a>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-screen max-w-7xl content-center gap-10 px-5 pt-28 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-4 inline-flex rounded-full border border-neon/20 bg-neon/10 px-4 py-2 text-sm text-neon">
              Bienestar íntimo premium, discreto y gamificado
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">Hush Haven</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Una tienda moderna con curaduría elegante, envío neutro, beneficios VIP y recompensas por cada ritual de autocuidado.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#catalogo" className="cta inline-flex items-center gap-2">
                Ver selección <ArrowRight size={18} />
              </a>
          <a href="#privacidad" className="rounded-lg border border-white/12 px-5 py-3 text-sm font-semibold text-white/80 backdrop-blur hover:bg-white/10">
                Cómo protegemos tu privacidad
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="glass overflow-hidden rounded-lg shadow-glow"
          >
            <img
              className="h-[560px] w-full object-cover"
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1300&q=88"
              alt="Selección premium Hush Haven"
            />
          </motion.div>
        </section>

        <section className="bg-obsidian/90 py-20" id="catalogo">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-sm text-neon">Curaduría destacada</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Productos discretos, experiencia premium</h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-white/55">Filtros avanzados, recomendaciones, favoritos y checkout seguro viven en la app móvil.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {products.slice(0, 3).map((product, index) => (
                <motion.article
                  key={product._id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="glass overflow-hidden rounded-lg"
                >
                  <img className="h-72 w-full object-cover" src={product.images?.[0]?.url} alt={product.name} />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                      <span className="text-neon">{money.format(product.price)}</span>
                    </div>
                    <p className="mt-2 text-sm text-white/55">{product.subtitle}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-champagne">
                      <Star size={16} fill="currentColor" />
                      4.9 · Entrega neutra
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0d0c13] py-20" id="rewards">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-4">
            {[
              [Trophy, 'Niveles VIP', 'Velvet, Onyx, Noir y Diamond con multiplicadores de puntos.'],
              [Gift, 'Recompensas', 'Canjea envíos, cupones, regalos y membresías exclusivas.'],
              [Sparkles, 'Streak diario', 'Login diario con bonus progresivo y badges.'],
              [PackageCheck, 'Tracking', 'Pedidos con eventos, notificaciones push y estatus en vivo.']
            ].map(([Icon, title, copy]) => (
              <div key={title} className="glass rounded-lg p-6">
                <Icon className="text-neon" />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-obsidian py-20" id="privacidad">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm text-neon">Privacidad por diseño</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Discreción en cada punto de contacto</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                [Lock, 'Empaque neutro', 'Sin nombres sensibles en caja, tracking o notificaciones visibles.'],
                [ShieldCheck, 'JWT + refresh tokens', 'Sesiones seguras, roles admin/user y validación backend.']
              ].map(([Icon, title, copy]) => (
                <div key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="text-neon" />
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <footer className="border-t border-white/10 bg-obsidian px-5 py-10 text-sm text-white/55">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <p>Hush Haven es una experiencia exclusiva para mayores de 18 años. Compra discreta con empaque neutro y remitente genérico.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#privacidad">Aviso de privacidad</a>
              <a href="#privacidad">Términos</a>
              <a href="#privacidad">Envíos</a>
              <a href="#privacidad">Devoluciones</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
