import { PrismaClient, AdminRole, PaymentChoice, PaymentProvider, PaymentStatus, ReservationStatus } from "@prisma/client";
import { addDays } from "date-fns";

const prisma = new PrismaClient();

const today = new Date("2026-04-20T12:00:00.000Z");

const amenityCatalog = [
  { name: "Wi-Fi premium", icon: "Wifi" },
  { name: "Piscina termal", icon: "Waves" },
  { name: "Parking privado", icon: "ParkingCircle" },
  { name: "Quincho y asador", icon: "ChefHat" },
  { name: "Cocina equipada", icon: "UtensilsCrossed" },
  { name: "Pet friendly", icon: "PawPrint" },
  { name: "Smart TV", icon: "MonitorPlay" },
  { name: "Entorno natural", icon: "Trees" },
] as const;

const accommodations = [
  {
    name: "Suite Termal del Bosque",
    slug: "suite-termal-del-bosque",
    shortDescription:
      "Un refugio calido con piscina termal, deck privado y vistas abiertas al parque.",
    description:
      "Pensada para parejas o familias pequenas, esta suite combina piedra, madera y textiles nobles. Cuenta con living integrado, cocina completa y acceso cercano a la piscina termal exterior.",
    pricePerNight: "168000",
    maxGuests: 4,
    bedrooms: 1,
    bathrooms: 1,
    petsAllowed: true,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
    policies:
      "Check-in desde las 15:00.\nCheck-out hasta las 10:00.\nMascotas bajo consulta previa.\nNo se permite fumar dentro de la unidad.",
    videoUrl: "https://www.youtube.com/embed/Scxs7L0vhZ4",
    amenityNames: ["Wi-Fi premium", "Piscina termal", "Cocina equipada", "Pet friendly", "Smart TV"],
    images: [
      { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80", alt: "Suite termal del bosque", sortOrder: 1 },
      { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80", alt: "Exterior del complejo", sortOrder: 2 },
      { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80", alt: "Paisaje natural del entorno", sortOrder: 3 },
    ],
  },
  {
    name: "Apart Familiar Manantial",
    slug: "apart-familiar-manantial",
    shortDescription:
      "Amplio, funcional y rodeado de algarrobos. Ideal para una escapada sin apuros.",
    description:
      "Un apart de escala familiar con comedor luminoso, cocina independiente y cercania directa al solarium. Su distribucion permite viajar comodamente con chicos y disfrutar del complejo durante todo el ano.",
    pricePerNight: "214000",
    maxGuests: 6,
    bedrooms: 2,
    bathrooms: 2,
    petsAllowed: false,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isActive: true,
    isFeatured: true,
    sortOrder: 2,
    policies:
      "Incluye una cochera por reserva.\nNo admite mascotas.\nSe solicita silencio nocturno a partir de las 23:00.",
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    amenityNames: ["Wi-Fi premium", "Piscina termal", "Parking privado", "Quincho y asador", "Entorno natural"],
    images: [
      { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80", alt: "Interior del apart familiar", sortOrder: 1 },
      { url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80", alt: "Exterior del apart familiar", sortOrder: 2 },
      { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80", alt: "Habitacion del apart", sortOrder: 3 },
    ],
  },
  {
    name: "Cabana Premium Arroyo",
    slug: "cabania-premium-arroyo",
    shortDescription:
      "Experiencia boutique con living generoso, tonos tierra y atmosfera de descanso profundo.",
    description:
      "La unidad mas exclusiva del complejo. Suma una zona de estar amplia, galeria exterior privada y amenidades pensadas para estancias largas o escapadas de bienestar.",
    pricePerNight: "259000",
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: 2,
    petsAllowed: true,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isActive: true,
    isFeatured: false,
    sortOrder: 3,
    policies:
      "Requiere sena minima para confirmar la reserva.\nAdmite mascotas pequenas bajo aprobacion.\nLate check-out sujeto a disponibilidad.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    amenityNames: ["Piscina termal", "Quincho y asador", "Cocina equipada", "Pet friendly", "Smart TV", "Entorno natural"],
    images: [
      { url: "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1400&q=80", alt: "Cabana premium y entorno", sortOrder: 1 },
      { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80", alt: "Sala de estar premium", sortOrder: 2 },
      { url: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1400&q=80", alt: "Zona exterior con piscina", sortOrder: 3 },
    ],
  },
] as const;

async function main() {
  await prisma.payment.deleteMany();
  await prisma.reservationGuestData.deleteMany();
  await prisma.reservation.deleteMany();
  await prisma.availabilityBlock.deleteMany();
  await prisma.accommodationVideo.deleteMany();
  await prisma.accommodationImage.deleteMany();
  await prisma.accommodationAmenity.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.adminUser.deleteMany();
  await prisma.amenity.deleteMany();
  await prisma.accommodation.deleteMany();

  const admin = await prisma.adminUser.create({
    data: {
      fullName: "Administrador Cabanas Inn",
      email: "admin@cabanasinn.com",
      passwordHash: "$2b$12$BvQK1K2dA6QvJ3D4N6qA9eM4VKuJp5vD2K7DgkM4r8d8j9W0P9Rri",
      role: AdminRole.SUPER_ADMIN,
    },
  });

  const amenityMap = new Map<string, { id: string }>();
  for (const amenity of amenityCatalog) {
    const created = await prisma.amenity.create({ data: amenity });
    amenityMap.set(amenity.name, created);
  }

  const createdAccommodations = [];
  for (const item of accommodations) {
    const created = await prisma.accommodation.create({
      data: {
        name: item.name,
        slug: item.slug,
        shortDescription: item.shortDescription,
        description: item.description,
        pricePerNight: item.pricePerNight,
        maxGuests: item.maxGuests,
        bedrooms: item.bedrooms,
        bathrooms: item.bathrooms,
        petsAllowed: item.petsAllowed,
        checkInTime: item.checkInTime,
        checkOutTime: item.checkOutTime,
        isActive: item.isActive,
        isFeatured: item.isFeatured,
        sortOrder: item.sortOrder,
        policies: item.policies,
        images: {
          create: item.images.map((image) => ({ ...image })),
        },
        video: {
          create: {
            url: item.videoUrl,
          },
        },
        amenities: {
          create: item.amenityNames
            .map((name) => amenityMap.get(name))
            .filter((value): value is { id: string } => Boolean(value))
            .map((amenity) => ({
              amenity: {
                connect: { id: amenity.id },
              },
            })),
        },
      },
    });

    createdAccommodations.push(created);
  }

  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        fullName: "Valentina Acosta",
        email: "valentina@example.com",
        phone: "+54 9 381 555-1122",
      },
    }),
    prisma.customer.create({
      data: {
        fullName: "Martin Figueroa",
        email: "martin@example.com",
        phone: "+54 9 381 555-2211",
      },
    }),
    prisma.customer.create({
      data: {
        fullName: "Carla Gomez",
        email: "carla@example.com",
        phone: "+54 9 381 555-3344",
      },
    }),
  ]);

  const reservationA = await prisma.reservation.create({
    data: {
      accommodationId: createdAccommodations[0].id,
      customerId: customers[0].id,
      checkIn: addDays(today, 2),
      checkOut: addDays(today, 5),
      guests: 2,
      nights: 3,
      subtotal: "504000",
      depositAmount: "151200",
      pendingAmount: "352800",
      totalAmount: "504000",
      reservationStatus: ReservationStatus.RESERVED_DEPOSIT,
      paymentStatus: PaymentStatus.APPROVED,
      paymentChoice: PaymentChoice.DEPOSIT,
      guestData: {
        create: {
          customerId: customers[0].id,
          fullName: customers[0].fullName,
          email: customers[0].email,
          phone: customers[0].phone,
        },
      },
      payments: {
        create: {
          provider: PaymentProvider.MERCADO_PAGO,
          amount: "151200",
          status: PaymentStatus.APPROVED,
          externalReference: "MP-DEMO-1001",
          paidAt: addDays(today, -1),
          rawData: { mode: "demo", paymentType: "deposit" },
        },
      },
    },
  });

  await prisma.reservation.create({
    data: {
      accommodationId: createdAccommodations[1].id,
      customerId: customers[1].id,
      checkIn: addDays(today, 7),
      checkOut: addDays(today, 11),
      guests: 4,
      nights: 4,
      subtotal: "856000",
      depositAmount: "256800",
      pendingAmount: "599200",
      totalAmount: "856000",
      reservationStatus: ReservationStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
      paymentChoice: PaymentChoice.DEPOSIT,
      guestData: {
        create: {
          customerId: customers[1].id,
          fullName: customers[1].fullName,
          email: customers[1].email,
          phone: customers[1].phone,
        },
      },
      payments: {
        create: {
          provider: PaymentProvider.MERCADO_PAGO,
          amount: "256800",
          status: PaymentStatus.PENDING,
          externalReference: "MP-DEMO-1002",
          rawData: { mode: "demo", paymentType: "deposit" },
        },
      },
    },
  });

  await prisma.reservation.create({
    data: {
      accommodationId: createdAccommodations[2].id,
      customerId: customers[2].id,
      checkIn: addDays(today, 1),
      checkOut: addDays(today, 4),
      guests: 3,
      nights: 3,
      subtotal: "777000",
      depositAmount: "233100",
      pendingAmount: "0",
      totalAmount: "777000",
      reservationStatus: ReservationStatus.PAID_TOTAL,
      paymentStatus: PaymentStatus.APPROVED,
      paymentChoice: PaymentChoice.TOTAL,
      guestData: {
        create: {
          customerId: customers[2].id,
          fullName: customers[2].fullName,
          email: customers[2].email,
          phone: customers[2].phone,
        },
      },
      payments: {
        create: {
          provider: PaymentProvider.MERCADO_PAGO,
          amount: "777000",
          status: PaymentStatus.APPROVED,
          externalReference: "MP-DEMO-1003",
          paidAt: addDays(today, -6),
          rawData: { mode: "demo", paymentType: "total" },
        },
      },
    },
  });

  await prisma.availabilityBlock.createMany({
    data: [
      {
        accommodationId: createdAccommodations[1].id,
        startDate: addDays(today, 14),
        endDate: addDays(today, 18),
        reason: "Mantenimiento de piscina privada",
        createdById: admin.id,
      },
      {
        accommodationId: createdAccommodations[0].id,
        startDate: addDays(today, 10),
        endDate: addDays(today, 12),
        reason: "Bloqueo operativo",
        createdById: admin.id,
      },
    ],
  });

  console.log("Seed real aplicado en Neon.");
  console.log(`Admin demo: ${admin.email}`);
  console.log(`Reserva demo principal: ${reservationA.id}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
