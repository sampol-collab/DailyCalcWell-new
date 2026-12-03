"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  ACTIVITY_MULTIPLIERS,
  ActivityLevel,
  calculateTdee,
  feetInchesToCm,
  FormulaSex,
  poundsToKg,
  TdeeResult,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function TdeeCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.tdee;
  const bmrUi = ui.calculators.bmr;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<FormulaSex>("male");
  const [age, setAge] = useState("32");
  const [heightCm, setHeightCm] = useState("178");
  const [weightKg, setWeightKg] = useState("78");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("10");
  const [weightLb, setWeightLb] = useState("172");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TdeeResult | null>(() =>
    calculateTdee("male", 78, 178, 32, "moderate")
  );

  const runCalculation = (
    nUnit = unit,
    nSex = sex,
    nAge = age,
    nCm = heightCm,
    nKg = weightKg,
    nFt = heightFt,
    nIn = heightIn,
    nLb = weightLb,
    nAct = activity
  ) => {
    trackEvent("calculator_used", { calculator: "tdee-calculator" });
    const pAge = parseNumberInput(nAge, s.ageYears, {
      min: 15,
      max: 110,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!pAge.ok) {
      setError(pAge.error);
      setResult(null);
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
      const pW = parseNumberInput(nKg, s.weightKg, {
        min: 25,
        max: 350,
        locale,
        messages: ui.validation,
      });
      if (!pH.ok || !pW.ok) {
        setError(!pH.ok ? pH.error : !pW.ok ? pW.error : s.invalidInput);
        setResult(null);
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
      const pIn = parseNumberInput(nIn === "" ? "0" : nIn, s.heightInches, {
        min: 0,
        max: 11.99,
        locale,
        messages: ui.validation,
      });
      const pLb = parseNumberInput(nLb, s.weightLb, {
        min: 55,
        max: 770,
        locale,
        messages: ui.validation,
      });
      if (!pFt.ok || !pIn.ok || !pLb.ok) {
        setError(
          !pFt.ok ? pFt.error : !pIn.ok ? pIn.error : !pLb.ok ? pLb.error : s.invalidInput
        );
        setResult(null);
        return;
      }
      h = feetInchesToCm(pFt.value, pIn.value);
      w = poundsToKg(pLb.value);
    }

    try {
      const res = calculateTdee(nSex, w, h, pAge.value, nAct);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "tdee-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setSex("male");
    setAge("32");
    setHeightCm("178");
    setWeightKg("78");
    setHeightFt("5");
    setHeightIn("10");
    setWeightLb("172");
    setActivity("moderate");
    runCalculation(unit, "male", "32", "178", "78", "5", "10", "172", "moderate");
  };

  const tdeeFormatted = result
    ? formatLocalizedNumber(result.tdee, intlLocale, 0)
    : "";
  const bmrFormatted = result
    ? formatLocalizedNumber(result.bmr, intlLocale, 0)
    : "";
  const activityLabel = s.activityLevels[activity].label;

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result
          ? formatTemplate(c.shareTemplate, {
              tdee: tdeeFormatted,
              activity: activityLabel,
              bmr: bmrFormatted,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.maintenanceHeading}
                </p>
                <p className="text-3xl font-bold text-slate-900">
                  {tdeeFormatted} {bmrUi.kcalPerDay}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.restingBmrHeading}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {bmrFormatted} {bmrUi.kcalPerDay}
                </p>
                <p className="text-xs text-slate-600">
                  {formatTemplate(c.multiplierNote, {
                    multiplier: formatLocalizedNumber(result.multiplier, intlLocale, 3),
                    activity: activityLabel,
                  })}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">{c.disclaimer}</p>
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
                  runCalculation(u, sex, age, heightCm, weightKg, heightFt, heightIn, weightLb, activity);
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
                  runCalculation(unit, sexOpt, age, heightCm, weightKg, heightFt, heightIn, weightLb, activity);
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
          <label htmlFor="tdee-age" className="block text-sm font-semibold text-slate-800">
            {s.ageYears}
          </label>
          <input
            id="tdee-age"
            type="text"
            inputMode="numeric"
            value={age}
            onChange={(e) => {
              setAge(e.target.value);
              runCalculation(unit, sex, e.target.value, heightCm, weightKg, heightFt, heightIn, weightLb, activity);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
        {unit === "metric" ? (
          <>
            <div>
              <label htmlFor="tdee-cm" className="block text-sm font-semibold text-slate-800">
                {s.heightCm}
              </label>
              <input
                id="tdee-cm"
                type="text"
                inputMode="decimal"
                value={heightCm}
                onChange={(e) => {
                  setHeightCm(e.target.value);
                  runCalculation(unit, sex, age, e.target.value, weightKg, heightFt, heightIn, weightLb, activity);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="tdee-kg" className="block text-sm font-semibold text-slate-800">
                {s.weightKg}
              </label>
              <input
                id="tdee-kg"
                type="text"
                inputMode="decimal"
                value={weightKg}
                onChange={(e) => {
                  setWeightKg(e.target.value);
                  runCalculation(unit, sex, age, heightCm, e.target.value, heightFt, heightIn, weightLb, activity);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="tdee-ft" className="block text-sm font-semibold text-slate-800">
                  {s.feet}
                </label>
                <input
                  id="tdee-ft"
                  type="text"
                  inputMode="numeric"
                  value={heightFt}
                  onChange={(e) => {
                    setHeightFt(e.target.value);
                    runCalculation(unit, sex, age, heightCm, weightKg, e.target.value, heightIn, weightLb, activity);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="tdee-in" className="block text-sm font-semibold text-slate-800">
                  {s.inches}
                </label>
                <input
                  id="tdee-in"
                  type="text"
                  inputMode="decimal"
                  value={heightIn}
                  onChange={(e) => {
                    setHeightIn(e.target.value);
                    runCalculation(unit, sex, age, heightCm, weightKg, heightFt, e.target.value, weightLb, activity);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base tabular-nums"
                />
              </div>
            </div>
            <div>
              <label htmlFor="tdee-lb" className="block text-sm font-semibold text-slate-800">
                {ui.calculators.bmi.weightLbLabel}
              </label>
              <input
                id="tdee-lb"
                type="text"
                inputMode="decimal"
                value={weightLb}
                onChange={(e) => {
                  setWeightLb(e.target.value);
                  runCalculation(unit, sex, age, heightCm, weightKg, heightFt, heightIn, e.target.value, activity);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <label htmlFor="tdee-activity" className="block text-sm font-semibold text-slate-800">
          {c.weeklyActivityLabel}
        </label>
        <select
          id="tdee-activity"
          value={activity}
          onChange={(e) => {
            const nextAct = e.target.value as ActivityLevel;
            setActivity(nextAct);
            runCalculation(unit, sex, age, heightCm, weightKg, heightFt, heightIn, weightLb, nextAct);
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
        >
          {(Object.keys(ACTIVITY_MULTIPLIERS) as ActivityLevel[]).map((key) => {
            const factor = ACTIVITY_MULTIPLIERS[key].factor;
            const locInfo = s.activityLevels[key];
            return (
              <option key={key} value={key}>
                {locInfo.label} (×{formatLocalizedNumber(factor, intlLocale, 3)}) —{" "}
                {locInfo.description}
              </option>
            );
          })}
        </select>
      </div>
    </CalculatorShell>
  );
}
