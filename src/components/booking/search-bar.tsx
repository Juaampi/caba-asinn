"use client";

import { CalendarDays, Search, Users } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  compact?: boolean;
  defaultValues?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  };
};

export function SearchBar({ compact = false, defaultValues }: SearchBarProps) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState(defaultValues?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(defaultValues?.checkOut ?? "");
  const [guests, setGuests] = useState(defaultValues?.guests ?? "2");
  const [error, setError] = useState("");

  function onSubmit(formData: FormData) {
    const formCheckIn = String(formData.get("checkIn") ?? "");
    const formCheckOut = String(formData.get("checkOut") ?? "");
    const formGuests = String(formData.get("guests") ?? "2");

    if (!formCheckIn || !formCheckOut) {
      setError("Elegi fecha de ingreso y salida.");
      return;
    }

    if (new Date(formCheckOut) <= new Date(formCheckIn)) {
      setError("La salida debe ser posterior al check-in.");
      return;
    }

    const params = new URLSearchParams({
      checkIn: formCheckIn,
      checkOut: formCheckOut,
      guests: formGuests,
    });

    setError("");
    router.push(`/buscar?${params.toString()}`);
  }

  return (
    <form
      action={onSubmit}
      className={cn(
        "w-full rounded-[28px] border shadow-[0_24px_48px_rgba(15,23,42,0.16)]",
        compact
          ? "border-line bg-white p-3"
          : "border-[#febb02] bg-[#0f2744] p-3 text-white",
      )}
    >
      <div
        className={cn(
          "grid gap-3",
          compact
            ? "md:grid-cols-[1fr_1fr_210px_160px]"
            : "xl:grid-cols-[1fr_1fr_220px_180px]",
        )}
      >
        <label className="rounded-[22px] bg-white px-4 py-3 text-foreground">
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
            <CalendarDays className="h-4 w-4 text-brand-blue" />
            Check-in
          </span>
          <input
            type="date"
            name="checkIn"
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            className="mt-2 w-full bg-transparent text-base font-semibold outline-none"
          />
        </label>
        <label className="rounded-[22px] bg-white px-4 py-3 text-foreground">
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
            <CalendarDays className="h-4 w-4 text-brand-blue" />
            Check-out
          </span>
          <input
            type="date"
            name="checkOut"
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="mt-2 w-full bg-transparent text-base font-semibold outline-none"
          />
        </label>
        <label className="rounded-[22px] bg-white px-4 py-3 text-foreground">
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
            <Users className="h-4 w-4 text-brand-blue" />
            Huespedes
          </span>
          <select
            name="guests"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className="mt-2 w-full bg-transparent text-base font-semibold outline-none"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1} personas
              </option>
            ))}
          </select>
        </label>
        <Button
          type="submit"
          className={cn(
            "h-full min-h-16 gap-2 rounded-[22px] border-0",
            compact ? "" : "bg-[#febb02] text-[#12253f] hover:bg-[#e9ab00]",
          )}
        >
          <Search className="h-4 w-4" />
          Buscar
        </Button>
      </div>
      {error ? (
        <p className={cn("px-1 pt-3 text-sm", compact ? "text-brand-red" : "text-[#ffe3a5]")}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
