import { useEffect, useId, useRef, useState } from "react";

const MONTHS = [
  "január",
  "február",
  "március",
  "április",
  "május",
  "június",
  "július",
  "augusztus",
  "szeptember",
  "október",
  "november",
  "december",
];

const WEEKDAYS = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

const pad = (n: number) => String(n).padStart(2, "0");

// month: 0-11
const toISO = (year: number, month: number, day: number) =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

function parseISO(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);

  // Kiszűri az érvénytelen dátumokat (pl. 2026-02-31)
  const date = new Date(year, month, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

type DatePickerProps = {
  value: string; // "ÉÉÉÉ-HH-NN"
  onChange: (value: string) => void;
  label?: string;
  name?: string;
  id?: string;
};

export default function DatePicker({
  value,
  onChange,
  label = "Válassz egy dátumot!",
  name = "datum",
  id,
}: DatePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const selected = parseISO(value);
  const today = new Date();

  const [view, setView] = useState({
    year: selected?.year ?? today.getFullYear(),
    month: selected?.month ?? today.getMonth(),
  });

  // Kattintás a naptáron kívül / Escape: bezárás
  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const changeMonth = (delta: number) => {
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    onChange(next);

    // Ha érvényes dátumot írt be, a naptár is odaugrik
    const parsed = parseISO(next);
    if (parsed) setView({ year: parsed.year, month: parsed.month });
  };

  const pickDay = (day: number) => {
    onChange(toISO(view.year, view.month, day));
    setOpen(false);
  };

  // Hétfővel kezdődő rács: a hónap első napja előtti üres cellák
  const offset = (new Date(view.year, view.month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isSelected = (day: number) =>
    selected?.year === view.year &&
    selected.month === view.month &&
    selected.day === day;

  const isToday = (day: number) =>
    today.getFullYear() === view.year &&
    today.getMonth() === view.month &&
    today.getDate() === day;

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-sm text-text">
        {label}
      </label>

      <div ref={wrapperRef} className="relative">
        <input
          type="text"
          id={inputId}
          name={name}
          value={value}
          onChange={handleInput}
          placeholder="ÉÉÉÉ-HH-NN"
          pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
          maxLength={10}
          inputMode="numeric"
          autoComplete="off"
          required
          className="w-full rounded-md border border-border bg-surface px-3 py-2 pr-11 text-text placeholder:text-text-muted"
        />

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Naptár megnyitása"
          aria-expanded={open}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-dpd-red hover:text-dpd-dark-red"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 11h18" />
          </svg>
        </button>

        {open && (
          <div className="absolute left-0 top-full z-10 mt-2 w-72 rounded-lg border border-border bg-surface p-3 text-text shadow-lg">
            <div className="-mx-3 -mt-3 mb-2 flex items-center justify-between bg-dpd-red px-3 py-2 text-white">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Előző hónap"
                className="rounded px-2 py-1 hover:bg-dpd-dark-red"
              >
                &#10094;
              </button>

              <strong>
                {view.year}. {MONTHS[view.month]}
              </strong>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Következő hónap"
                className="rounded px-2 py-1 hover:bg-dpd-dark-red"
              >
                &#10095;
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-xs text-text-muted">
              {WEEKDAYS.map((d) => (
                <span key={d} className="py-1">
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {cells.map((day, i) =>
                day === null ? (
                  <span key={`empty-${i}`} />
                ) : (
                  <button
                    key={day}
                    type="button"
                    onClick={() => pickDay(day)}
                    aria-label={`${view.year}. ${MONTHS[view.month]} ${day}.`}
                    aria-pressed={isSelected(day)}
                    className={
                      "rounded py-1.5 text-sm " +
                      (isSelected(day)
                        ? "bg-dpd-red text-white"
                        : isToday(day)
                          ? "border border-dpd-red hover:bg-surface-alt"
                          : "hover:bg-surface-alt")
                    }
                  >
                    {day}
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
