export type Amenity = {
  id: string;
  name: string;
  icon: string;
};

export type Accommodation = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  petsAllowed: boolean;
  checkInTime: string;
  checkOutTime: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
  policies: string[];
  amenities: Amenity[];
  images: { url: string; alt: string }[];
  videoUrl?: string | null;
  badges: string[];
};

export type ReservationStatus =
  | "PENDING"
  | "RESERVED_DEPOSIT"
  | "PAID_TOTAL"
  | "CANCELLED"
  | "EXPIRED";

export type PaymentStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "REFUNDED"
  | "EXPIRED";

export type PaymentChoice = "DEPOSIT" | "TOTAL";

export type Reservation = {
  id: string;
  accommodationId: string;
  customerId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  totalAmount: number;
  depositAmount: number;
  pendingAmount: number;
  reservationStatus: ReservationStatus;
  paymentStatus: PaymentStatus;
  paymentChoice: PaymentChoice;
  createdAt: string;
  notes?: string;
};

export type Customer = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
};

export type AvailabilityBlock = {
  id: string;
  accommodationId: string;
  startDate: string;
  endDate: string;
  reason: string;
};

export type SearchAccommodation = Accommodation & {
  estimatedTotal: number;
  totalNights: number;
};

export type ReservationWithContext = Reservation & {
  accommodation?: {
    id: string;
    name: string;
    slug: string;
  };
  customer?: Customer;
};

export type DashboardMetrics = {
  todayReservations: number;
  upcomingArrivals: number;
  occupancy: number;
  income: number;
  pendingPayments: number;
  activeUnits: number;
};
