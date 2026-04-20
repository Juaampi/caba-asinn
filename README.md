# Cabanas Inn

Aplicacion web de reservas para un complejo de cabanas y aparts en Termas de Rio Hondo, inspirada en el tono visual de Las Cañas Inn y pensada para evolucionar hacia una experiencia completa tipo Booking vertical.

## Estado actual

Primera entrega implementada:

- arquitectura inicial en Next.js 16 + TypeScript + Tailwind CSS v4
- esquema Prisma para clientes, alojamientos, reservas, pagos y bloqueos
- seed demo inicial
- landing boutique con buscador prominente
- resultados de busqueda con disponibilidad mock y validaciones base
- detalle de alojamiento con galeria, video, politicas y CTA
- admin basico navegable con dashboard, alojamientos, reservas, disponibilidad, pagos y configuracion

Pendiente para fases siguientes:

- persistencia real con PostgreSQL + Prisma Client
- auth admin y acceso cliente por email sin password
- flujo completo de reserva
- Mercado Pago + webhook
- emails transaccionales
- bloqueos y reservas CRUD reales

## Arquitectura

```text
src/
  app/
    page.tsx                         Home / landing
    buscar/page.tsx                  Busqueda y resultados
    alojamiento/[slug]/page.tsx      Detalle de alojamiento
    reserva/page.tsx                 Inicio de reserva
    reserva/confirmacion/page.tsx    Confirmacion demo
    mis-reservas/page.tsx            Acceso cliente por email
    admin/...                        Backoffice inicial
  components/
    admin/                           Shell y KPIs del panel
    booking/                         Buscador y cards de alojamientos
    layout/                          Header y footer
    shared/                          Bloques reutilizables
    ui/                              Button, badge, section heading
  lib/
    booking.ts                       Reglas de disponibilidad y KPIs
    data.ts                          Dataset demo
    types.ts                         Tipos del dominio
    utils.ts                         Helpers de formato y clases
prisma/
  schema.prisma                      Modelo de datos
  seed.ts                            Seed demo inicial
public/images/                       Placeholders visuales elegantes
```

## Rutas principales

Sitio publico:

- `/`
- `/buscar`
- `/alojamiento/[slug]`
- `/reserva`
- `/reserva/confirmacion`
- `/mis-reservas`

Admin:

- `/admin/login`
- `/admin/dashboard`
- `/admin/alojamientos`
- `/admin/alojamientos/nuevo`
- `/admin/alojamientos/[id]/editar`
- `/admin/reservas`
- `/admin/reservas/[id]`
- `/admin/disponibilidad`
- `/admin/pagos`
- `/admin/configuracion`

## Modelo Prisma

Entidades incluidas:

- `AdminUser`
- `Customer`
- `Accommodation`
- `AccommodationImage`
- `AccommodationVideo`
- `Amenity`
- `AccommodationAmenity`
- `Reservation`
- `ReservationGuestData`
- `Payment`
- `AvailabilityBlock`

Enums incluidos:

- `AdminRole`
- `ReservationStatus`
- `PaymentStatus`
- `PaymentChoice`
- `PaymentProvider`

## Reglas de negocio ya modeladas

- validacion de rango de fechas
- calculo de disponibilidad por reservas activas
- exclusiones por bloqueos manuales
- filtrado por capacidad
- calculo de total estimado por estadia
- base para estados de reserva y pago

## Variables de entorno

Usar `.env.example` como base:

```bash
cp .env.example .env
```

Variables previstas:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GOOGLE_MAPS_URL`
- `MERCADO_PAGO_ACCESS_TOKEN`
- `MERCADO_PAGO_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `EMAIL_FROM`

## Desarrollo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Prisma

Generar cliente:

```bash
npm run db:generate
```

Aplicar esquema sobre PostgreSQL:

```bash
npm run db:push
```

Ejecutar seed demo:

```bash
npm run db:seed
```

## Verificacion

Comandos validados en esta entrega:

```bash
npm run lint
npm run build
```

## Deploy en Netlify

Netlify soporta Next.js App Router de forma nativa mediante OpenNext, así que este proyecto puede desplegarse sin plugin legacy adicional.

Pasos:

1. Subí `C:\xampp\htdocs\cabanas-inn` a un repo GitHub.
2. En Netlify elegí `Add new site` -> `Import an existing project`.
3. Conectá el repo.
4. Verificá:

```text
Build command: npm run build
Node version: 20
```

El proyecto ya incluye [netlify.toml](C:/xampp/htdocs/cabanas-inn/netlify.toml) con esa base.

5. En `Site configuration` -> `Environment variables` cargá estas variables:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GOOGLE_MAPS_URL`
- `MERCADO_PAGO_ACCESS_TOKEN`
- `MERCADO_PAGO_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH`

Para SSR y funciones, en Netlify conviene que las variables tengan alcance de `Builds` y `Functions`.

6. Hacé el primer deploy.

Si luego cambiás el schema:

```bash
npm run db:push
npm run db:seed
```

Esos comandos corren contra Neon usando `DATABASE_URL`.

## Siguientes fases recomendadas

1. Conectar Prisma Client y reemplazar `src/lib/data.ts` por consultas reales.
2. Implementar endpoints seguros para busqueda, reservas y bloqueos con transacciones.
3. Agregar auth admin y acceso cliente por email con link magico o codigo OTP.
4. Integrar Mercado Pago, webhook y conciliacion de estados.
5. Añadir emails transaccionales y endurecimiento general de seguridad.
