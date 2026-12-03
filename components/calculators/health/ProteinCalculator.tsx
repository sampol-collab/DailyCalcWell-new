"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculateProteinIntake,
  poundsToKg,
  ProteinGoal,
  ProteinResult,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

const GOAL_IDS: ProteinGoal[] = ["general", "active", "endurance", "strength"];

export function ProteinCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.protein;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [weight, setWeight] = useState("70");
  const [goal, setGoal] = useState<ProteinGoal>("active");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProteinResult | null>(() =>
    calculateProteinIntake(70, "active")
  );

  const runCalculation = (nUnit = unit, nWt = weight, nGoal = goal) => {
    trackEvent("calculator_used", { calculator: "protein-calculator" });
    const wtUnit = nUnit === "metric" ? "kg" : "lb";
    const parsed = parseNumberInput(
      nWt,
      formatTemplate(c.weightValidation, { unit: wtUnit }),
      {
        min: nUnit === "metric" ? 20 : 44,
        max: nUnit === "metric" ? 350 : 770,
        locale,
        messages: ui.validation,
      }
    );
    if (!parsed.ok) {
      setError(parsed.error);
      setResult(null);
      return;
    }
    const kg = nUnit === "metric" ? parsed.value : poundsToKg(parsed.value);
    try {
      const res = calculateProteinIntake(kg, nGoal);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "protein-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setWeight(unit === "metric" ? "70" : "154");
    setGoal("active");
    runCalculation(unit, unit === "metric" ? "70" : "154", "active");
  };

  const minFormatted = result
    ? formatLocalizedNumber(result.minGramsPerDay, intlLocale, 0)
    : "";
  const maxFormatted = result
    ? formatLocalizedNumber(result.maxGramsPerDay, intlLocale, 0)
    : "";
  const midpointFormatted = result
    ? formatLocalizedNumber(result.midpointGramsPerDay, intlLocale, 0)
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
              min: minFormatted,
              max: maxFormatted,
              range: result.gramsPerKgRange,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-2 tabular-nums">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              {c.resultHeading}
            </p>
            <p className="text-3xl font-bold text-slate-900">
              {minFormatted}–{maxFormatted} {c.gramsPerDayUnit}
            </p>
            <p className="text-sm text-slate-700">
              {formatTemplate(c.midpointRangeLine, {
                midpoint: midpointFormatted,
                range: result.gramsPerKgRange,
              })}
            </p>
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
                const def = u === "metric" ? "70" : "154";
                setWeight(def);
                runCalculation(u, def, goal);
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="prot-wt" className="block text-sm font-semibold text-slate-800">
            {formatTemplate(c.bodyWeightLabel, { unit: wtUnit })}
          </label>
          <input
            id="prot-wt"
            type="text"
            inputMode="decimal"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              runCalculation(unit, e.target.value, goal);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="prot-goal" className="block text-sm font-semibold text-slate-800">
            {c.goalLabel}
          </label>
          <select
            id="prot-goal"
            value={goal}
            onChange={(e) => {
              const g = e.target.value as ProteinGoal;
              setGoal(g);
              runCalculation(unit, weight, g);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            {GOAL_IDS.map((goalId) => (
              <option key={goalId} value={goalId}>
                {c.goals[goalId]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </CalculatorShell>
  );
}
