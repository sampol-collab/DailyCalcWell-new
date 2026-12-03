"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  compareRatios,
  simplifyRatio,
  solveMissingRatio,
} from "@/lib/calculations/everyday";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

type RatioMode = "simplify" | "solve" | "compare";

export function RatioCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const c = ui.calculators.ratio;

  const [mode, setMode] = useState<RatioMode>("simplify");
  const [terms, setTerms] = useState<string[]>(["12", "18", "30"]);
  const [solveA, setSolveA] = useState("4");
  const [solveB, setSolveB] = useState("3");
  const [solveC, setSolveC] = useState("16");
  const [cmpA, setCmpA] = useState("16");
  const [cmpB, setCmpB] = useState("9");
  const [cmpC, setCmpC] = useState("1920");
  const [cmpD, setCmpD] = useState("1080");

  const [error, setError] = useState<string | null>(null);
  const [simplifiedRes, setSimplifiedRes] = useState(() =>
    simplifyRatio([12, 18, 30])
  );
  const [solvedRes, setSolvedRes] = useState<number>(12);
  const [comparedRes, setComparedRes] = useState(() =>
    compareRatios(16, 9, 1920, 1080)
  );

  const runSimplify = (nextTerms = terms) => {
    trackEvent("calculator_used", { calculator: "ratio-calculator" });
    const nums: number[] = [];
    for (let i = 0; i < nextTerms.length; i++) {
      const p = parseNumberInput(
        nextTerms[i],
        formatTemplate(c.validationTermLabel, { n: i + 1 }),
        {
          allowNegative: false,
          allowZero: false,
          locale,
          messages: ui.validation,
        }
      );
      if (!p.ok) {
        setError(p.error);
        return;
      }
      nums.push(p.value);
    }
    try {
      setSimplifiedRes(simplifyRatio(nums));
      setError(null);
      trackEvent("calculation_completed", { calculator: "ratio-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidValues));
    }
  };

  const runSolve = (aRaw = solveA, bRaw = solveB, cRaw = solveC) => {
    trackEvent("calculator_used", { calculator: "ratio-calculator" });
    const a = parseNumberInput(aRaw, c.validationA, {
      allowNegative: false,
      allowZero: false,
      locale,
      messages: ui.validation,
    });
    const b = parseNumberInput(bRaw, c.validationB, {
      allowNegative: false,
      allowZero: false,
      locale,
      messages: ui.validation,
    });
    const cv = parseNumberInput(cRaw, c.validationC, {
      allowNegative: false,
      allowZero: false,
      locale,
      messages: ui.validation,
    });
    for (const check of [a, b, cv]) {
      if (!check.ok) {
        setError(check.error);
        return;
      }
    }
    if (!a.ok || !b.ok || !cv.ok) return;
    try {
      setSolvedRes(solveMissingRatio(a.value, b.value, cv.value));
      setError(null);
      trackEvent("calculation_completed", { calculator: "ratio-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidValues));
    }
  };

  const runCompare = (aR = cmpA, bR = cmpB, cR = cmpC, dR = cmpD) => {
    trackEvent("calculator_used", { calculator: "ratio-calculator" });
    const a = parseNumberInput(aR, c.firstA, { locale, messages: ui.validation });
    const b = parseNumberInput(bR, c.firstB, {
      allowZero: false,
      locale,
      messages: ui.validation,
    });
    const cv = parseNumberInput(cR, c.secondC, { locale, messages: ui.validation });
    const d = parseNumberInput(dR, c.secondD, {
      allowZero: false,
      locale,
      messages: ui.validation,
    });
    for (const check of [a, b, cv, d]) {
      if (!check.ok) {
        setError(check.error);
        return;
      }
    }
    if (!a.ok || !b.ok || !cv.ok || !d.ok) return;
    try {
      setComparedRes(compareRatios(a.value, b.value, cv.value, d.value));
      setError(null);
      trackEvent("calculation_completed", { calculator: "ratio-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidValues));
    }
  };

  const handleReset = () => {
    setTerms(["12", "18", "30"]);
    setSolveA("4");
    setSolveB("3");
    setSolveC("16");
    setCmpA("16");
    setCmpB("9");
    setCmpC("1920");
    setCmpD("1080");
    setError(null);
    setSimplifiedRes(simplifyRatio([12, 18, 30]));
    setSolvedRes(12);
    setComparedRes(compareRatios(16, 9, 1920, 1080));
  };

  const solvedFormatted = formatLocalizedNumber(solvedRes, intlLocale, 6);
  const comparisonSentence =
    comparedRes.comparison === "equal"
      ? formatTemplate(c.cmpEqual, { a: cmpA, b: cmpB, c: cmpC, d: cmpD })
      : comparedRes.comparison === "greater"
        ? formatTemplate(c.cmpGreater, { a: cmpA, b: cmpB, c: cmpC, d: cmpD })
        : formatTemplate(c.cmpLess, { a: cmpA, b: cmpB, c: cmpC, d: cmpD });

  const shareText =
    mode === "simplify"
      ? formatTemplate(c.shareSimplify, { formatted: simplifiedRes.formatted })
      : mode === "solve"
        ? formatTemplate(c.shareSolve, {
            a: solveA,
            b: solveB,
            c: solveC,
            x: solvedFormatted,
          })
        : formatTemplate(c.shareCompare, {
            a: cmpA,
            b: cmpB,
            c: cmpC,
            d: cmpD,
            comparison: comparisonSentence,
          });

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => {
        if (mode === "simplify") runSimplify();
        else if (mode === "solve") runSolve();
        else runCompare();
      }}
      resultShareText={shareText}
      resultSlot={
        <div className="tabular-nums">
          {mode === "simplify" && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.simplifiedHeading}
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                {simplifiedRes.formatted}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {formatTemplate(c.gcdNote, {
                  divisor: formatLocalizedNumber(simplifiedRes.divisor, intlLocale, 6),
                })}
              </p>
            </div>
          )}
          {mode === "solve" && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.missingTermHeading}
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                X = {solvedFormatted}
              </p>
              <p className="mt-1 text-sm text-slate-700">
                {solveA} : {solveB} = {solveC} : {solvedFormatted}
              </p>
            </div>
          )}
          {mode === "compare" && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.comparisonHeading}
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {comparisonSentence}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {formatTemplate(c.decimalValues, {
                  left: formatLocalizedNumber(comparedRes.leftDecimal, intlLocale, 6),
                  right: formatLocalizedNumber(comparedRes.rightDecimal, intlLocale, 6),
                })}
              </p>
            </div>
          )}
        </div>
      }
    >
      <div className="flex flex-wrap gap-2">
        {(["simplify", "solve", "compare"] as const).map((tabId) => (
          <button
            key={tabId}
            type="button"
            onClick={() => {
              setMode(tabId);
              setError(null);
            }}
            className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
              mode === tabId
                ? "border-sky-500 bg-sky-50 text-slate-900 font-semibold"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {c.tabs[tabId]}
          </button>
        ))}
      </div>

      {mode === "simplify" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {terms.map((val, idx) => (
              <div key={idx} className="flex items-end gap-2">
                <div className="flex-1">
                  <label
                    htmlFor={`ratio-term-${idx}`}
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {formatTemplate(c.termLabel, { n: idx + 1 })}
                  </label>
                  <input
                    id={`ratio-term-${idx}`}
                    type="text"
                    inputMode="decimal"
                    value={val}
                    onChange={(e) => {
                      const next = [...terms];
                      next[idx] = e.target.value;
                      setTerms(next);
                      runSimplify(next);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-sky-500 focus:outline-2 focus:outline-sky-500"
                  />
                </div>
                {terms.length > 2 && (
                  <button
                    type="button"
                    aria-label={formatTemplate(c.removeTermAria, { n: idx + 1 })}
                    onClick={() => {
                      const next = terms.filter((_, i) => i !== idx);
                      setTerms(next);
                      runSimplify(next);
                    }}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setTerms([...terms, "10"])}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{c.addTermButton}</span>
          </button>
        </div>
      )}

      {mode === "solve" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="ratio-a" className="block text-xs font-semibold text-slate-700">
              {c.valueA}
            </label>
            <input
              id="ratio-a"
              type="text"
              inputMode="decimal"
              value={solveA}
              onChange={(e) => {
                setSolveA(e.target.value);
                runSolve(e.target.value, solveB, solveC);
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="ratio-b" className="block text-xs font-semibold text-slate-700">
              {c.valueB}
            </label>
            <input
              id="ratio-b"
              type="text"
              inputMode="decimal"
              value={solveB}
              onChange={(e) => {
                setSolveB(e.target.value);
                runSolve(solveA, e.target.value, solveC);
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="ratio-c" className="block text-xs font-semibold text-slate-700">
              {c.valueCLabel}
            </label>
            <input
              id="ratio-c"
              type="text"
              inputMode="decimal"
              value={solveC}
              onChange={(e) => {
                setSolveC(e.target.value);
                runSolve(solveA, solveB, e.target.value);
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
            />
          </div>
        </div>
      )}

      {mode === "compare" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { id: "cmp-a", label: c.firstA, val: cmpA, setter: setCmpA, idx: 0 },
            { id: "cmp-b", label: c.firstB, val: cmpB, setter: setCmpB, idx: 1 },
            { id: "cmp-c", label: c.secondC, val: cmpC, setter: setCmpC, idx: 2 },
            { id: "cmp-d", label: c.secondD, val: cmpD, setter: setCmpD, idx: 3 },
          ].map((item) => (
            <div key={item.id}>
              <label htmlFor={item.id} className="block text-xs font-semibold text-slate-700">
                {item.label}
              </label>
              <input
                id={item.id}
                type="text"
                inputMode="decimal"
                value={item.val}
                onChange={(e) => {
                  const v = e.target.value;
                  item.setter(v);
                  runCompare(
                    item.idx === 0 ? v : cmpA,
                    item.idx === 1 ? v : cmpB,
                    item.idx === 2 ? v : cmpC,
                    item.idx === 3 ? v : cmpD
                  );
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
              />
            </div>
          ))}
        </div>
      )}
    </CalculatorShell>
  );
}
