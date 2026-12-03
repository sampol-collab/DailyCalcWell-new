import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import robots from "../app/robots";
import sitemap, { INDEXABLE_STATIC_ROUTES } from "../app/sitemap";
import { CALCULATORS, CATEGORIES, getSiteUrl } from "../lib/constants/calculators";
import { CALCULATOR_GUIDES } from "../lib/content";
import { getLocalizedCalculator } from "../lib/i18n/calculators-meta";
import {
  INDEXABLE_LOCALES,
  LOCALE_CONFIG,
  NON_DEFAULT_LOCALES,
  SUPPORTED_LOCALES,
  isIndexable,
  localizePath,
} from "../lib/i18n/config";
import { getLocalizedCalculatorGuide } from "../lib/i18n/guides";
import { getUiDictionary } from "../lib/i18n/ui";
import {
  buildCalculatorMetadata,
  buildLanguageAlternates,
  buildPageMetadata,
} from "../lib/seo/metadata";
import {
  buildCollectionPageSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebApplicationSchema,
  buildWebSiteSchema,
} from "../lib/seo/structured-data";

const root = process.cwd();
const siteUrl = getSiteUrl();

console.log("Running DailyCalcWell Multi-Language SEO & Architecture Audit...");

// 1. Verify exact count of 24 calculators across 2 categories only
assert.equal(CALCULATORS.length, 24, "Expected exactly 24 calculators");
const everydayCount = CALCULATORS.filter((c) => c.category === "everyday").length;
const healthCount = CALCULATORS.filter((c) => c.category === "health").length;
assert.equal(everydayCount, 12, "Expected 12 everyday calculators");
assert.equal(healthCount, 12, "Expected 12 health calculators");

// 2. Verify English route files & base integrity
const seenSlugs = new Set<string>();
for (const calc of CALCULATORS) {
  assert.ok(!seenSlugs.has(calc.slug), `Duplicate slug: ${calc.slug}`);
  seenSlugs.add(calc.slug);

  assert.match(
    calc.lastReviewed,
    /^\d{4}-\d{2}-\d{2}$/,
    `Invalid lastReviewed date format for ${calc.slug}: ${calc.lastReviewed}`
  );

  const pageFile = path.join(root, "app", "(en)", calc.slug, "page.tsx");
  assert.ok(fs.existsSync(pageFile), `Missing (en) page route file: ${pageFile}`);

  const guide = CALCULATOR_GUIDES[calc.slug];
  assert.ok(guide, `Missing guide content for ${calc.slug}`);
  assert.ok(guide.formulas.length >= 1, `Missing formula for ${calc.slug}`);
  assert.ok(guide.faqs.length >= 2, `Missing FAQs for ${calc.slug}`);
  assert.ok(guide.references.length >= 1, `Missing references for ${calc.slug}`);
  if (calc.category === "health") {
    assert.ok(
      guide.medicalDisclaimer,
      `Missing medical disclaimer for health calculator ${calc.slug}`
    );
  }

  for (const rel of calc.relatedSlugs) {
    assert.ok(
      CALCULATORS.some((c) => c.slug === rel),
      `Broken relatedSlug ${rel} in ${calc.slug}`
    );
  }
}

// 3. Verify all 6 supported locales have unique titles/descriptions, complete guides, and UI dictionaries
for (const locale of SUPPORTED_LOCALES) {
  const ui = getUiDictionary(locale);
  assert.ok(ui.home.seoTitle.length >= 20, `Missing home SEO title for ${locale}`);
  assert.ok(
    ui.home.seoDescription.length >= 80,
    `Missing home SEO description for ${locale}`
  );
  assert.ok(ui.home.faqs.length >= 3, `Missing home FAQs for ${locale}`);
  assert.ok(ui.pages.privacy.sections.length >= 4, `Missing privacy sections for ${locale}`);
  assert.ok(ui.pages.terms.sections.length >= 4, `Missing terms sections for ${locale}`);
  assert.ok(ui.pages.disclaimer.sections.length >= 3, `Missing disclaimer sections for ${locale}`);

  const seenLocaleTitles = new Set<string>();
  const seenLocaleDescs = new Set<string>();

  for (const calc of CALCULATORS) {
    const locCalc = getLocalizedCalculator(calc.slug, locale);
    assert.ok(
      locCalc.seoTitle.length >= 18 && locCalc.seoTitle.length <= 90,
      `Title length check failed for ${locale}/${calc.slug}: "${locCalc.seoTitle}"`
    );
    assert.ok(
      locCalc.seoDescription.length >= 70 && locCalc.seoDescription.length <= 200,
      `Description length check failed for ${locale}/${calc.slug}: "${locCalc.seoDescription}"`
    );
    assert.ok(
      !seenLocaleTitles.has(locCalc.seoTitle),
      `Duplicate SEO title in ${locale}: ${locCalc.seoTitle}`
    );
    seenLocaleTitles.add(locCalc.seoTitle);

    assert.ok(
      !seenLocaleDescs.has(locCalc.seoDescription),
      `Duplicate SEO description in ${locale}: ${locCalc.seoDescription}`
    );
    seenLocaleDescs.add(locCalc.seoDescription);

    const locGuide = getLocalizedCalculatorGuide(calc.slug, locale);
    assert.ok(locGuide.intro.length > 20, `Missing localized intro for ${locale}/${calc.slug}`);
    assert.ok(
      locGuide.formulas.length >= 1,
      `Missing localized formula for ${locale}/${calc.slug}`
    );
    assert.ok(
      locGuide.faqs.length >= 2,
      `Missing localized FAQs for ${locale}/${calc.slug}`
    );
    assert.ok(
      locGuide.references.length >= 1,
      `Missing references for ${locale}/${calc.slug}`
    );
    if (calc.category === "health") {
      assert.ok(
        locGuide.medicalDisclaimer && locGuide.medicalDisclaimer.length > 20,
        `Missing localized medicalDisclaimer for ${locale}/${calc.slug}`
      );
    }
  }
}

// 4. Verify required multi-locale App Router files & public assets
const requiredRoutes = [
  "app/(en)/layout.tsx",
  "app/(en)/page.tsx",
  "app/(en)/not-found.tsx",
  "app/(en)/everyday/page.tsx",
  "app/(en)/health/page.tsx",
  "app/(en)/about/page.tsx",
  "app/(en)/contact/page.tsx",
  "app/(en)/privacy-policy/page.tsx",
  "app/(en)/terms/page.tsx",
  "app/(en)/disclaimer/page.tsx",
  "app/(en)/editorial-policy/page.tsx",
  "app/(en)/cookie-policy/page.tsx",
  "app/(en)/sitemap-page/page.tsx",
  "app/[lang]/layout.tsx",
  "app/[lang]/page.tsx",
  "app/[lang]/not-found.tsx",
  "app/[lang]/everyday/page.tsx",
  "app/[lang]/health/page.tsx",
  "app/[lang]/[slug]/page.tsx",
  "app/[lang]/about/page.tsx",
  "app/[lang]/contact/page.tsx",
  "app/[lang]/privacy-policy/page.tsx",
  "app/[lang]/terms/page.tsx",
  "app/[lang]/disclaimer/page.tsx",
  "app/[lang]/editorial-policy/page.tsx",
  "app/[lang]/cookie-policy/page.tsx",
  "app/[lang]/sitemap-page/page.tsx",
  "app/robots.ts",
  "app/sitemap.ts",
  "app/manifest.ts",
  "public/favicon.ico",
  "public/fevicon.svg",
  "public/icon.png",
  "public/apple-icon.png",
  "public/og-image.png",
  "public/logo/dailycalcwell-logo.svg",
  "public/ads.txt",
];

for (const relPath of requiredRoutes) {
  assert.ok(
    fs.existsSync(path.join(root, relPath)),
    `Missing required file: ${relPath}`
  );
}

assert.ok(CATEGORIES.everyday.seoTitle !== CATEGORIES.health.seoTitle);
assert.ok(CATEGORIES.everyday.seoDescription !== CATEGORIES.health.seoDescription);

// 5. Phase 1 indexing policy: INDEXABLE_LOCALES, noindex enforcement, hreflang consistency
assert.ok(INDEXABLE_LOCALES.includes("en"), "English must remain indexable");
const expectedHreflangKeys =
  INDEXABLE_LOCALES.length > 1
    ? [...INDEXABLE_LOCALES.map((l) => LOCALE_CONFIG[l].hreflang), "x-default"].sort()
    : undefined;

const sampleAlternates = buildLanguageAlternates("/percentage-calculator/");
if (INDEXABLE_LOCALES.length <= 1) {
  assert.equal(
    sampleAlternates,
    undefined,
    "buildLanguageAlternates must return undefined when only one locale is indexable"
  );
} else {
  assert.deepEqual(
    Object.keys(sampleAlternates ?? {}).sort(),
    expectedHreflangKeys,
    "hreflang keys must match INDEXABLE_LOCALES + x-default"
  );
}

for (const locale of SUPPORTED_LOCALES) {
  const homeMeta = buildPageMetadata({
    title: "Test Home",
    description: "Test home description",
    path: "/",
    locale,
  });
  const calcMeta = buildCalculatorMetadata("percentage-calculator", locale);
  const homeRobots = homeMeta.robots as { index?: boolean; follow?: boolean };
  const calcRobots = calcMeta.robots as { index?: boolean; follow?: boolean };

  assert.equal(
    homeMeta.alternates?.canonical,
    `${siteUrl}${localizePath("/", locale)}`,
    `Canonical mismatch for home in ${locale}`
  );
  assert.equal(
    calcMeta.alternates?.canonical,
    `${siteUrl}${localizePath("/percentage-calculator/", locale)}`,
    `Canonical mismatch for percentage-calculator in ${locale}`
  );

  if (isIndexable(locale)) {
    assert.equal(homeRobots.index, true, `Expected indexable home for ${locale}`);
    assert.equal(calcRobots.index, true, `Expected indexable calculator for ${locale}`);
    assert.equal(homeRobots.follow, true);
    assert.equal(calcRobots.follow, true);
    if (expectedHreflangKeys) {
      assert.deepEqual(
        Object.keys((calcMeta.alternates?.languages as Record<string, string>) ?? {}).sort(),
        expectedHreflangKeys
      );
    } else {
      assert.equal(
        calcMeta.alternates?.languages,
        undefined,
        `Single-locale indexable page should omit alternates.languages (${locale})`
      );
    }
  } else {
    assert.equal(
      homeRobots.index,
      false,
      `Non-indexable locale ${locale} home must be noindex`
    );
    assert.equal(homeRobots.follow, true, `Non-indexable locale ${locale} home must be follow`);
    assert.equal(
      calcRobots.index,
      false,
      `Non-indexable locale ${locale} calculator must be noindex`
    );
    assert.equal(calcRobots.follow, true);
    assert.equal(
      calcMeta.alternates?.languages,
      undefined,
      `Noindex localized page (${locale}) must omit alternates.languages`
    );
  }
}

// Verify English utility/legal pages set noIndex: true and trust pages remain indexable
const enNoIndexPages = ["terms", "cookie-policy", "sitemap-page"] as const;
for (const pageSlug of enNoIndexPages) {
  const enSource = fs.readFileSync(
    path.join(root, "app", "(en)", pageSlug, "page.tsx"),
    "utf8"
  );
  assert.ok(
    /noIndex:\s*true/.test(enSource),
    `Expected app/(en)/${pageSlug}/page.tsx to set noIndex: true`
  );
  const langSource = fs.readFileSync(
    path.join(root, "app", "[lang]", pageSlug, "page.tsx"),
    "utf8"
  );
  assert.ok(
    /noIndex:\s*true/.test(langSource),
    `Expected app/[lang]/${pageSlug}/page.tsx to set noIndex: true`
  );
}

const enIndexableTrustPages = [
  "about",
  "contact",
  "privacy-policy",
  "disclaimer",
  "editorial-policy",
] as const;
for (const pageSlug of enIndexableTrustPages) {
  const enSource = fs.readFileSync(
    path.join(root, "app", "(en)", pageSlug, "page.tsx"),
    "utf8"
  );
  assert.ok(
    !/noIndex:\s*true/.test(enSource),
    `Expected trust page app/(en)/${pageSlug}/page.tsx to remain indexable`
  );
}

const explicitNoIndexMeta = buildPageMetadata({
  title: "Terms of Use",
  description: "Terms of use description",
  path: "/terms/",
  locale: "en",
  noIndex: true,
});
assert.deepEqual(explicitNoIndexMeta.robots, { index: false, follow: true });
assert.equal(explicitNoIndexMeta.alternates?.languages, undefined);

// 6. Verify sitemap contains ONLY indexable URLs, no noindex URLs, no priority/changeFrequency
const sitemapEntries = sitemap();
const expectedSitemapCount =
  (INDEXABLE_STATIC_ROUTES.length + CALCULATORS.length) * INDEXABLE_LOCALES.length;
assert.equal(
  sitemapEntries.length,
  expectedSitemapCount,
  `Expected ${expectedSitemapCount} sitemap URLs, got ${sitemapEntries.length}`
);

const indexableStaticPaths = new Set(INDEXABLE_STATIC_ROUTES.map((r) => r.path));
const calculatorSlugs = new Set(CALCULATORS.map((c) => c.slug));
const seenSitemapUrls = new Set<string>();

for (const entry of sitemapEntries) {
  assert.ok(!seenSitemapUrls.has(entry.url), `Duplicate sitemap URL: ${entry.url}`);
  seenSitemapUrls.add(entry.url);

  assert.ok(entry.lastModified instanceof Date, `Missing lastModified on ${entry.url}`);
  assert.ok(
    !Number.isNaN(entry.lastModified.getTime()),
    `Invalid lastModified on ${entry.url}`
  );
  assert.equal(
    entry.changeFrequency,
    undefined,
    `changeFrequency should be omitted from sitemap entry ${entry.url}`
  );
  assert.equal(
    entry.priority,
    undefined,
    `priority should be omitted from sitemap entry ${entry.url}`
  );

  const parsedUrl = new URL(entry.url);
  const pathname = parsedUrl.pathname;

  for (const nonIdxLocale of NON_DEFAULT_LOCALES) {
    if (!isIndexable(nonIdxLocale)) {
      assert.ok(
        pathname !== `/${nonIdxLocale}/` && !pathname.startsWith(`/${nonIdxLocale}/`),
        `Non-indexable locale path leaked into sitemap: ${entry.url}`
      );
    }
  }

  for (const noIndexSlug of enNoIndexPages) {
    assert.ok(
      !pathname.endsWith(`/${noIndexSlug}/`),
      `Noindex page leaked into sitemap: ${entry.url}`
    );
  }

  if (expectedHreflangKeys) {
    assert.deepEqual(
      Object.keys(entry.alternates?.languages ?? {}).sort(),
      expectedHreflangKeys,
      `Sitemap hreflang mismatch on ${entry.url}`
    );
  } else {
    assert.equal(
      entry.alternates,
      undefined,
      `Sitemap entry should omit alternates when only one locale is indexable: ${entry.url}`
    );
  }

  // Verify the URL corresponds to an indexable route
  const strippedSlug = pathname.replace(/^\/|\/$/g, "");
  if (indexableStaticPaths.has(pathname)) {
    const meta = buildPageMetadata({
      title: "Route Check",
      description: "Route check description",
      path: pathname,
      locale: "en",
    });
    assert.equal((meta.robots as { index?: boolean }).index, true);
  } else {
    assert.ok(
      calculatorSlugs.has(strippedSlug),
      `Unexpected URL in sitemap: ${entry.url}`
    );
    const meta = buildCalculatorMetadata(strippedSlug, "en");
    assert.equal((meta.robots as { index?: boolean }).index, true);
  }
}

// 7. Verify robots.txt does NOT disallow localized paths (Google must crawl them to see noindex)
const robotsConfig = robots();
const rulesList = Array.isArray(robotsConfig.rules)
  ? robotsConfig.rules
  : [robotsConfig.rules];
for (const rule of rulesList) {
  const disallowed = Array.isArray(rule.disallow)
    ? rule.disallow
    : rule.disallow
      ? [rule.disallow]
      : [];
  for (const locale of NON_DEFAULT_LOCALES) {
    assert.ok(
      !disallowed.some((d) => d === `/${locale}` || d === `/${locale}/`),
      `robots.txt must NOT disallow /${locale}/ so Google can see noindex`
    );
  }
}

// 8. Verify differentiated sitemap lastModified dates
const distinctLastModDates = new Set(
  sitemapEntries.map((entry) =>
    (entry.lastModified as Date).toISOString().slice(0, 10)
  )
);
assert.ok(
  distinctLastModDates.size >= 2,
  `Expected differentiated sitemap lastModified dates, found only: ${[...distinctLastModDates].join(", ")}`
);

// 9. Verify JSON-LD structured data builders
const orgSchema = buildOrganizationSchema();
assert.equal(orgSchema["@type"], "Organization");
assert.ok(orgSchema["@id"].endsWith("/#organization"));

const expectedCurrencyByLocale: Record<string, string> = {
  en: "USD",
  hi: "INR",
  es: "EUR",
  fr: "EUR",
  de: "EUR",
  pt: "BRL",
};
const sampleCalc = CALCULATORS[0];
for (const locale of SUPPORTED_LOCALES) {
  const ws = buildWebSiteSchema(locale);
  assert.equal(ws["@type"], "WebSite");
  assert.equal(ws.publisher["@id"], orgSchema["@id"]);

  const webApp = buildWebApplicationSchema(sampleCalc, locale);
  assert.equal(webApp["@type"], "WebApplication");
  assert.equal(webApp.browserRequirements, "Requires a modern web browser");
  assert.ok(!webApp.browserRequirements.includes("Requires JavaScript"));
  assert.equal(webApp.offers.priceCurrency, expectedCurrencyByLocale[locale]);
}

const collSchema = buildCollectionPageSchema({
  name: CATEGORIES.everyday.name,
  description: CATEGORIES.everyday.seoDescription,
  path: CATEGORIES.everyday.path,
  items: CALCULATORS.filter((c) => c.category === "everyday"),
  locale: "en",
});
assert.equal(collSchema["@type"], "CollectionPage");
assert.equal(collSchema.mainEntity.numberOfItems, 12);

const faqSchema = buildFaqSchema([
  { question: "Test Q?", answer: "Test A." },
]);
assert.equal(faqSchema["@type"], "FAQPage");
assert.equal(faqSchema.mainEntity.length, 1);

// 10. Verify Devanagari font loading and styling for Hindi
const langLayoutSrc = fs.readFileSync(
  path.join(root, "app", "[lang]", "layout.tsx"),
  "utf8"
);
assert.ok(
  langLayoutSrc.includes("Noto_Sans_Devanagari") &&
    langLayoutSrc.includes("--font-devanagari"),
  "app/[lang]/layout.tsx must load Noto_Sans_Devanagari with --font-devanagari"
);
const globalsCssSrc = fs.readFileSync(
  path.join(root, "app", "globals.css"),
  "utf8"
);
assert.ok(
  globalsCssSrc.includes("--font-devanagari") &&
    globalsCssSrc.includes('html[lang="hi"]'),
  "app/globals.css must configure --font-devanagari fallback for html[lang=\"hi\"]"
);

// 11. Verify no hardcoded English ARIA strings remain in components
const forbiddenAriaPatterns: Array<{ file: string; needle: string }> = [
  { file: "components/layout/Header.tsx", needle: 'aria-label="Primary navigation"' },
  { file: "components/layout/Header.tsx", needle: 'aria-label="Mobile navigation"' },
  {
    file: "components/search/CalculatorSearch.tsx",
    needle: 'aria-label="Calculator search results"',
  },
  {
    file: "components/calculators/CalculatorPageLayout.tsx",
    needle: 'aria-label="Medical disclaimer"',
  },
];
for (const check of forbiddenAriaPatterns) {
  const src = fs.readFileSync(path.join(root, check.file), "utf8");
  assert.ok(
    !src.includes(check.needle),
    `Hardcoded English ARIA label found in ${check.file}: ${check.needle}`
  );
}

console.log(
  `Static SEO audit passed: ${INDEXABLE_LOCALES.length} indexable locale(s), ${sitemapEntries.length} sitemap URLs, ${distinctLastModDates.size} distinct lastmod dates, ${SUPPORTED_LOCALES.length} total locales x ${CALCULATORS.length} calculators verified.`
);

