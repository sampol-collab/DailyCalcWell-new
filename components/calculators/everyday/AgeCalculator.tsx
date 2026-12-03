"use client";

import { useEffect, useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { DatePicker } from "@/components/ui/DatePicker";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import { AgeResult, calculateExactAge } from "@/lib/calculations/everyday";
import { LAST_EDITORIAL_REVIEW } from "@/lib/constants/calculators";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatISODateUTC,
  formatLocalizedNumber,
  formatTemplate,
  parseISODateUTC,
} from "@/lib/validation/inputs";

const STATIC_BASE_DATE = parseISODateUTC(LAST_EDITORIAL_REVIEW).ok
  ? (parseISODateUTC(LAST_EDITORIAL_REVIEW) as { ok: true; value: Date }).value
  : new Date(Date.UTC(2026, 10, 24));

function yearsAgoISO(yearsAgo: number, base: Date = STATIC_BASE_DATE): string {
  return formatISODateUTC(
    new Date(
      Date.UTC(
        base.getUTCFullYear() - yearsAgo,
        base.getUTCMonth(),
        Math.min(base.getUTCDate(), 28)
      )
    )
  );
}

function todayUTC(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

function todayISO(): string {
  return formatISODateUTC(todayUTC());
}

export function AgeCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.age;

  const [dob, setDob] = useState("1995-05-15");
  const [asOf, setAsOf] = useState(LAST_EDITORIAL_REVIEW);
  const [maxYear, setMaxYear] = useState(STATIC_BASE_DATE.getUTCFullYear());
  const [presets, setPresets] = useState(() => [
    { label: formatTemplate(c.presetYearsAgo, { years: 18 }), iso: yearsAgoISO(18, STATIC_BASE_DATE) },
    { label: formatTemplate(c.presetYearsAgo, { years: 25 }), iso: yearsAgoISO(25, STATIC_BASE_DATE) },
    { label: formatTemplate(c.presetYearsAgo, { years: 30 }), iso: yearsAgoISO(30, STATIC_BASE_DATE) },
    { label: formatTemplate(c.presetYearsAgo, { years: 50 }), iso: yearsAgoISO(50, STATIC_BASE_DATE) },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AgeResult | null>(() => {
    const d1 = parseISODateUTC("1995-05-15", c.dobInputLabel, ui.validation);
    const d2 = parseISODateUTC(LAST_EDITORIAL_REVIEW, c.asOfInputLabel, ui.validation);
    return d1.ok && d2.ok ? calculateExactAge(d1.value, d2.value, intlLocale) : null;
  });

  useEffect(() => {
    const now = todayUTC();
    const iso = formatISODateUTC(now);
    setAsOf(iso);
    setMaxYear(now.getUTCFullYear());
    setPresets([
      { label: formatTemplate(c.presetYearsAgo, { years: 18 }), iso: yearsAgoISO(18, now) },
      { label: formatTemplate(c.presetYearsAgo, { years: 25 }), iso: yearsAgoISO(25, now) },
      { label: formatTemplate(c.presetYearsAgo, { years: 30 }), iso: yearsAgoISO(30, now) },
      { label: formatTemplate(c.presetYearsAgo, { years: 50 }), iso: yearsAgoISO(50, now) },
    ]);
    const d1 = parseISODateUTC("1995-05-15", c.dobInputLabel, ui.validation);
    if (d1.ok) {
      setResult(calculateExactAge(d1.value, now, intlLocale));
    }
  }, [c.dobInputLabel, c.presetYearsAgo, intlLocale, ui.validation]);

  const runCalculation = (nextDob = dob, nextAsOf = asOf) => {
    trackEvent("calculator_used", { calculator: "age-calculator" });
    const parsedDob = parseISODateUTC(nextDob, c.dobInputLabel, ui.validation);
    if (!parsedDob.ok) {
      setError(parsedDob.error);
      setResult(null);
      return;
    }
    const parsedAsOf = parseISODateUTC(nextAsOf, c.asOfInputLabel, ui.validation);
    if (!parsedAsOf.ok) {
      setError(parsedAsOf.error);
      setResult(null);
      return;
    }
    try {
      const res = calculateExactAge(parsedDob.value, parsedAsOf.value, intlLocale);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "age-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidDates));
      setResult(null);
    }
  };

  const handleReset = () => {
    const today = todayISO();
    setDob("1995-05-15");
    setAsOf(today);
    runCalculation("1995-05-15", today);
  };

  const ageFormatted = result
    ? formatTemplate(c.ageFormatted, {
        years: formatLocalizedNumber(result.years, intlLocale, 0),
        months: formatLocalizedNumber(result.months, intlLocale, 0),
        days: formatLocalizedNumber(result.days, intlLocale, 0),
      })
    : "";

  const totalDaysFormatted = result
    ? formatLocalizedNumber(result.totalDays, intlLocale, 0)
    : "";
  const daysUntilFormatted = result
    ? formatLocalizedNumber(result.daysUntilNextBirthday, intlLocale, 0)
    : "";

  const shareText = result
    ? formatTemplate(c.shareTemplate, {
        age: ageFormatted,
        totalDays: totalDaysFormatted,
        daysUntil: daysUntilFormatted,
      })
    : undefined;

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={shareText}
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.exactAgeHeading}
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                {ageFormatted}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-sky-200 pt-3">
              <div>
                <p className="text-xs font-medium text-slate-600">{c.totalDaysLived}</p>
                <p className="text-lg font-bold text-slate-900">
                  {totalDaysFormatted} {s.daysUnit}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600">{c.nextBirthday}</p>
                <p className="text-lg font-bold text-slate-900">
                  {result.nextBirthdayReadable}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600">
                  {c.daysUntilNextBirthday}
                </p>
                <p className="text-lg font-bold text-slate-900">
                  {daysUntilFormatted} {s.daysUnit}
                </p>
              </div>
            </div>
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="age-dob"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.dobLabel}
          </label>
          <DatePicker
            id="age-dob"
            ariaLabel={c.dobLabel}
            value={dob}
            minYear={1900}
            maxYear={maxYear}
            presets={presets}
            onChange={(nextDob) => {
              setDob(nextDob);
              runCalculation(nextDob, asOf);
            }}
          />
        </div>
        <div>
          <label
            htmlFor="age-as-of"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.asOfLabel}
          </label>
          <DatePicker
            id="age-as-of"
            ariaLabel={c.asOfLabel}
            value={asOf}
            minYear={1900}
            maxYear={2100}
            onChange={(nextAsOf) => {
              setAsOf(nextAsOf);
              runCalculation(dob, nextAsOf);
            }}
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
