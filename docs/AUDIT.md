# Auditoria tecnica inicial

Fecha: 2026-05-27

## Hallazgos

- El repositorio remoto `https://github.com/ErickRFM/hop.git` estaba vacio al clonarlo.
- Se copio la base funcional existente del workspace al clone limpio y se elimino `node_modules`, `dist`, `build` y `.dart_tool`.
- No se encontraron secrets reales en Git. Los archivos `.env.example` usan placeholders.
- Checks iniciales pasaban: lint Node/web, build admin, build landing, import API, Flutter analyze/test y docker-compose config.
- Brechas de produccion detectadas:
  - Roles solo `admin/user`.
  - Sin bloqueo por intentos fallidos.
  - Sin PaymentService ni webhooks.
  - Pedidos con estados incompletos.
  - Inventario sin variantes.
  - Admin sin membresias, banners, inventario ni notificaciones.
  - Sin `.env.production.example` ni compose productivo con HTTPS preparado.
  - Legal +18 y politicas incompletas.

## Cambios aplicados

- Hardening API: CORS por allowlist, Helmet, rate limits por auth/pagos/uploads, sanitizacion NoSQL/XSS, errores centralizados y logs sin body.
- Auth: roles `superadmin`, `admin`, `support`, `user`; bloqueo temporal por intentos fallidos; refresh token rotation y logout con revocacion.
- Ecommerce: variantes/SKU/stock minimo, estados de pedido completos, inventario reservado/liberado, puntos solo al pago validado, banners, membresias VIP, carrito abandonado.
- Pagos: `PaymentService`, transacciones, Stripe/MercadoPago preparados, webhooks con firma y no marcar pagado hasta webhook.
- Cloudinary: limite 5 MB, tipos JPG/PNG/WebP, carpetas por target y eliminacion de imagenes viejas al actualizar producto.
- Firebase: envio por usuario o audiencia/rol desde backend/admin.
- Admin: pantallas para membresias, banners, inventario y push.
- Mobile: gate +18, pantallas legales y tema/navegacion existentes verificados.
- DevOps: compose productivo, Nginx prod con SSL preparado, healthchecks, scripts `dev/build/lint/test/seed/docker:prod`.

## Riesgos residuales antes de venta real

- Conectar SDKs oficiales de Stripe/MercadoPago si se requiere crear checkout real desde API en vez de URL placeholder.
- Configurar dominios reales, SSL y webhooks en los dashboards de pago.
- Configurar Firebase service account y Cloudinary reales en variables del servidor.
- Agregar Sentry/monitoring con DSN real.
- Revisar cumplimiento legal local con abogado antes de operar una tienda +18.
