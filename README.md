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

## Cómo correr todo local

### 1. Instalar dependencias

```powershell
cd C:\Users\erik5\OneDrive\Escritorio\Hop\repo
& "C:\Program Files\nodejs\npm.cmd" install
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" pub get
cd ..\..
```

### 2. Configurar `.env`

```powershell
Copy-Item .env.example .env
```

Edita `.env` y llena como minimo:

```env
NODE_ENV=development
PORT=4000
CLIENT_URL=http://localhost:5173
LANDING_URL=http://localhost:5174
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
MONGO_URI=mongodb+srv://USER:PASSWORD@HOST/?appName=Cluster0
MONGO_DB_NAME=hush_haven
JWT_ACCESS_SECRET=usa-un-secreto-largo-local
JWT_REFRESH_SECRET=usa-otro-secreto-largo-local
```

No subas `.env`; ya esta protegido por `.gitignore`.

### 3. Correr API, admin y landing juntos

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Esto levanta:

- API: `http://localhost:4000`
- Admin: `http://localhost:5173`
- Landing: `http://localhost:5174`

### 4. Correr servicios por separado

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

### 5. Correr Flutter en emulador Android

El emulador Android ve la laptop como `10.0.2.2`.

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" run --dart-define=API_URL=http://10.0.2.2:4000/api
```

### 6. Correr Flutter en celular fisico

1. Conecta laptop y celular a la misma red Wi-Fi.
2. Obtiene la IP local de la laptop:

```powershell
ipconfig
```

Busca la IPv4, por ejemplo `192.168.1.78`, y corre:

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" run --dart-define=API_URL=http://192.168.1.78:4000/api
```

Ejemplos de `API_URL`:

- Emulador Android: `http://10.0.2.2:4000/api`
- Celular fisico: `http://IP_DE_LAPTOP:4000/api`
- Produccion: `https://dominio.com/api`

### 7. Abrir puerto 4000 en firewall Windows

Ejecuta PowerShell como administrador:

```powershell
New-NetFirewallRule -DisplayName "Hop API Local 4000" -Direction Inbound -LocalPort 4000 -Protocol TCP -Action Allow
```

### 8. Docker local

```powershell
& "C:\Program Files\nodejs\npm.cmd" run docker:dev
```

## APK y Android release

### APK debug local

```powershell
cd C:\Users\erik5\OneDrive\Escritorio\Hop\repo
.\scripts\build-apk-debug.ps1 -ApiUrl "http://IP_DE_LAPTOP:4000/api"
```

Equivalente directo:

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build apk --debug --dart-define=API_URL=http://IP_DE_LAPTOP:4000/api
```

Ruta del APK debug:

```text
apps/mobile/build/app/outputs/flutter-apk/app-debug.apk
```

### Preparar firma release

No se sube ninguna llave real. Crea una keystore local:

```powershell
cd apps/mobile/android
keytool -genkey -v -keystore release-keystore.jks -storetype JKS -keyalg RSA -keysize 2048 -validity 10000 -alias hop-release
Copy-Item key.properties.example key.properties
```

Edita `apps/mobile/android/key.properties`:

```properties
storePassword=TU_PASSWORD
keyPassword=TU_PASSWORD
keyAlias=hop-release
storeFile=../release-keystore.jks
```

`key.properties` y la keystore real no deben subirse a Git.

### APK release firmado

```powershell
cd C:\Users\erik5\OneDrive\Escritorio\Hop\repo
.\scripts\build-apk-release.ps1 -ApiUrl "https://dominio.com/api"
```

Equivalente directo:

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build apk --release --dart-define=API_URL=https://dominio.com/api
```

Ruta del APK release:

```text
apps/mobile/build/app/outputs/flutter-apk/app-release.apk
```

### App Bundle para Play Store

```powershell
cd C:\Users\erik5\OneDrive\Escritorio\Hop\repo
.\scripts\build-appbundle-release.ps1 -ApiUrl "https://dominio.com/api"
```

Equivalente directo:

```powershell
cd apps/mobile
& "C:\Users\erik5\dev\flutter\bin\flutter.bat" build appbundle --release --dart-define=API_URL=https://dominio.com/api
```

Ruta del AAB:

```text
apps/mobile/build/app/outputs/bundle/release/app-release.aab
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
