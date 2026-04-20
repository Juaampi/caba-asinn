import { clsx, type ClassValue } from "clsx";
import { differenceInCalendarDays, format } from "date-fns";
import { es } from "date-fns/locale";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: string | Date, pattern = "d MMM") {
  return format(new Date(value), pattern, { locale: es });
}

export function getNightCount(checkIn?: string, checkOut?: string) {
  if (!checkIn || !checkOut) return 0;
  return differenceInCalendarDays(new Date(checkOut), new Date(checkIn));
}
