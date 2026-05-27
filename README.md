# Hop / Hush Haven Commerce

Plataforma ecommerce premium para tienda moderna de bienestar intimo +18: app Flutter, admin React, landing React, API Node/Express, MongoDB Atlas, Firebase notifications, Cloudinary, Docker y Nginx.

## Arquitectura

```text
apps/
  api/       Express + Mongoose + JWT + Cloudinary + Firebase
  admin/     React + Vite + Tailwind + Recharts
  landing/   React + Vite + Tailwind + Framer Motion
  mobile/    Flutter + Riverpod + GoRouter + Dio
infra/
  nginx/     Reverse proxy y config SPA
scripts/     build y seed
```

## Funcionalidades incluidas

- Auth completo: login/register, JWT access token, refresh tokens, roles `admin/user`.
- App mobile: onboarding, home, carruseles, catálogo, filtros, búsqueda, producto, carrito, checkout, rewards, perfil, favoritos, tracking y tema dark premium.
- Admin: dashboard analytics, productos, categorías, pedidos, usuarios, cupones y recompensas.
- Backend: rate limit, Helmet, CORS, sanitización Mongo/HPP, validaciones Zod, logs, Cloudinary uploads y Firebase push.
- Ecommerce: variantes, stock minimo, alertas, cupones automáticos, wishlist, reviews/ratings, referidos, streak diario, puntos, niveles, banners y membresía VIP.
- Pagos: PaymentService modular preparado para Stripe y MercadoPago, transacciones y webhooks firmados.
- Legal: gate +18, aviso de privacidad, terminos, envios, devoluciones y compra discreta documentada.
- Dockerización: API, admin, landing, Nginx, healthchecks y compose de producción.

## Variables de entorno

1. Copia `.env.example` a `.env`.
2. Completa `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, Cloudinary y Firebase si aplica.
3. Usa `MONGO_DB_NAME=hush_haven` para crear la base en Atlas aunque el URI no incluya el nombre de DB.
4. En produccion copia `.env.production.example` a `.env.production` y rellena valores reales.

> No dejé credenciales reales guardadas en el repo. `.env` está ignorado por Git.

## Instalación local

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
```

Crear y poblar base MongoDB Atlas:

```powershell
.\scripts\seed-atlas.ps1 -MongoUri "mongodb+srv://USER:PASSWORD@HOST/?appName=Cluster0" -DatabaseName "hush_haven"
```

Credenciales generadas por seed:

- Admin: `admin@hushhaven.local` / `Admin12345!`
- Cliente: `cliente@hushhaven.local` / `Cliente12345!`

## Desarrollo

Todo junto:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

API:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev:api
```

Admin:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev:admin
```

Landing:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev:landing
```

Mobile:

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" run --dart-define=API_URL=http://10.0.2.2:4000/api
```

## Docker

```powershell
docker compose up --build
```

En esta máquina también está disponible el binario clásico:

```powershell
docker-compose up --build
```

Servicios:

- API: `http://localhost:4000`
- Admin directo: `http://localhost:5173`
- Landing directa: `http://localhost:5174`
- Nginx landing: `http://localhost`
- Nginx admin: `http://admin.localhost`

## Endpoints principales

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `POST /api/auth/firebase-token`

Catálogo:

- `GET /api/products?q=&tags=&featured=&recommended=&minPrice=&maxPrice=`
- `GET /api/products/:slug`
- `POST /api/products/:id/wishlist`
- `POST /api/products/:id/reviews`

Pedidos:

- `POST /api/orders/checkout`
- `GET /api/orders/mine`
- `GET /api/orders/:id`

Rewards:

- `GET /api/rewards`
- `POST /api/rewards/:id/redeem`

Admin:

- `GET /api/admin/dashboard`
- `GET /api/admin/products`
- `PATCH /api/admin/products/:id`
- `GET /api/admin/orders`
- `PATCH /api/admin/orders/:id/status`
- `GET /api/admin/users`
- `PATCH /api/admin/users/:id`
- `GET|POST|PATCH /api/admin/categories`
- `GET|POST|PATCH /api/admin/coupons`
- `GET|POST|PATCH /api/admin/rewards`
- `POST /api/admin/uploads/images`
- `GET|POST|PATCH /api/admin/memberships`
- `GET|POST|PATCH /api/admin/banners`
- `GET /api/admin/inventory`
- `POST /api/admin/notifications`

Pagos:

- `POST /api/payments/webhooks/stripe`
- `POST /api/payments/webhooks/mercadopago`

Banners publicos:

- `GET /api/banners?placement=mobile-home`

## Producción

```powershell
.\scripts\production-build.ps1 -ApiUrl "https://api.tu-dominio.com/api"
docker compose up --build -d
```

Compose productivo:

```powershell
Copy-Item .env.production.example .env.production
# editar .env.production con secretos reales
& "C:\Program Files\nodejs\npm.cmd" run docker:prod
```

Deploy VPS paso a paso:

1. Crear VPS Ubuntu 22.04+ con Docker y Docker Compose.
2. Apuntar DNS: `tu-dominio.com`, `admin.tu-dominio.com`, `api.tu-dominio.com`.
3. Clonar repo: `git clone https://github.com/ErickRFM/hop.git && cd hop`.
4. Crear `.env.production` desde `.env.production.example`.
5. Configurar MongoDB Atlas con IP del VPS en Network Access.
6. Configurar Cloudinary y Firebase service account en variables.
7. Configurar Stripe/MercadoPago webhooks hacia `/api/payments/webhooks/...`.
8. Levantar: `docker-compose -f docker-compose.prod.yml up --build -d`.
9. Provisionar certificados LetsEncrypt en `infra/certbot/conf` y activar bloques 443 en `infra/nginx/nginx.prod.conf`.
10. Reiniciar Nginx: `docker-compose -f docker-compose.prod.yml restart nginx`.

Buenas prácticas listas:

- Mantener secrets fuera de Git.
- Usar HTTPS en Nginx o load balancer.
- Rotar JWT secrets y credenciales Atlas.
- Configurar Cloudinary con upload presets privados.
- Configurar Firebase service account desde variables de entorno.
- Usar backups automáticos de MongoDB Atlas.
- Activar Sentry u otra alternativa usando `SENTRY_DSN`.
- Crear alertas de errores 5xx, CPU/RAM, espacio en disco y healthchecks.

## Backups MongoDB Atlas

- Activar Cloud Backups en Atlas.
- Definir snapshots diarios y retencion de al menos 7 a 30 dias.
- Probar restore en una base staging antes de vender real.
- Exportar seed/demo solo sin datos personales.

## Checklist final antes de vender

- [ ] `.env.production` tiene secrets reales y no esta en Git.
- [ ] `ALLOWED_ORIGINS` solo contiene dominios reales.
- [ ] HTTPS activo y redireccion HTTP -> HTTPS configurada.
- [ ] Webhooks de Stripe/MercadoPago validados con firma.
- [ ] Cloudinary restringido a JPG/PNG/WebP y carpetas correctas.
- [ ] Firebase push probado en dispositivo real.
- [ ] Politicas legales revisadas para operacion +18.
- [ ] Backups Atlas activos.
- [ ] Sentry/monitoring activo.
- [ ] Usuario `superadmin` con password rotado.
