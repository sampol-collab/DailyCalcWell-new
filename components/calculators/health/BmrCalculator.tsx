"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculateBmrMifflinStJeor,
  feetInchesToCm,
  FormulaSex,
  poundsToKg,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function BmrCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.bmr;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<FormulaSex>("female");
  const [age, setAge] = useState("30");
  const [heightCm, setHeightCm] = useState("165");
  const [weightKg, setWeightKg] = useState("62");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("5");
  const [weightLb, setWeightLb] = useState("137");
  const [error, setError] = useState<string | null>(null);
  const [bmr, setBmr] = useState<number | null>(() =>
    calculateBmrMifflinStJeor("female", 62, 165, 30)
  );

  const runCalculation = (
    nUnit = unit,
    nSex = sex,
    nAge = age,
    nCm = heightCm,
    nKg = weightKg,
    nFt = heightFt,
    nIn = heightIn,
    nLb = weightLb
  ) => {
    trackEvent("calculator_used", { calculator: "bmr-calculator" });
    const pAge = parseNumberInput(nAge, c.ageValidation, {
      min: 15,
      max: 110,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!pAge.ok) {
      setError(pAge.error);
      setBmr(null);
      return;
    }

    let h = 0;
    let w = 0;
    if (nUnit === "metric") {
      const pH = parseNumberInput(nCm, s.heightCm, {
        min: 100,
        max: 250,
        locale,
        messages: ui.validation,
      });
      if (!pH.ok) {
        setError(pH.error);
        setBmr(null);
        return;
      }
      const pW = parseNumberInput(nKg, s.weightKg, {
        min: 25,
        max: 350,
        locale,
        messages: ui.validation,
      });
      if (!pW.ok) {
        setError(pW.error);
        setBmr(null);
        return;
      }
      h = pH.value;
      w = pW.value;
    } else {
      const pFt = parseNumberInput(nFt, s.heightFeet, {
        min: 3,
        max: 8,
        integer: true,
        locale,
        messages: ui.validation,
      });
      if (!pFt.ok) {
        setError(pFt.error);
        setBmr(null);
        return;
      }
      const pIn = parseNumberInput(nIn === "" ? "0" : nIn, s.heightInches, {
        min: 0,
        max: 11.99,
        locale,
        messages: ui.validation,
      });
      if (!pIn.ok) {
        setError(pIn.error);
        setBmr(null);
        return;
      }
      const pLb = parseNumberInput(nLb, s.weightLb, {
        min: 55,
        max: 770,
        locale,
        messages: ui.validation,
      });
      if (!pLb.ok) {
        setError(pLb.error);
        setBmr(null);
        return;
      }
      h = feetInchesToCm(pFt.value, pIn.value);
      w = poundsToKg(pLb.value);
    }

    try {
      const val = calculateBmrMifflinStJeor(nSex, w, h, pAge.value);
      setError(null);
      setBmr(val);
      trackEvent("calculation_completed", { calculator: "bmr-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setBmr(null);
    }
  };

  const handleReset = () => {
    setSex("female");
    setAge("30");
    setHeightCm("165");
    setWeightKg("62");
    setHeightFt("5");
    setHeightIn("5");
    setWeightLb("137");
    runCalculation(unit, "female", "30", "165", "62", "5", "5", "137");
  };

  const bmrFormatted =
    bmr !== null ? formatLocalizedNumber(bmr, intlLocale, 0) : "";

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        bmr !== null
          ? formatTemplate(c.shareTemplate, { bmr: bmrFormatted })
          : undefined
      }
      resultSlot={
        bmr !== null && (
          <div className="tabular-nums">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              {c.resultHeading}
            </p>
            <p className="mt-1 text-3xl font-bold text-slate-900">
              {bmrFormatted} {c.kcalPerDay}
            </p>
            <p className="mt-1.5 text-xs text-slate-600">{c.note}</p>
          </div>
        )
      }
    >
      <div className="flex flex-wrap gap-6">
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
                  runCalculation(u, sex, age, heightCm, weightKg, heightFt, heightIn, weightLb);
                }}
                className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                  unit === u
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {u === "metric" ? s.metricCmKg : s.imperialFtInLb}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-800 mb-1.5">
            {s.formulaSexConstant}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["female", "male"] as const).map((sexOpt) => (
              <button
                key={sexOpt}
                type="button"
                onClick={() => {
                  setSex(sexOpt);
                  runCalculation(unit, sexOpt, age, heightCm, weightKg, heightFt, heightIn, weightLb);
                }}
                className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                  sex === sexOpt
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {sexOpt === "female" ? s.female : s.male}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="bmr-age"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.ageRangeLabel}
          </label>
          <input
            id="bmr-age"
            type="text"
            inputMode="numeric"
            value={age}
            onChange={(e) => {
              setAge(e.target.value);
              runCalculation(unit, sex, e.target.value, heightCm, weightKg, heightFt, heightIn, weightLb);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>

        {unit === "metric" ? (
          <>
            <div>
              <label
                htmlFor="bmr-cm"
                className="block text-sm font-semibold text-slate-800"
              >
                {s.heightCm}
              </label>
              <input
                id="bmr-cm"
                type="text"
                inputMode="decimal"
                value={heightCm}
                onChange={(e) => {
                  setHeightCm(e.target.value);
                  runCalculation(unit, sex, age, e.target.value, weightKg, heightFt, heightIn, weightLb);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="bmr-kg"
                className="block text-sm font-semibold text-slate-800"
              >
                {s.weightKg}
              </label>
              <input
                id="bmr-kg"
                type="text"
                inputMode="decimal"
                value={weightKg}
                onChange={(e) => {
                  setWeightKg(e.target.value);
                  runCalculation(unit, sex, age, heightCm, e.target.value, heightFt, heightIn, weightLb);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="bmr-ft"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {s.feet}
                </label>
                <input
                  id="bmr-ft"
                  type="text"
                  inputMode="numeric"
                  value={heightFt}
                  onChange={(e) => {
                    setHeightFt(e.target.value);
                    runCalculation(unit, sex, age, heightCm, weightKg, e.target.value, heightIn, weightLb);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="bmr-in"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {s.inches}
                </label>
                <input
                  id="bmr-in"
                  type="text"
                  inputMode="decimal"
                  value={heightIn}
                  onChange={(e) => {
                    setHeightIn(e.target.value);
                    runCalculation(unit, sex, age, heightCm, weightKg, heightFt, e.target.value, weightLb);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base tabular-nums"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="bmr-lb"
                className="block text-sm font-semibold text-slate-800"
              >
                {ui.calculators.bmi.weightLbLabel}
              </label>
              <input
                id="bmr-lb"
                type="text"
                inputMode="decimal"
                value={weightLb}
                onChange={(e) => {
                  setWeightLb(e.target.value);
                  runCalculation(unit, sex, age, heightCm, weightKg, heightFt, heightIn, e.target.value);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
          </>
        )}
      </div>
    </CalculatorShell>
  );
}
