import { addDays } from "date-fns";

import type {
  Accommodation,
  AvailabilityBlock,
  Customer,
  Reservation,
} from "@/lib/types";

const today = new Date("2026-04-20T12:00:00.000Z");

export const siteConfig = {
  name: "Cabanas Inn",
  address: "Manuel Taboada s/n, Termas de Rio Hondo, Santiago del Estero",
  phone: "+54 9 381 419-8792",
  email: "reservas@cabanasinn.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Manuel+Taboada+s%2Fn%2C+Termas+de+Rio+Hondo",
  instagram: "https://instagram.com/lascanasinn",
};

export const amenities = [
  { id: "wifi", name: "Wi-Fi premium", icon: "Wifi" },
  { id: "pool", name: "Piscina termal", icon: "Waves" },
  { id: "parking", name: "Parking privado", icon: "ParkingCircle" },
  { id: "grill", name: "Quincho y asador", icon: "ChefHat" },
  { id: "kitchen", name: "Cocina equipada", icon: "UtensilsCrossed" },
  { id: "pet", name: "Pet friendly", icon: "PawPrint" },
  { id: "tv", name: "Smart TV", icon: "MonitorPlay" },
  { id: "nature", name: "Entorno natural", icon: "Trees" },
] as const;

export const accommodations: Accommodation[] = [
  {
    id: "acc-suite-termal",
    slug: "suite-termal-del-bosque",
    name: "Suite Termal del Bosque",
    shortDescription:
      "Un refugio cálido con piscina termal, deck privado y vistas abiertas al parque.",
    description:
      "Pensada para parejas o familias pequeñas, esta suite combina piedra, madera y textiles nobles. Cuenta con living integrado, cocina completa y acceso cercano a la piscina termal exterior.",
    pricePerNight: 168000,
    maxGuests: 4,
    bedrooms: 1,
    bathrooms: 1,
    petsAllowed: true,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isFeatured: true,
    isActive: true,
    sortOrder: 1,
    policies: [
      "Check-in desde las 15:00.",
      "Check-out hasta las 10:00.",
      "Mascotas bajo consulta previa.",
      "No se permite fumar dentro de la unidad.",
    ],
    amenities: [
      amenities[0],
      amenities[1],
      amenities[2],
      amenities[4],
      amenities[5],
      amenities[6],
    ],
    images: [
      { url: "/images/gallery-suite.svg", alt: "Suite termal del bosque" },
      { url: "/images/gallery-pool.svg", alt: "Piscina termal del complejo" },
      { url: "/images/gallery-landscape.svg", alt: "Paisaje natural del entorno" },
    ],
    videoUrl: "https://www.youtube.com/embed/Scxs7L0vhZ4",
    badges: ["Destacada", "Piscina termal", "Pet friendly"],
  },
  {
    id: "acc-familiar-manantial",
    slug: "apart-familiar-manantial",
    name: "Apart Familiar Manantial",
    shortDescription:
      "Amplio, funcional y rodeado de algarrobos. Ideal para una escapada sin apuros.",
    description:
      "Un apart de escala familiar con comedor luminoso, cocina independiente y cercanía directa al solarium. Su distribución permite viajar cómodamente con chicos y disfrutar del complejo durante todo el año.",
    pricePerNight: 214000,
    maxGuests: 6,
    bedrooms: 2,
    bathrooms: 2,
    petsAllowed: false,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isFeatured: true,
    isActive: true,
    sortOrder: 2,
    policies: [
      "Incluye una cochera por reserva.",
      "No admite mascotas.",
      "Se solicita silencio nocturno a partir de las 23:00.",
    ],
    amenities: [
      amenities[0],
      amenities[1],
      amenities[2],
      amenities[3],
      amenities[4],
      amenities[7],
    ],
    images: [
      { url: "/images/gallery-pool.svg", alt: "Piscina y solarium" },
      { url: "/images/gallery-suite.svg", alt: "Interior del apart" },
      { url: "/images/gallery-landscape.svg", alt: "Parque y algarrobos" },
    ],
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    badges: ["Familiar", "2 banos", "Parque"],
  },
  {
    id: "acc-premium-arroyo",
    slug: "cabania-premium-arroyo",
    name: "Cabana Premium Arroyo",
    shortDescription:
      "Experiencia boutique con living generoso, tonos tierra y atmósfera de descanso profundo.",
    description:
      "La unidad más exclusiva del complejo. Suma una zona de estar amplia, galería exterior privada y amenidades pensadas para estancias largas o escapadas de bienestar.",
    pricePerNight: 259000,
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: 2,
    petsAllowed: true,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    isFeatured: false,
    isActive: true,
    sortOrder: 3,
    policies: [
      "Requiere sena minima para confirmar la reserva.",
      "Admite mascotas pequenas bajo aprobacion.",
      "Late check-out sujeto a disponibilidad.",
    ],
    amenities: [
      amenities[0],
      amenities[1],
      amenities[2],
      amenities[3],
      amenities[4],
      amenities[5],
      amenities[6],
      amenities[7],
    ],
    images: [
      { url: "/images/gallery-landscape.svg", alt: "Cabana premium y entorno" },
      { url: "/images/gallery-suite.svg", alt: "Sala de estar premium" },
      { url: "/images/gallery-pool.svg", alt: "Piscina termal exterior" },
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    badges: ["Premium", "Galeria privada", "Escapada wellness"],
  },
];

export const customers: Customer[] = [
  {
    id: "cus-1",
    fullName: "Valentina Acosta",
    email: "valentina@example.com",
    phone: "+54 9 381 555-1122",
  },
  {
    id: "cus-2",
    fullName: "Martin Figueroa",
    email: "martin@example.com",
    phone: "+54 9 381 555-2211",
  },
  {
    id: "cus-3",
    fullName: "Carla Gomez",
    email: "carla@example.com",
    phone: "+54 9 381 555-3344",
  },
];

export const reservations: Reservation[] = [
  {
    id: "res-1001",
    accommodationId: "acc-suite-termal",
    customerId: "cus-1",
    checkIn: addDays(today, 2).toISOString(),
    checkOut: addDays(today, 5).toISOString(),
    guests: 2,
    nights: 3,
    totalAmount: 504000,
    depositAmount: 151200,
    pendingAmount: 352800,
    reservationStatus: "RESERVED_DEPOSIT",
    paymentStatus: "APPROVED",
    paymentChoice: "DEPOSIT",
    createdAt: addDays(today, -1).toISOString(),
  },
  {
    id: "res-1002",
    accommodationId: "acc-familiar-manantial",
    customerId: "cus-2",
    checkIn: addDays(today, 7).toISOString(),
    checkOut: addDays(today, 11).toISOString(),
    guests: 4,
    nights: 4,
    totalAmount: 856000,
    depositAmount: 256800,
    pendingAmount: 599200,
    reservationStatus: "PENDING",
    paymentStatus: "PENDING",
    paymentChoice: "DEPOSIT",
    createdAt: addDays(today, -2).toISOString(),
  },
  {
    id: "res-1003",
    accommodationId: "acc-premium-arroyo",
    customerId: "cus-3",
    checkIn: addDays(today, 1).toISOString(),
    checkOut: addDays(today, 4).toISOString(),
    guests: 3,
    nights: 3,
    totalAmount: 777000,
    depositAmount: 233100,
    pendingAmount: 0,
    reservationStatus: "PAID_TOTAL",
    paymentStatus: "APPROVED",
    paymentChoice: "TOTAL",
    createdAt: addDays(today, -6).toISOString(),
  },
];

export const availabilityBlocks: AvailabilityBlock[] = [
  {
    id: "block-1",
    accommodationId: "acc-familiar-manantial",
    startDate: addDays(today, 14).toISOString(),
    endDate: addDays(today, 18).toISOString(),
    reason: "Mantenimiento de piscina privada",
  },
  {
    id: "block-2",
    accommodationId: "acc-suite-termal",
    startDate: addDays(today, 10).toISOString(),
    endDate: addDays(today, 12).toISOString(),
    reason: "Bloqueo operativo",
  },
];
