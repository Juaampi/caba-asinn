import { Prisma, ReservationStatus as PrismaReservationStatus } from "@prisma/client";
import {
  differenceInCalendarDays,
  endOfDay,
  isBefore,
  startOfDay,
} from "date-fns";

import { prisma } from "@/lib/prisma";
import type {
  Accommodation,
  DashboardMetrics,
  ReservationWithContext,
  SearchAccommodation,
} from "@/lib/types";

export type SearchFilters = {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  petsAllowed?: boolean;
  bedrooms?: number;
};

const accommodationInclude = {
  images: {
    orderBy: {
      sortOrder: "asc",
    },
  },
  video: true,
  amenities: {
    include: {
      amenity: true,
    },
  },
} satisfies Prisma.AccommodationInclude;

type AccommodationRecord = Prisma.AccommodationGetPayload<{
  include: typeof accommodationInclude;
}>;

function toNumber(value: Prisma.Decimal | number | string) {
  return Number(value);
}

function mapAccommodation(record: AccommodationRecord): Accommodation {
  const amenityNames = record.amenities.map(({ amenity }) => amenity.name);
  const badges = [
    ...(record.isFeatured ? ["Destacada"] : []),
    ...(record.petsAllowed ? ["Pet friendly"] : []),
    ...amenityNames.slice(0, 3),
  ];

  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    shortDescription: record.shortDescription,
    description: record.description,
    pricePerNight: toNumber(record.pricePerNight),
    maxGuests: record.maxGuests,
    bedrooms: record.bedrooms,
    bathrooms: record.bathrooms,
    petsAllowed: record.petsAllowed,
    checkInTime: record.checkInTime,
    checkOutTime: record.checkOutTime,
    isFeatured: record.isFeatured,
    isActive: record.isActive,
    sortOrder: record.sortOrder,
    policies: record.policies
      .split("\n")
      .map((policy) => policy.trim())
      .filter(Boolean),
    amenities: record.amenities.map(({ amenity }) => ({
      id: amenity.id,
      name: amenity.name,
      icon: amenity.icon,
    })),
    images: record.images.map((image) => ({
      url: image.url,
      alt: image.alt,
    })),
    videoUrl: record.video?.url ?? null,
    badges: Array.from(new Set(badges)).slice(0, 4),
  };
}

export function isValidDateRange(checkIn?: string, checkOut?: string) {
  if (!checkIn || !checkOut) return false;
  return isBefore(new Date(checkIn), new Date(checkOut));
}

export async function getFeaturedAccommodations() {
  const rows = await prisma.accommodation.findMany({
    where: {
      isActive: true,
      isFeatured: true,
    },
    include: accommodationInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    take: 3,
  });

  return rows.map(mapAccommodation);
}

export async function getAllAccommodations() {
  const rows = await prisma.accommodation.findMany({
    where: {
      isActive: true,
    },
    include: accommodationInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map(mapAccommodation);
}

export async function searchAccommodations(
  filters: SearchFilters,
): Promise<SearchAccommodation[]> {
  const guests = filters.guests ?? 1;
  const validRange = isValidDateRange(filters.checkIn, filters.checkOut);
  const checkInDate = filters.checkIn ? new Date(filters.checkIn) : undefined;
  const checkOutDate = filters.checkOut ? new Date(filters.checkOut) : undefined;

  const rows = await prisma.accommodation.findMany({
    where: {
      isActive: true,
      maxGuests: {
        gte: guests,
      },
      ...(filters.petsAllowed ? { petsAllowed: true } : {}),
      ...(filters.bedrooms
        ? {
            bedrooms: {
              gte: filters.bedrooms,
            },
          }
        : {}),
    },
    include: {
      ...accommodationInclude,
      reservations: validRange && checkInDate && checkOutDate
        ? {
            where: {
              reservationStatus: {
                notIn: [
                  PrismaReservationStatus.CANCELLED,
                  PrismaReservationStatus.EXPIRED,
                ],
              },
              checkIn: {
                lt: checkOutDate,
              },
              checkOut: {
                gt: checkInDate,
              },
            },
          }
        : false,
      blocks: validRange && checkInDate && checkOutDate
        ? {
            where: {
              startDate: {
                lt: checkOutDate,
              },
              endDate: {
                gt: checkInDate,
              },
            },
          }
        : false,
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows
    .filter((row) => {
      if (!validRange) return true;

      const reservationCount =
        "reservations" in row && Array.isArray(row.reservations)
          ? row.reservations.length
          : 0;
      const blockCount =
        "blocks" in row && Array.isArray(row.blocks) ? row.blocks.length : 0;

      return reservationCount === 0 && blockCount === 0;
    })
    .map((row) => {
      const accommodation = mapAccommodation(row);
      const totalNights =
        validRange && checkInDate && checkOutDate
          ? differenceInCalendarDays(checkOutDate, checkInDate)
          : 1;

      return {
        ...accommodation,
        totalNights,
        estimatedTotal: accommodation.pricePerNight * totalNights,
      };
    });
}

export async function getAccommodationBySlug(slug: string) {
  const row = await prisma.accommodation.findUnique({
    where: {
      slug,
      isActive: true,
    },
    include: accommodationInclude,
  });

  return row ? mapAccommodation(row) : null;
}

export async function getReservationsWithContext(): Promise<ReservationWithContext[]> {
  const rows = await prisma.reservation.findMany({
    include: {
      accommodation: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      customer: true,
    },
    orderBy: [{ checkIn: "asc" }, { createdAt: "desc" }],
  });

  return rows.map((reservation) => ({
    id: reservation.id,
    accommodationId: reservation.accommodationId,
    customerId: reservation.customerId,
    checkIn: reservation.checkIn.toISOString(),
    checkOut: reservation.checkOut.toISOString(),
    guests: reservation.guests,
    nights: reservation.nights,
    totalAmount: toNumber(reservation.totalAmount),
    depositAmount: toNumber(reservation.depositAmount),
    pendingAmount: toNumber(reservation.pendingAmount),
    reservationStatus: reservation.reservationStatus,
    paymentStatus: reservation.paymentStatus,
    paymentChoice: reservation.paymentChoice,
    createdAt: reservation.createdAt.toISOString(),
    notes: reservation.notes ?? undefined,
    accommodation: reservation.accommodation,
    customer: reservation.customer,
  }));
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const today = new Date();
  const [todayReservations, upcomingArrivals, allReservations, activeUnits] =
    await Promise.all([
      prisma.reservation.count({
        where: {
          createdAt: {
            gte: startOfDay(today),
            lte: endOfDay(today),
          },
        },
      }),
      prisma.reservation.count({
        where: {
          reservationStatus: {
            notIn: [
              PrismaReservationStatus.CANCELLED,
              PrismaReservationStatus.EXPIRED,
            ],
          },
          checkIn: {
            gte: startOfDay(today),
          },
        },
      }),
      prisma.reservation.findMany({
        where: {
          reservationStatus: {
            notIn: [
              PrismaReservationStatus.CANCELLED,
              PrismaReservationStatus.EXPIRED,
            ],
          },
        },
        select: {
          accommodationId: true,
          totalAmount: true,
          paymentStatus: true,
        },
      }),
      prisma.accommodation.count({
        where: {
          isActive: true,
        },
      }),
    ]);

  const occupiedIds = new Set(allReservations.map((reservation) => reservation.accommodationId));
  const income = allReservations.reduce(
    (sum, reservation) => sum + toNumber(reservation.totalAmount),
    0,
  );
  const pendingPayments = allReservations.filter(
    (reservation) => reservation.paymentStatus === "PENDING",
  ).length;

  return {
    todayReservations,
    upcomingArrivals,
    occupancy: activeUnits ? Math.round((occupiedIds.size / activeUnits) * 100) : 0,
    income,
    pendingPayments,
    activeUnits,
  };
}

export async function getAvailabilityBlocks() {
  return prisma.availabilityBlock.findMany({
    include: {
      accommodation: {
        select: {
          id: true,
          name: true,
          checkInTime: true,
          checkOutTime: true,
        },
      },
    },
    orderBy: [{ startDate: "asc" }, { createdAt: "desc" }],
  });
}
