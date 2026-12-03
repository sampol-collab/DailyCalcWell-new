import assert from "node:assert/strict";
import test from "node:test";
import { CALCULATORS } from "../lib/constants/calculators";
import { CALCULATOR_GUIDES } from "../lib/content";
import { CALCULATORS_UI_DICTIONARIES } from "../lib/i18n/calculators-ui";
import { NON_DEFAULT_LOCALES, SUPPORTED_LOCALES } from "../lib/i18n/config";
import { LOCALIZED_REFERENCES } from "../lib/i18n/guides/references";
import { UI_DICTIONARIES } from "../lib/i18n/ui";
import { VALIDATION_UI_DICTIONARIES } from "../lib/i18n/validation-ui";

function collectLeafIssues(
  baseVal: unknown,
  locVal: unknown,
  path: string,
  issues: string[]
): void {
  if (typeof baseVal === "string") {
    if (typeof locVal !== "string") {
      issues.push(`${path}: expected string, got ${typeof locVal}`);
      return;
    }
    if (locVal.trim().length === 0) {
      issues.push(`${path}: empty string`);
    }
    const basePlaceholders = [...baseVal.matchAll(/\{(\w+)\}/g)]
      .map((m) => m[1])
      .sort();
    const locPlaceholders = [...locVal.matchAll(/\{(\w+)\}/g)]
      .map((m) => m[1])
      .sort();
    if (JSON.stringify(basePlaceholders) !== JSON.stringify(locPlaceholders)) {
      issues.push(
        `${path}: placeholder mismatch (en=${basePlaceholders.join(",")}, loc=${locPlaceholders.join(",")})`
      );
    }
    return;
  }

  if (Array.isArray(baseVal)) {
    if (!Array.isArray(locVal)) {
      issues.push(`${path}: expected array`);
      return;
    }
    if (baseVal.length !== locVal.length) {
      issues.push(`${path}: array length ${locVal.length} !== ${baseVal.length}`);
      return;
    }
    baseVal.forEach((item, idx) =>
      collectLeafIssues(item, locVal[idx], `${path}[${idx}]`, issues)
    );
    return;
  }

  if (baseVal && typeof baseVal === "object") {
    if (!locVal || typeof locVal !== "object" || Array.isArray(locVal)) {
      issues.push(`${path}: expected object`);
      return;
    }
    const baseKeys = Object.keys(baseVal).sort();
    const locKeys = Object.keys(locVal).sort();
    const missing = baseKeys.filter((k) => !locKeys.includes(k));
    const extra = locKeys.filter((k) => !baseKeys.includes(k));
    if (missing.length > 0) {
      issues.push(`${path}: missing keys [${missing.join(", ")}]`);
    }
    if (extra.length > 0) {
      issues.push(`${path}: extra keys [${extra.join(", ")}]`);
    }
    for (const key of baseKeys) {
      if (locKeys.includes(key)) {
        collectLeafIssues(
          (baseVal as Record<string, unknown>)[key],
          (locVal as Record<string, unknown>)[key],
          `${path}.${key}`,
          issues
        );
      }
    }
  }
}

test("All locales share exact UI dictionary key structure and placeholders with English", () => {
  const en = UI_DICTIONARIES.en;
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === "en") continue;
    const issues: string[] = [];
    collectLeafIssues(en, UI_DICTIONARIES[locale], `ui.${locale}`, issues);
    assert.deepEqual(
      issues,
      [],
      `i18n structural issues found for locale "${locale}":\n${issues.join("\n")}`
    );
  }
});

test("All locales share exact CALCULATORS_UI_DICTIONARIES key structure and placeholders with English", () => {
  const en = CALCULATORS_UI_DICTIONARIES.en;
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === "en") continue;
    const issues: string[] = [];
    collectLeafIssues(
      en,
      CALCULATORS_UI_DICTIONARIES[locale],
      `calculatorsUi.${locale}`,
      issues
    );
    assert.deepEqual(
      issues,
      [],
      `calculators-ui structural issues found for locale "${locale}":\n${issues.join("\n")}`
    );
  }
});

test("All locales share exact VALIDATION_UI_DICTIONARIES key structure and placeholders with English", () => {
  const en = VALIDATION_UI_DICTIONARIES.en;
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === "en") continue;
    const issues: string[] = [];
    collectLeafIssues(
      en,
      VALIDATION_UI_DICTIONARIES[locale],
      `validationUi.${locale}`,
      issues
    );
    assert.deepEqual(
      issues,
      [],
      `validation-ui structural issues found for locale "${locale}":\n${issues.join("\n")}`
    );
  }
});

test("LOCALIZED_REFERENCES covers all 5 non-English locales x 24 calculators with localized labels and matching URLs", () => {
  for (const locale of NON_DEFAULT_LOCALES) {
    const localeRefs = LOCALIZED_REFERENCES[locale];
    assert.ok(localeRefs, `Missing LOCALIZED_REFERENCES entry for ${locale}`);
    for (const calc of CALCULATORS) {
      const enRefs = CALCULATOR_GUIDES[calc.slug].references;
      const locRefs = localeRefs[calc.slug];
      assert.ok(
        locRefs && locRefs.length === enRefs.length,
        `Reference count mismatch for ${locale}/${calc.slug}`
      );
      enRefs.forEach((enRef, idx) => {
        const locRef = locRefs[idx];
        assert.ok(
          locRef.label.trim().length > 0 && locRef.label !== enRef.label,
          `Untranslated or empty reference label for ${locale}/${calc.slug}[${idx}]`
        );
        assert.ok(
          locRef.source.trim().length > 0,
          `Empty reference source for ${locale}/${calc.slug}[${idx}]`
        );
        assert.equal(
          locRef.url,
          enRef.url,
          `Reference URL mismatch for ${locale}/${calc.slug}[${idx}]`
        );
      });
    }
  }
});
