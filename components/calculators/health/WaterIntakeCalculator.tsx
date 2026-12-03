"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculateWaterIntake,
  ClimateType,
  poundsToKg,
  UnitSystem,
  WaterIntakeResult,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function WaterIntakeCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.waterIntake;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [weight, setWeight] = useState("68");
  const [exerciseMins, setExerciseMins] = useState("30");
  const [climate, setClimate] = useState<ClimateType>("temperate");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WaterIntakeResult | null>(() =>
    calculateWaterIntake(68, 30, "temperate")
  );

  const runCalculation = (
    nUnit = unit,
    nWt = weight,
    nEx = exerciseMins,
    nClim = climate
  ) => {
    trackEvent("calculator_used", { calculator: "water-intake-calculator" });
    const wtUnit = nUnit === "metric" ? "kg" : "lb";
    const pW = parseNumberInput(
      nWt,
      formatTemplate(c.weightValidation, { unit: wtUnit }),
      {
        min: nUnit === "metric" ? 20 : 44,
        max: nUnit === "metric" ? 350 : 770,
        locale,
        messages: ui.validation,
      }
    );
    if (!pW.ok) {
      setError(pW.error);
      setResult(null);
      return;
    }
    const pEx = parseNumberInput(
      nEx === "" ? "0" : nEx,
      c.exerciseValidation,
      {
        min: 0,
        max: 480,
        integer: true,
        locale,
        messages: ui.validation,
      }
    );
    if (!pEx.ok) {
      setError(pEx.error);
      setResult(null);
      return;
    }
    const kg = nUnit === "metric" ? pW.value : poundsToKg(pW.value);
    try {
      const res = calculateWaterIntake(kg, pEx.value, nClim);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "water-intake-calculator",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    const def = unit === "metric" ? "68" : "150";
    setWeight(def);
    setExerciseMins("30");
    setClimate("temperate");
    runCalculation(unit, def, "30", "temperate");
  };

  const litersFormatted = result
    ? formatLocalizedNumber(result.litersPerDay, intlLocale, 2)
    : "";
  const flOzFormatted = result
    ? formatLocalizedNumber(result.fluidOuncesPerDay, intlLocale, 0)
    : "";
  const cupsFormattedNum = result
    ? formatLocalizedNumber(result.cups8OzPerDay, intlLocale, 1)
    : "";
  const wtUnit = unit === "metric" ? "kg" : "lb";

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result
          ? formatTemplate(c.shareTemplate, {
              liters: litersFormatted,
              flOz: flOzFormatted,
              cups: cupsFormattedNum,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.litersPerDay}
                </p>
                <p className="text-3xl font-bold text-slate-900">
                  {litersFormatted} L
                </p>
                <p className="text-xs text-slate-600">
                  {formatLocalizedNumber(result.millilitersPerDay, intlLocale, 0)} {c.mlUnit}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.usFluidOunces}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {flOzFormatted} {c.flOzUnit}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.cups8Oz}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatTemplate(c.cupsFormatted, { cups: cupsFormattedNum })}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">{c.disclaimer}</p>
          </div>
        )
      }
    >
      <div>
        <span className="block text-sm font-semibold text-slate-800 mb-1.5">
          {s.unitsLabel}
        </span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          {(["metric", "imperial"] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => {
                setUnit(u);
                const def = u === "metric" ? "68" : "150";
                setWeight(def);
                runCalculation(u, def, exerciseMins, climate);
              }}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                unit === u
                  ? "bg-white text-slate-900 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {u === "metric" ? s.metricKg : s.imperialLb}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="wat-wt" className="block text-sm font-semibold text-slate-800">
            {formatTemplate(c.weightLabel, { unit: wtUnit })}
          </label>
          <input
            id="wat-wt"
            type="text"
            inputMode="decimal"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              runCalculation(unit, e.target.value, exerciseMins, climate);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="wat-ex" className="block text-sm font-semibold text-slate-800">
            {c.exerciseLabel}
          </label>
          <input
            id="wat-ex"
            type="text"
            inputMode="numeric"
            value={exerciseMins}
            onChange={(e) => {
              setExerciseMins(e.target.value);
              runCalculation(unit, weight, e.target.value, climate);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="wat-clim" className="block text-sm font-semibold text-slate-800">
            {c.climateLabel}
          </label>
          <select
            id="wat-clim"
            value={climate}
            onChange={(e) => {
              const nextClim = e.target.value as ClimateType;
              setClimate(nextClim);
              runCalculation(unit, weight, exerciseMins, nextClim);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="temperate">{c.climates.temperate}</option>
            <option value="warm">{c.climates.warm}</option>
          </select>
        </div>
      </div>
    </CalculatorShell>
  );
}
