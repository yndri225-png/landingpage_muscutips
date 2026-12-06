"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  MapPin,
} from "lucide-react";
import { GlassIcon } from "@/components/GlassIcon";

interface BookingCalendarProps {
  bookingUrl?: string;
  onSlotSelect?: (slotLabel: string | null) => void;
}

interface LocationPreset {
  id: string;
  label: string;
  timeZone: string;
  modeLabel: string;
}

const PRESETS: LocationPreset[] = [
  {
    id: "abidjan",
    label: "Abidjan (Côte d'Ivoire)",
    timeZone: "Africa/Abidjan",
    modeLabel: "Présentiel à Abidjan ou Visio",
  },
  {
    id: "paris",
    label: "Paris (France)",
    timeZone: "Europe/Paris",
    modeLabel: "Visioconférence",
  },
  {
    id: "montreal",
    label: "Montréal (Canada)",
    timeZone: "America/Toronto",
    modeLabel: "Visioconférence",
  },
];

// Créneaux de base d'Awa en heure d'Abidjan (GMT+0)
const BASE_SLOTS_GMT = [
  { hour: 9, minute: 0 },
  { hour: 11, minute: 0 },
  { hour: 14, minute: 30 },
  { hour: 16, minute: 30 },
  { hour: 18, minute: 0 },
];

const WEEKDAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function formatLocalSlot(
  year: number,
  month: number,
  day: number,
  gmtHour: number,
  gmtMinute: number,
  timeZone: string
): string {
  const utcDate = new Date(Date.UTC(year, month, day, gmtHour, gmtMinute));
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(utcDate);
}

const emptySubscribe = () => () => {};

export function BookingCalendar({
  bookingUrl,
  onSlotSelect,
}: BookingCalendarProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const detectedTz = useMemo(() => {
    if (!isClient) return "Africa/Abidjan";
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Abidjan";
  }, [isClient]);

  const todayInfo = useMemo(() => {
    if (!isClient) return null;
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
    };
  }, [isClient]);

  const [selectedPresetId, setSelectedPresetId] = useState<string>("auto");
  const [monthOffset, setMonthOffset] = useState<number>(0);
  const [pickedDay, setPickedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const currentMonth = useMemo(() => {
    if (!todayInfo) return null;
    const d = new Date(todayInfo.year, todayInfo.month + monthOffset, 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  }, [todayInfo, monthOffset]);

  const selectedDay = pickedDay ?? (monthOffset === 0 ? todayInfo?.day ?? null : 1);

  const activeLocation = useMemo(() => {
    if (selectedPresetId === "auto") {
      const matched = PRESETS.find((p) => p.timeZone === detectedTz);
      if (matched) return matched;
      return {
        id: "auto",
        label: `Votre fuseau (${detectedTz})`,
        timeZone: detectedTz,
        modeLabel:
          detectedTz === "Africa/Abidjan"
            ? "Présentiel à Abidjan ou Visio"
            : "Visioconférence",
      };
    }
    return PRESETS.find((p) => p.id === selectedPresetId) || PRESETS[0];
  }, [detectedTz, selectedPresetId]);

  const calendarDays = useMemo(() => {
    if (!currentMonth) return [];
    const { year, month } = currentMonth;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Lundi = 0 ... Dimanche = 6
    const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;

    const cells: Array<{ day: number | null; isPast: boolean; isSunday: boolean }> =
      [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({ day: null, isPast: true, isSunday: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      const isSunday = dateObj.getDay() === 0;
      const isPast = todayInfo
        ? new Date(year, month, day) <
          new Date(todayInfo.year, todayInfo.month, todayInfo.day)
        : false;
      cells.push({ day, isPast, isSunday });
    }

    return cells;
  }, [currentMonth, todayInfo]);

  const monthTitle = useMemo(() => {
    if (!currentMonth) return "";
    return new Intl.DateTimeFormat("fr-FR", {
      month: "long",
      year: "numeric",
    }).format(new Date(currentMonth.year, currentMonth.month, 1));
  }, [currentMonth]);

  const slotsForSelectedDay = useMemo(() => {
    if (!currentMonth || !selectedDay) return [];
    return BASE_SLOTS_GMT.map((slot) => ({
      gmt: `${String(slot.hour).padStart(2, "0")}:${String(slot.minute).padStart(2, "0")} GMT`,
      local: formatLocalSlot(
        currentMonth.year,
        currentMonth.month,
        selectedDay,
        slot.hour,
        slot.minute,
        activeLocation.timeZone
      ),
    }));
  }, [currentMonth, selectedDay, activeLocation.timeZone]);

  function handlePrevMonth() {
    if (!currentMonth || monthOffset <= 0) return;
    setSelectedSlot(null);
    setConfirmed(false);
    setMonthOffset((prev) => prev - 1);
    setPickedDay(null);
  }

  function handleNextMonth() {
    if (!currentMonth) return;
    setSelectedSlot(null);
    setConfirmed(false);
    setMonthOffset((prev) => prev + 1);
    setPickedDay(1);
  }

  if (bookingUrl) {
    const separator = bookingUrl.includes("?") ? "&" : "?";
    const localizedUrl = `${bookingUrl}${separator}timezone=${encodeURIComponent(activeLocation.timeZone)}`;

    return (
      <div className="mt-6 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-white">
        <iframe
          src={localizedUrl}
          title="Agenda de prise de rendez-vous avec Awa"
          className="h-[540px] w-full border-0"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-1 flex-col justify-between gap-5">
      {/* Barre de détection du lieu / fuseau horaire */}
      <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/85">
          <span className="inline-flex items-center gap-2 font-medium text-white">
            <GlassIcon size="xs">
              <Globe2 className="h-3.5 w-3.5 text-[#8f95ff]" />
            </GlassIcon>
            Lieu détecté : {activeLocation.label}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90">
            <MapPin className="h-3 w-3 text-[#8f95ff]" />
            {activeLocation.modeLabel}
          </span>
        </div>

        {/* Sélecteur rapide de lieu pour tester ou ajuster */}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedPresetId("auto");
              setSelectedSlot(null);
              setConfirmed(false);
              onSlotSelect?.(null);
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedPresetId === "auto"
                ? "bg-[#4a53ff] text-white"
                : "border border-white/15 bg-white/5 text-white/85 hover:bg-white/15"
            }`}
          >
            Auto ({detectedTz.split("/").pop()?.replace("_", " ")})
          </button>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSelectedPresetId(preset.id);
                setSelectedSlot(null);
                setConfirmed(false);
                onSlotSelect?.(null);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedPresetId === preset.id
                  ? "bg-[#4a53ff] text-white"
                  : "border border-white/15 bg-white/5 text-white/85 hover:bg-white/15"
              }`}
            >
              {preset.label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grille du calendrier */}
      <div className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Mois précédent"
            className="transition-transform active:scale-95"
          >
            <GlassIcon size="xs" className="rounded-full hover:bg-white/20">
              <ChevronLeft className="h-4 w-4" />
            </GlassIcon>
          </button>

          <p className="text-sm font-semibold capitalize text-white">
            {monthTitle || "Chargement..."}
          </p>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Mois suivant"
            className="transition-transform active:scale-95"
          >
            <GlassIcon size="xs" className="rounded-full hover:bg-white/20">
              <ChevronRight className="h-4 w-4" />
            </GlassIcon>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold tracking-wider text-white/85 uppercase">
          {WEEKDAYS.map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1.5">
          {calendarDays.map((cell, index) => {
            if (!cell.day) {
              return <div key={`empty-${index}`} className="h-9" />;
            }
            const disabled = cell.isPast || cell.isSunday;
            const isSelected = selectedDay === cell.day && !disabled;

            return (
              <button
                key={cell.day}
                type="button"
                disabled={disabled}
                onClick={() => {
                  setPickedDay(cell.day);
                  setSelectedSlot(null);
                  setConfirmed(false);
                  onSlotSelect?.(null);
                }}
                className={`h-9 rounded-xl text-sm font-medium transition-all ${
                  disabled
                    ? "cursor-not-allowed text-white/25"
                    : isSelected
                      ? "bg-[#4a53ff] font-semibold text-white shadow-[0_0_16px_rgba(74,83,255,0.45)]"
                      : "border border-white/10 bg-white/5 text-white hover:border-white/30 hover:bg-white/15"
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Créneaux horaires convertis à l'heure locale du visiteur */}
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-white/85 uppercase">
          <Clock className="h-3.5 w-3.5 text-[#8f95ff]" />
          <span>
            Créneaux disponibles ({activeLocation.timeZone})
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {slotsForSelectedDay.map((slot) => {
            const active = selectedSlot === slot.local;
            return (
              <button
                key={slot.gmt}
                type="button"
                onClick={() => {
                  setSelectedSlot(slot.local);
                  setConfirmed(false);
                  if (selectedDay && monthTitle) {
                    onSlotSelect?.(
                      `${selectedDay} ${monthTitle} à ${slot.local} (${activeLocation.timeZone} · ${activeLocation.modeLabel})`
                    );
                  }
                }}
                className={`rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition-all ${
                  active
                    ? "border-[#4a53ff] bg-[#4a53ff] text-white"
                    : "border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-white/35 hover:bg-white/15"
                }`}
              >
                {slot.local}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bouton de confirmation du créneau */}
      {confirmed && selectedDay && selectedSlot && currentMonth ? (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
          <div>
            <p className="font-semibold">
              Créneau pré-réservé : {selectedDay} {monthTitle} à {selectedSlot}
            </p>
            <p className="mt-1 text-xs text-emerald-100/85">
              Fuseau : {activeLocation.timeZone} · {activeLocation.modeLabel}.
              Indiquez votre e-mail dans le formulaire ci-contre pour recevoir
              le lien de confirmation.
            </p>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={!selectedSlot}
          onClick={() => {
            setConfirmed(true);
            if (selectedDay && selectedSlot && monthTitle) {
              onSlotSelect?.(
                `${selectedDay} ${monthTitle} à ${selectedSlot} (${activeLocation.timeZone} · ${activeLocation.modeLabel})`
              );
            }
          }}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/12 px-6 py-3.5 text-xs font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4a53ff] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <CalendarIcon className="h-4 w-4" />
          <span>
            {selectedSlot
              ? `Confirmer le créneau (${selectedSlot})`
              : "Sélectionnez une heure ci-dessus"}
          </span>
        </button>
      )}
    </div>
  );
}
