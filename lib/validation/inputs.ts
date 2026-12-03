import { LOCALE_CONFIG, type Locale } from "../i18n/config";

export interface ValidationResult<T> {
  ok: true;
  value: T;
}

export interface ValidationError {
  ok: false;
  error: string;
}

export type ParseOutcome<T> = ValidationResult<T> | ValidationError;

export interface ValidationMessages {
  required: string;
  invalidNumber: string;
  integer: string;
  negative: string;
  zero: string;
  min: string;
  max: string;
  invalidDateRequired: string;
  invalidDateFormat: string;
  invalidDateMonth: string;
  invalidDateDay: string;
}

export const DEFAULT_VALIDATION_MESSAGES: ValidationMessages = {
  required: "Please enter a value for {label}.",
  invalidNumber: "{label} must be a valid number.",
  integer: "{label} must be a whole number.",
  negative: "{label} cannot be negative.",
  zero: "{label} cannot be zero.",
  min: "{label} must be at least {min}.",
  max: "{label} must be {max} or less.",
  invalidDateRequired: "Please select a valid {label}.",
  invalidDateFormat: "{label} must follow the YYYY-MM-DD format.",
  invalidDateMonth: "{label} has an invalid month.",
  invalidDateDay: "{label} has an invalid day for that month.",
};

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
}

const DECIMAL_COMMA_LOCALES = new Set<Locale>(["es", "fr", "de", "pt"]);

/**
 * Normalizes localized numeric strings (including decimal commas such as "12,5"
 * and grouped thousands such as "1.234,56" or "1,234.56") before Number() parsing.
 */
export function normalizeNumericString(raw: string, locale?: Locale): string {
  let s = raw.replace(/[\s\u00A0\u202F]+/g, "");
  if (!s) return "";

  const hasDot = s.includes(".");
  const hasComma = s.includes(",");

  if (hasDot && hasComma) {
    // Whichever separator appears last is treated as the decimal separator
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) {
      s = s.replace(/\./g, "").replace(",", ".");
    } else {
      s = s.replace(/,/g, "");
    }
    return s;
  }

  if (hasComma) {
    const commaCount = (s.match(/,/g) || []).length;
    if (commaCount > 1) {
      return s.replace(/,/g, "");
    }
    // Single comma: decimal-comma locales always treat it as decimal point;
    // in dot locales, treat "1,234" as thousands grouping and "12,5" as decimal.
    if (locale && DECIMAL_COMMA_LOCALES.has(locale)) {
      return s.replace(",", ".");
    }
    if (/^[+-]?\d{1,3},\d{3}$/.test(s)) {
      return s.replace(",", "");
    }
    return s.replace(",", ".");
  }

  if (hasDot) {
    const dotCount = (s.match(/\./g) || []).length;
    if (dotCount > 1 && /^[+-]?\d{1,3}(\.\d{3})+$/.test(s)) {
      return s.replace(/\./g, "");
    }
  }

  return s;
}

export function formatLocalizedNumber(
  value: number,
  intlLocale = "en-US",
  maximumFractionDigits = 6
): string {
  if (!Number.isFinite(value)) return String(value);
  return new Intl.NumberFormat(intlLocale, {
    maximumFractionDigits,
  }).format(value);
}

export function parseNumberInput(
  raw: string | number,
  label: string,
  options?: {
    min?: number;
    max?: number;
    allowZero?: boolean;
    allowNegative?: boolean;
    integer?: boolean;
    locale?: Locale;
    messages?: ValidationMessages;
  }
): ParseOutcome<number> {
  const msgs = options?.messages ?? DEFAULT_VALIDATION_MESSAGES;
  const intlLocale = options?.locale
    ? LOCALE_CONFIG[options.locale].intlLocale
    : "en-US";

  if (typeof raw === "string" && raw.trim() === "") {
    return {
      ok: false,
      error: formatTemplate(msgs.required, { label }),
    };
  }

  const num =
    typeof raw === "number"
      ? raw
      : Number(normalizeNumericString(raw, options?.locale));

  if (!Number.isFinite(num)) {
    return {
      ok: false,
      error: formatTemplate(msgs.invalidNumber, { label }),
    };
  }
  if (options?.integer && !Number.isInteger(num)) {
    return {
      ok: false,
      error: formatTemplate(msgs.integer, { label }),
    };
  }
  if (options?.allowNegative === false && num < 0) {
    return {
      ok: false,
      error: formatTemplate(msgs.negative, { label }),
    };
  }
  if (options?.allowZero === false && num === 0) {
    return {
      ok: false,
      error: formatTemplate(msgs.zero, { label }),
    };
  }
  if (options?.min !== undefined && num < options.min) {
    return {
      ok: false,
      error: formatTemplate(msgs.min, {
        label,
        min: formatLocalizedNumber(options.min, intlLocale),
      }),
    };
  }
  if (options?.max !== undefined && num > options.max) {
    return {
      ok: false,
      error: formatTemplate(msgs.max, {
        label,
        max: formatLocalizedNumber(options.max, intlLocale),
      }),
    };
  }
  return { ok: true, value: num };
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, monthIndex0: number): number {
  return new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
}

/**
 * Parses a YYYY-MM-DD date string strictly in UTC midnight to avoid timezone shifts.
 */
export function parseISODateUTC(
  raw: string,
  label = "Date",
  messages: ValidationMessages = DEFAULT_VALIDATION_MESSAGES
): ParseOutcome<Date> {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: formatTemplate(messages.invalidDateRequired, {
        label: label.toLowerCase(),
      }),
    };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      ok: false,
      error: formatTemplate(messages.invalidDateFormat, { label }),
    };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) {
    return {
      ok: false,
      error: formatTemplate(messages.invalidDateMonth, { label }),
    };
  }
  const maxDay = daysInMonth(year, month - 1);
  if (day < 1 || day > maxDay) {
    return {
      ok: false,
      error: formatTemplate(messages.invalidDateDay, { label }),
    };
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  return { ok: true, value: date };
}

export function formatISODateUTC(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatReadableDateUTC(
  date: Date,
  intlLocale = "en-US"
): string {
  return date.toLocaleDateString(intlLocale, {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatWeekdayUTC(
  date: Date,
  intlLocale = "en-US"
): string {
  return date.toLocaleDateString(intlLocale, {
    timeZone: "UTC",
    weekday: "long",
  });
}

export function roundTo(value: number, decimals = 4): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0 ? 1 : x;
}
