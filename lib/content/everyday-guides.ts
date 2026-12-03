import { CalculatorGuide } from "./types";

export const EVERYDAY_GUIDES: Record<string, CalculatorGuide> = {
  "percentage-calculator": {
    intro:
      "Percentages express a part relative to 100 and appear everywhere from retail taxes (such as VAT, GST, and sales tax) and shopping discounts to exam grades and salary increments. This calculator handles six common percentage questions in one clean workspace.",
    resultExplanation:
      "Depending on your selected mode, the primary figure shows either the resulting numerical value, the percentage share, or the signed percentage change. Secondary details display the exact amount added or subtracted so you can audit every step.",
    formulaTitle: "Core Percentage Formulas",
    formulas: [
      "X% of Y = (X / 100) × Y",
      "X as a % of Y = (X / Y) × 100",
      "Percentage Increase = Original + (Original × Rate / 100)",
      "Percentage Decrease = Original − (Original × Rate / 100)",
      "Percentage Change = ((New − Old) / |Old|) × 100",
      "Percentage Difference = (|A − B| / ((|A| + |B|) / 2)) × 100",
    ],
    stepByStep: [
      "Identify whether you need a share of a total, a comparison between two symmetric values (percentage difference), or a directional shift from an initial baseline (percentage change).",
      "Convert any percentage rate into a decimal by dividing by 100.",
      "Multiply or divide according to the target formula and round only at the final step to preserve precision.",
    ],
    workedExample: {
      title: "Tax Addition vs. Retail Price Increase",
      scenario:
        "A laptop accessory priced at $30 (or €30) increases in price by 18%.",
      calculationSteps: [
        "Convert 18% to decimal form: 18 / 100 = 0.18.",
        "Calculate the increase amount: 30 × 0.18 = 5.40.",
        "Add the increase to the base price: 30 + 5.40 = $35.40 (or €35.40).",
      ],
      outcome: "The final price after an 18% increase is $35.40 (or €35.40).",
    },
    howToUse: [
      "Select one of the six calculation modes from the mode selector.",
      "Enter your numbers, including decimals or negative values if measuring a financial decline.",
      "Review the instant result and copy or share the summary if needed.",
    ],
    assumptionsAndLimitations: [
      "Percentage change is undefined when the starting baseline equals zero because division by zero is not mathematically valid.",
      "Percentage difference uses the midpoint of absolute values and is symmetric; swapping A and B produces the same result, whereas percentage change depends on which number is the original baseline.",
    ],
    faqs: [
      {
        question: "What is the difference between percentage change and percentage difference?",
        answer:
          "Percentage change measures directional movement from an old value to a new value relative to the old value. Percentage difference compares two values symmetrically against their average without assuming either came first.",
      },
      {
        question: "Why does increasing a number by 20% and then decreasing by 20% not return to the original number?",
        answer:
          "The 20% decrease applies to the larger post-increase figure, not the original starting number. For example, 100 increased by 20% becomes 120, and decreasing 120 by 20% removes 24, leaving 96.",
      },
      {
        question: "Can I enter decimal percentages such as 8.25% tax or 12.5%?",
        answer:
          "Yes. All inputs accept decimal values and preserve up to four to six decimal places before final formatting.",
      },
    ],
    references: [
      {
        label: "National Institute of Standards and Technology (NIST) – SI Units & Decimal Arithmetic",
        source: "NIST Reference",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
  },

  "average-calculator": {
    intro:
      "An average summarizes a dataset into a single representative figure, but choosing the wrong type of average can distort decisions. This calculator computes both the simple Arithmetic Mean (alongside Median, Sum, Min, and Max) and a Weighted Average for academic GPAs, course syllabi, portfolio returns, or survey ratings.",
    resultExplanation:
      "In Arithmetic Mean mode, compare the Mean against the Median immediately beside it: when a few unusually high or low numbers skew the Mean (such as one outlier invoice or a single zero quiz score), the Median shows the true middle value. In Weighted Average mode, each entry contributes in proportion to its assigned weight rather than counting equally.",
    formulaTitle: "Mean, Median & Weighted Average Formulas",
    formulas: [
      "Arithmetic Mean = (x₁ + x₂ + ... + xₙ) / n",
      "Median = Middle sorted value (or average of the two middle values when n is even)",
      "Weighted Average = (w₁x₁ + w₂x₂ + ... + wₙxₙ) / (w₁ + w₂ + ... + wₙ)",
    ],
    stepByStep: [
      "For an arithmetic mean, sum every valid numeric observation and divide by the observation count n.",
      "Sort the list ascending to locate the median so you can spot skewness from extreme outliers.",
      "For a weighted average, multiply each value by its corresponding weight (credits, hours, shares, or % weight), add those products, and divide by the sum of all weights.",
    ],
    workedExample: {
      title: "Weighted Course Grade vs. Simple Mean",
      scenario:
        "A university student earns 82% on assignments (weight 30%), 76% on a midterm (weight 30%), and 90% on the final exam (weight 40%).",
      calculationSteps: [
        "Simple unweighted mean would give (82 + 76 + 90) / 3 = 82.67%, treating the final exam equally with homework.",
        "Weighted products: (82 × 30) + (76 × 30) + (90 × 40) = 2,460 + 2,280 + 3,600 = 8,340.",
        "Total weight = 30 + 30 + 40 = 100.",
        "Divide weighted sum by total weight: 8,340 / 100 = 83.4%.",
      ],
      outcome: "The student's weighted final grade is 83.4%, higher than the simple unweighted average.",
    },
    howToUse: [
      "Select Arithmetic Mean for equal-weight lists (test scores, monthly bills) or Weighted Average for credit- or percentage-weighted data.",
      "Enter positive, negative, or decimal numbers in any row; blank trailing rows in Arithmetic mode are skipped automatically.",
      "Click Add Row to grow your dataset or remove unused rows with the trash button.",
    ],
    assumptionsAndLimitations: [
      "Leaving a standard row blank skips it, whereas entering 0 counts zero as a real observation (which lowers an average significantly—useful when modeling missed assignments).",
      "In Weighted Average mode, weights cannot be negative and the total weight sum must exceed zero.",
      "For proportional scaling or comparing two quantities rather than summarizing a list, use the Ratio Calculator.",
    ],
    faqs: [
      {
        question: "When should I use a weighted average instead of a simple arithmetic mean?",
        answer:
          "Use a weighted average whenever some numbers carry more importance or volume than others—such as university credit hours, graded exams, stock position sizes, or multi-batch manufacturing costs.",
      },
      {
        question: "Do weighted average weights have to add up to 100?",
        answer:
          "No. Weights can be credits (like 3 or 4 credit courses), hours, unit quantities, or percentages of any positive total, because the denominator divides by the actual sum of weights.",
      },
      {
        question: "Why look at both the mean and the median?",
        answer:
          "If four people earn $40k and one earns $500k, the mean is $132k while the median is $40k. Viewing both prevents a single outlier from misleading your interpretation.",
      },
    ],
    references: [
      {
        label: "NIST/SEMATECH e-Handbook of Statistical Methods – Measures of Location",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
  },

  "age-calculator": {
    intro:
      "Calculating exact age across months of varying lengths and leap years requires careful calendar arithmetic. This calculator determines your chronological age in years, months, and days from your date of birth to today or any custom target date.",
    resultExplanation:
      "The primary result breaks your age into completed calendar years, completed months since your last birthday anniversary, and remaining days. You also see total days lived, total weeks, and a countdown to your upcoming birthday.",
    formulaTitle: "Calendar Age & Leap-Year Logic",
    formulas: [
      "Completed Years = Target Year − Birth Year (adjusted if birth month/day has not yet occurred)",
      "Remaining Days = Borrowed from the actual days in the preceding calendar month (28, 29, 30, or 31)",
      "Total Days Lived = (Target UTC Midnight − Birth UTC Midnight) / 86,400,000 ms",
    ],
    stepByStep: [
      "Subtract birth year, month, and day from the target date.",
      "If the day difference is negative, borrow the exact number of days in the month immediately preceding the target date.",
      "If the month difference is negative, borrow 12 months from the year count.",
      "Compute total elapsed days across all intervening leap years (years divisible by 4, excluding century years not divisible by 400).",
    ],
    workedExample: {
      title: "Leap-Year Birthday Example",
      scenario:
        "Someone born on February 29, 2000 checks their age on November 24, 2026.",
      calculationSteps: [
        "Years elapsed: 2026 − 2000 = 26 years.",
        "Months from February to November: 8 completed months (Feb 29 to Oct 29).",
        "Days from Oct 29 to Nov 24: 26 days (since October has 31 days: 31 − 29 + 24 = 26).",
      ],
      outcome: "Exact age is 26 years, 8 months, and 26 days.",
    },
    howToUse: [
      "Select your Date of Birth using the calendar input.",
      "Keep the Target Date set to today or choose a past or future date to calculate age on a specific date.",
      "Review exact age, total days lived, and the next birthday countdown.",
    ],
    assumptionsAndLimitations: [
      "Calculations follow the standard Gregorian calendar used internationally.",
      "If a person was born on February 29, their birthday in non-leap years is mapped to February 28 for countdown purposes.",
      "Future birth dates relative to the target date are rejected with a clear validation error.",
    ],
    faqs: [
      {
        question: "What is a chronological age calculator and how does it work?",
        answer:
          "A chronological age calculator finds the exact calendar time elapsed since your birth date in completed years, months, and remaining days—commonly used for school admissions, official forms, clinical assessments, and age verification.",
      },
      {
        question: "How does this calculator handle leap years such as 2000 or 2024?",
        answer:
          "Total days lived includes every February 29 between your birth date and target date using standard Gregorian leap-year rules.",
      },
      {
        question: "Why can age in months and days differ slightly from dividing total days by 30?",
        answer:
          "Calendar months vary between 28 and 31 days. This calculator uses exact calendar month boundaries rather than a fixed 30-day approximation.",
      },
    ],
    references: [
      {
        label: "ISO 8601 Date and Time Standard & Gregorian Calendar Rules",
        source: "U.S. Naval Observatory / ISO",
      },
    ],
  },

  "date-calculator": {
    intro:
      "Project future deadlines or look up past calendar dates by adding or subtracting any mix of years, months, weeks, and days from a chosen starting date. Ideal for 60- or 90-day visa windows, contract notice deadlines, billing cycles, and warranty expirations. If you already know both dates and want to count the days separating them, use the Days Between Dates Calculator instead.",
    resultExplanation:
      "The calculator displays the resulting calendar date in full local wording, its weekday (helpful for spotting whether a deadline falls on a weekend), and the ISO-8601 date string (YYYY-MM-DD) for forms and spreadsheets.",
    formulaTitle: "Gregorian Calendar Offset Order",
    formulas: [
      "Step 1: Target Month/Year = Start Month + (±Years × 12 ± Months), clamping day to destination month length",
      "Step 2: Final Date = Step 1 Date ± (Weeks × 7 + Days)",
    ],
    stepByStep: [
      "Anchor the chosen starting calendar date in UTC so daylight-saving transitions never add or drop a day.",
      "Apply Years and Months first; if the starting day exceeds the destination month's days (for example, adding 1 month to January 31), clamp cleanly to the last day of that month (February 28 or 29).",
      "Apply Weeks (multiplied by 7) and remaining Days sequentially to obtain the exact target calendar date and day of the week.",
    ],
    workedExample: {
      title: "Adding 1 Month and 10 Days to a Month-End Date",
      scenario: "Add 1 month and 10 days to January 31, 2024 (a leap year).",
      calculationSteps: [
        "Adding 1 month to January 31, 2024 clamps to February 29, 2024 (rather than overflowing into March).",
        "Adding 10 calendar days from February 29, 2024 lands on March 10, 2024.",
      ],
      outcome: "The resulting date is Sunday, March 10, 2024 (2024-03-10).",
    },
    howToUse: [
      "Choose your Starting Date with the calendar picker or type it as YYYY-MM-DD.",
      "Select Add (+) to project forward or Subtract (−) to count backward.",
      "Fill in Years, Months, Weeks, and Days (leave unused fields at 0) and inspect the weekday and ISO result.",
    ],
    assumptionsAndLimitations: [
      "Because calendar months range from 28 to 31 days, adding '1 month and 10 days' (applied month-first) can differ by 1–3 days from adding '40 days' directly.",
      "All offsets count calendar days rather than excluding weekends or regional bank holidays.",
      "Need the day count between two existing dates rather than shifting a single date? Switch to the Days Between Dates Calculator.",
    ],
    faqs: [
      {
        question: "How do I find what date will be 60 or 90 days from today?",
        answer:
          "Keep today's date as the starting date, select Add (+), enter 60 or 90 in Days, and keep years, months, and weeks at 0 to read the exact target date and weekday.",
      },
      {
        question: "What happens if I add 1 month to January 31?",
        answer:
          "Because February only has 28 days (or 29 in a leap year), the month step clamps to the final valid day of February rather than jumping into March.",
      },
      {
        question: "When should I use the Date Calculator vs. Days Between Dates Calculator?",
        answer:
          "Use the Date Calculator when you have one date plus a duration (like '+90 days') and need the resulting target date. Use the Days Between Dates Calculator when you already have both a start date and an end date and want to count the days between them.",
      },
    ],
    references: [
      {
        label: "Time and Date Standards – Gregorian Calendar Rules",
        source: "NIST Time and Frequency Division",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
  },

  "days-between-dates-calculator": {
    intro:
      "Count the exact number of calendar days, full weeks, and approximate months between any two dates. Built for rental leases, paid leave requests, visa stays, shipping transit checks, and academic terms. To project a target date forward or backward by a number of days or months, use the Date Calculator instead.",
    resultExplanation:
      "The primary result shows the total day span alongside a breakdown in weeks plus remaining days. Enabling 'Include end date (+1 day)' switches from elapsed nights (exclusive) to inclusive calendar days—essential when both the first and final date are part of a leave request or contract.",
    formulaTitle: "Exclusive vs. Inclusive Day Difference Formulas",
    formulas: [
      "Exclusive Days (Elapsed Span) = |End Date (UTC) − Start Date (UTC)| / 86,400,000",
      "Inclusive Days (Both Endpoints Counted) = Exclusive Days + 1",
      "Weeks & Remainder = floor(Total Days / 7) weeks + (Total Days mod 7) days",
    ],
    stepByStep: [
      "Normalize both Start Date and End Date to UTC midnight so 23-hour or 25-hour daylight-saving changes never skew the count.",
      "Take the absolute millisecond difference and divide by 86,400,000 ms/day to find the elapsed day count.",
      "Add 1 day when counting inclusively (such as Monday through Friday = 5 working days instead of 4 overnight gaps).",
    ],
    workedExample: {
      title: "Inclusive Work Leave vs. Hotel Nights",
      scenario:
        "Compare the span from Monday, March 2, 2026 to Friday, March 6, 2026 for a hotel booking versus paid time off.",
      calculationSteps: [
        "Exclusive difference (check-in Mar 2 to check-out Mar 6): 4 nights.",
        "Inclusive leave (Mar 2, 3, 4, 5, and 6): 4 + 1 = 5 calendar days.",
      ],
      outcome: "4 nights exclusive, or 5 days inclusive (0 weeks and 5 days).",
    },
    howToUse: [
      "Pick a Start Date and End Date using the calendar control or YYYY-MM-DD input.",
      "Check 'Include end date (+1 day)' for inclusive ranges like PTO, workshops, or event spans; leave unchecked for nights or elapsed days.",
      "Review total days, weeks + remainder days, and approximate months/years.",
    ],
    assumptionsAndLimitations: [
      "Counts total calendar days (including Saturdays, Sundays, and public holidays) rather than business-day-only filtering.",
      "Approximate months divide total days by 30.436875 and approximate years divide by 365.2425; for exact years-months-days age milestones, use the Age Calculator.",
      "If End Date is earlier than Start Date, the tool outputs the positive absolute span and flags the reversed order.",
    ],
    faqs: [
      {
        question: "When should I check 'Include end date'?",
        answer:
          "Check it whenever both the start day and final day belong to the span—such as employee leave (Mon–Fri = 5 days), conference schedules, or billing periods. Leave it unchecked for hotel nights or elapsed duration.",
      },
      {
        question: "Does daylight saving time affect the day count?",
        answer:
          "No. Dates are anchored to UTC midnight, preventing clock shifts from altering the day total.",
      },
      {
        question: "How is this different from the Date Calculator?",
        answer:
          "This tool takes two calendar dates and counts the span between them, whereas the Date Calculator takes one starting date and adds or subtracts days, weeks, months, or years to find a new date.",
      },
    ],
    references: [
      {
        label: "ISO 8601 Calendar Date Representation",
        source: "International Organization for Standardization",
      },
    ],
  },

  "discount-calculator": {
    intro:
      "Calculate exact sale savings and final checkout prices in 156 world currencies (including USD, EUR, INR, GBP, JPY, BRL, CAD, AUD, and AED). Enter any pre-tax list price and percent-off discount to verify store tags, seasonal promotions, or coupon codes before tax.",
    resultExplanation:
      "Your final sale price appears in native currency formatting alongside the exact amount saved. Selecting a currency updates symbols, digit grouping, and decimal conventions automatically—for example, 0 decimals for JPY and KRW, 2 decimals for USD/EUR/INR, and 3 decimals for KWD/BHD.",
    formulaTitle: "Discount & Sale Price Formulas",
    formulas: [
      "Discount Amount = Original Price × (Discount % / 100)",
      "Final Price = Original Price − Discount Amount = Original Price × (1 − Discount % / 100)",
      "Stacked Discounts (d₁% then d₂%) = Original Price × (1 − d₁/100) × (1 − d₂/100)",
    ],
    stepByStep: [
      "Select your currency from the quick-pick bar or searchable 156-currency list.",
      "Multiply the listed price by the discount percentage divided by 100 to find total savings.",
      "Subtract savings from the original price to get the discounted pre-tax price (or multiply directly by 1 − rate).",
    ],
    workedExample: {
      title: "Single 25% Sale vs. Stacked 20% + 10% Coupon",
      scenario: "Compare a flat 25% discount on a $150 item against a '20% off + extra 10% coupon' offer.",
      calculationSteps: [
        "Flat 25% off: savings = 150 × 0.25 = $37.50; final price = $112.50.",
        "Stacked 20% then 10%: first 150 × 0.80 = $120.00; then 120 × 0.90 = $108.00 (effective 28% off, NOT 30%).",
      ],
      outcome: "A 25% discount yields $112.50 ($37.50 saved), while stacked 20% + 10% yields $108.00 ($42.00 saved).",
    },
    howToUse: [
      "Choose your local or shopping currency from the selector.",
      "Enter the Original Price and the Discount Percentage (0% to 100%).",
      "To calculate an additional promo code on top of an already marked-down price, copy the interim Final Price back into Original Price and run the second percentage.",
    ],
    assumptionsAndLimitations: [
      "Computes pre-tax prices: sales tax, VAT, or GST rules vary by country (tax-exclusive in the US/Canada vs. tax-inclusive shelf prices in the EU/UK/India) and must be applied separately if your region adds tax at checkout.",
      "Currency selection formats numbers locally without converting exchange rates.",
      "Evaluating business resale profit margin rather than consumer savings? Use the Profit and Loss Calculator.",
    ],
    faqs: [
      {
        question: "How do I calculate stacked discounts like 20% off plus an extra 10% off?",
        answer:
          "Apply 20% first, then enter the discounted price as the new Original Price and apply 10%. Stacked 20% + 10% equals 28% total savings (1 − 0.80 × 0.90 = 0.28), not 30%.",
      },
      {
        question: "Should I apply a discount before or after sales tax / VAT?",
        answer:
          "In most jurisdictions, store percentage discounts reduce the pre-tax item price, and sales tax or VAT is calculated on the reduced sale price.",
      },
      {
        question: "Does currency selection convert exchange rates?",
        answer:
          "No. Choosing any of the 156 ISO-4217 currencies applies that currency's native symbol, decimal precision, and separator rules without live foreign-exchange conversion.",
      },
    ],
    references: [
      {
        label: "Consumer Pricing & Percentage Discount Arithmetic",
        source: "Standard Commercial Math",
      },
    ],
  },

  "profit-loss-calculator": {
    intro:
      "Analyze retail pricing, freelance quotes, or e-commerce unit economics across 156 world currencies. Enter your unit Cost Price and Selling Price to view net profit or loss alongside both Markup % (return on cost) and Gross Profit Margin % (share of revenue).",
    resultExplanation:
      "Merchants frequently confuse Markup with Profit Margin—even though a 25% markup only produces a 20% gross margin. This tool shows all three metrics together so you never underprice inventory when targeting a specific revenue margin.",
    formulaTitle: "Profit, Loss, Margin & Markup Formulas",
    formulas: [
      "Profit or Loss = Selling Price − Cost Price",
      "Markup % (on Cost) = ((Selling Price − Cost Price) / Cost Price) × 100",
      "Gross Profit Margin % (on Revenue) = ((Selling Price − Cost Price) / Selling Price) × 100",
    ],
    stepByStep: [
      "Subtract Cost Price (landed unit cost) from Selling Price; positive results show Profit and negative results show Loss.",
      "Divide the profit or loss by Cost Price × 100 to calculate Percentage on Cost (Markup).",
      "Divide net profit by Selling Price × 100 to calculate Gross Profit Margin (returns negative margin on a loss).",
    ],
    workedExample: {
      title: "Why a 25% Markup Equals a 20% Margin",
      scenario: "An online seller sources a product at $80 ($80 / €80 / ₹80) and sells it for $100 ($100 / €100 / ₹100).",
      calculationSteps: [
        "Net Profit = 100 − 80 = $20.",
        "Markup % on Cost = (20 / 80) × 100 = 25.00%.",
        "Gross Profit Margin % = (20 / 100) × 100 = 20.00%.",
      ],
      outcome: "Profit is $20, representing a 25% markup over cost and a 20% gross profit margin on sales.",
    },
    howToUse: [
      "Pick your reporting currency from 156 ISO-4217 currencies.",
      "Include shipping, packaging, and marketplace fees inside Cost Price if you want contribution margin rather than pure product spread.",
      "Review net dollar/local profit, markup %, and gross margin % side by side.",
    ],
    assumptionsAndLimitations: [
      "Compares direct Selling Price against Cost Price; indirect taxes (VAT/GST), payment processing fees, returns, and fixed overhead are only reflected if baked into your inputs.",
      "Cost Price must be greater than zero so cost-based percentage calculations remain mathematically defined.",
    ],
    faqs: [
      {
        question: "Why is gross profit margin always lower than markup on a profitable sale?",
        answer:
          "Because selling price exceeds cost on every profitable sale, dividing the same dollar profit by the larger selling price produces a smaller percentage than dividing by cost.",
      },
      {
        question: "How do I account for marketplace fees or shipping?",
        answer:
          "Add shipping, packaging, and platform commission to your Cost Price (landed cost) to test whether your selling price still preserves your target margin.",
      },
      {
        question: "What happens if selling price equals cost price?",
        answer:
          "The calculator reports Breakeven with 0 profit, 0% margin, and 0% markup.",
      },
    ],
    references: [
      {
        label: "U.S. Small Business Administration – Pricing and Profit Margin Concepts",
        source: "SBA Business Guide",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
  },

  "ratio-calculator": {
    intro:
      "Scale cooking recipes, check display aspect ratios, mix concrete or solutions, and solve proportions quickly. Switch between Simplify Mode (supports 2, 3, or more terms), Solve Missing Value (A : B = C : X), and Compare Two Ratios side by side.",
    resultExplanation:
      "Simplify mode divides every term by the Greatest Common Divisor (GCD), scaling decimal inputs to whole integers automatically. Solve mode isolates X via cross-multiplication, and Compare mode evaluates both ratios as decimals to test exact equality.",
    formulaTitle: "Ratio & Proportion Formulas",
    formulas: [
      "Simplified Multi-Term Ratio (A : B : C) = (A / GCD) : (B / GCD) : (C / GCD)",
      "Solve Proportion (A : B = C : X)  ⇒  X = (B × C) / A",
      "Ratio Comparison: evaluate A ÷ B versus C ÷ D",
    ],
    stepByStep: [
      "In Simplify mode, multiply out decimals if present, find the Greatest Common Divisor across all terms via the Euclidean algorithm, and divide each term by that GCD.",
      "In Solve mode, cross-multiply B and C, then divide by A to find the unknown proportional term X.",
      "In Compare mode, divide A by B and C by D to compare decimal quotients directly.",
    ],
    workedExample: {
      title: "Simplifying a 3-Term Mix Ratio & Scaling Recipes",
      scenario: "Simplify the 3-part mix ratio 12 : 18 : 30.",
      calculationSteps: [
        "Find GCD(12, 18) = 6, then GCD(6, 30) = 6.",
        "Divide all three terms by 6: 12÷6 = 2, 18÷6 = 3, 30÷6 = 5.",
      ],
      outcome: "The lowest-terms equivalent ratio is 2 : 3 : 5.",
    },
    howToUse: [
      "Select Simplify a Ratio, Solve Missing Value, or Compare Two Ratios.",
      "In Simplify mode, click Add Term to simplify 3-part, 4-part, or larger ratios (minimum 2 positive terms).",
      "For adding or multiplying fractional quantities directly rather than part-to-part ratios, use the Fraction Calculator.",
    ],
    assumptionsAndLimitations: [
      "Simplification requires positive non-zero terms; decimals up to 6 fractional places are supported cleanly.",
      "In Solve mode (A : B = C : X), A cannot be zero because division by zero is undefined.",
      "Remember that a part-to-part ratio like 1 : 2 (1 part concentrate to 2 parts water) equals 3 total parts, or a 1/3 fraction of the total mixture.",
    ],
    faqs: [
      {
        question: "Can I simplify a ratio with three or four numbers?",
        answer:
          "Yes. Use Add Term in Simplify mode to reduce multi-ingredient recipes, financial splits, or concrete ratios of three or more quantities.",
      },
      {
        question: "How do I check if 16:9 and 1920:1080 are equivalent?",
        answer:
          "Switch to Compare Two Ratios and enter A=16, B=9 and C=1920, D=1080. Both equal 1.777778, confirming an exact match.",
      },
      {
        question: "What is the difference between a ratio and a fraction?",
        answer:
          "A ratio commonly compares part-to-part (e.g., 2 cups flour to 1 cup water), while a fraction expresses part-to-whole (2/3 of the mixture). Use our Fraction Calculator when adding or multiplying fractional parts.",
      },
    ],
    references: [
      {
        label: "Elementary Number Theory – Euclidean Algorithm for Greatest Common Divisor",
        source: "Standard Mathematics",
      },
    ],
  },

  "fraction-calculator": {
    intro:
      "Add, subtract, multiply, and divide two fractions with automatic reduction to lowest terms, mixed-number conversion, and decimal readout. Ideal for imperial woodworking measurements, baking conversions, and verifying algebra steps.",
    resultExplanation:
      "Whenever the reduced numerator is at least as large as the denominator (an improper fraction such as 19/12), the tool presents both the algebraic improper form (19/12) and the mixed number (1 7/12) alongside its decimal equivalent.",
    formulaTitle: "Fraction Arithmetic & Reduction Rules",
    formulas: [
      "Addition: (a/b) + (c/d) = (ad + bc) / (bd)",
      "Subtraction: (a/b) − (c/d) = (ad − bc) / (bd)",
      "Multiplication: (a/b) × (c/d) = (ac) / (bd)",
      "Division: (a/b) ÷ (c/d) = (ad) / (bc)   (c ≠ 0)",
    ],
    stepByStep: [
      "Compute the cross-multiplied numerator (for add/subtract) or direct product (for multiply/divide by reciprocal).",
      "Keep the denominator strictly positive by moving any minus sign onto the numerator.",
      "Reduce numerator and denominator by dividing both by their Greatest Common Divisor (GCD).",
      "Extract whole units via integer division to display the mixed number whenever |numerator| ≥ denominator.",
    ],
    workedExample: {
      title: "Adding Two Fractions with Unlike Denominators",
      scenario: "Calculate 3/4 + 5/6.",
      calculationSteps: [
        "Cross-multiply numerators: (3 × 6) + (5 × 4) = 18 + 20 = 38.",
        "Multiply denominators: 4 × 6 = 24, yielding 38/24.",
        "Divide by GCD(38, 24) = 2 to reduce to lowest terms: 19/12.",
        "Convert to mixed number: 19 ÷ 12 = 1 remainder 7 → 1 7/12 (decimal ≈ 1.583333).",
      ],
      outcome: "3/4 + 5/6 equals 19/12, or 1 7/12 as a mixed number.",
    },
    howToUse: [
      "Enter whole-integer numerators and non-zero whole-integer denominators for both fractions.",
      "Select Add (+), Subtract (−), Multiply (×), or Divide (÷).",
      "To enter a mixed number like 2 3/4, convert it to an improper fraction first: (2×4 + 3)/4 = 11/4.",
    ],
    assumptionsAndLimitations: [
      "Inputs accept integers (positive, negative, or 0 for numerators; non-zero integers for denominators).",
      "Dividing by a second fraction whose numerator is 0 is blocked because division by zero is undefined.",
      "To simplify multi-part ratios (A : B : C) or solve proportions, use the Ratio Calculator.",
    ],
    faqs: [
      {
        question: "Why does the calculator show both 19/12 and 1 7/12?",
        answer:
          "19/12 is the simplified improper fraction preferred in algebra and equations, while 1 7/12 is the mixed number used on tape measures, rulers, and kitchen recipes.",
      },
      {
        question: "How do I enter a mixed number such as 2 1/3?",
        answer:
          "Multiply the whole number by the denominator and add the numerator: (2 × 3 + 1)/3 = 7/3, then enter 7 as the numerator and 3 as the denominator.",
      },
      {
        question: "Can I enter negative fractions?",
        answer:
          "Yes. Placing a minus sign in either the numerator or denominator produces the properly signed reduced fraction.",
      },
    ],
    references: [
      {
        label: "Fraction Arithmetic & Rational Number Reduction",
        source: "Standard Mathematics",
      },
    ],
  },

  "time-calculator": {
    intro:
      "Add or subtract durations expressed in hours and minutes using exact base-60 arithmetic. Built for totaling weekly timesheet blocks, combining flight layovers, summing video or podcast editing timelines, and subtracting break durations. To measure elapsed clock time between a start time and end time (such as 22:15 to 06:45), use the Time Duration Calculator instead.",
    resultExplanation:
      "Because an hour contains 60 minutes rather than 100, adding 4.45 + 3.35 on a standard decimal calculator gives the wrong result. This tool converts each hours-and-minutes block to total minutes, adds or subtracts cleanly, and outputs formatted hours/minutes, total minutes, and 24-hour day equivalents.",
    formulaTitle: "Sexagesimal (Base-60) Time Arithmetic",
    formulas: [
      "Total Minutes = (Hours₁ × 60 + Minutes₁) ± (Hours₂ × 60 + Minutes₂)",
      "Result Hours = sign × floor(|Total Minutes| / 60)",
      "Result Minutes = |Total Minutes| mod 60  |  Days Equivalent = Total Minutes / 1,440",
    ],
    stepByStep: [
      "Convert both durations into total minutes by multiplying hours by 60 and adding minutes.",
      "Add or subtract the minute totals depending on the selected operation.",
      "Divide the absolute minute total by 60: the quotient gives hours and the remainder gives leftover minutes (0–59).",
    ],
    workedExample: {
      title: "Combining Two Daily Work Blocks",
      scenario: "Add a morning session of 4 hours 45 minutes and an afternoon session of 3 hours 35 minutes.",
      calculationSteps: [
        "Block 1 in minutes: (4 × 60) + 45 = 285 minutes.",
        "Block 2 in minutes: (3 × 60) + 35 = 215 minutes.",
        "Add totals: 285 + 215 = 500 minutes.",
        "Convert back to base-60: 500 ÷ 60 = 8 hours with 20 minutes left over (8h 20m).",
      ],
      outcome: "Combined duration is 8h 20m (500 total minutes, or 0.35 of a 24-hour day).",
    },
    howToUse: [
      "Choose Add (+) to combine two durations or Subtract (−) to deduct a break or time credit.",
      "Enter non-negative integers for Hours and Minutes (even values ≥ 60 minutes are normalized automatically).",
      "Need clock start-to-end shift math or decimal billing hours (e.g., 8.5 hrs)? Open the Time Duration Calculator.",
    ],
    assumptionsAndLimitations: [
      "Operates on elapsed hour-and-minute durations (not clock timestamps with AM/PM or time zones).",
      "Subtracting a larger duration from a smaller duration returns a clearly signed negative duration (e.g. −1h 15m).",
      "Does not automatically convert to decimal hours in the primary headline; divide Total Minutes by 60 for payroll decimals.",
    ],
    faqs: [
      {
        question: "What if I enter 90 or 120 minutes directly into the minutes field?",
        answer:
          "Because both inputs are converted to total minutes first, entering 0h 90m automatically normalizes into 1h 30m before adding or subtracting.",
      },
      {
        question: "When should I use the Time Calculator vs. Time Duration Calculator?",
        answer:
          "Use the Time Calculator when you already know durations (such as 4h 45m + 3h 35m). Use the Time Duration Calculator when you have a Start Time and End Time on a clock (such as 09:00 to 17:30 or an overnight 22:15 to 06:45 shift).",
      },
      {
        question: "Why does 4h 45m + 3h 35m equal 8h 20m instead of 7h 80m?",
        answer:
          "Time uses base-60 minutes. When the minute sum reaches 80, 60 minutes carry over as +1 hour, leaving 20 minutes.",
      },
    ],
    references: [
      {
        label: "Sexagesimal (Base-60) Time Measurement",
        source: "NIST Time Standards",
      },
    ],
  },

  "time-duration-calculator": {
    intro:
      "Calculate exact elapsed hours, minutes, and payroll-ready decimal hours between a clock Start Time and End Time—with built-in support for overnight shifts and late-night travel crossing midnight. To add or subtract durations like 4h 45m + 3h 35m directly, use the Time Calculator instead.",
    resultExplanation:
      "Unlike a simple duration adder, this clock-interval tool outputs both HH:MM elapsed time and Decimal Hours (such as 8.50 hours for 8h 30m) so you can multiply straight by an hourly billing or wage rate.",
    formulaTitle: "Clock Interval & Midnight Crossover Formulas",
    formulas: [
      "Start Minutes = (Start Hour × 60) + Start Minute",
      "End Minutes = (End Hour × 60) + End Minute",
      "Elapsed Minutes = End − Start (plus 1,440 if End < Start and overnight mode is enabled)",
      "Decimal Hours = Elapsed Minutes / 60",
    ],
    stepByStep: [
      "Convert both Start Time and End Time into minutes elapsed since 00:00 midnight.",
      "Subtract Start Minutes from End Minutes.",
      "If End Time appears earlier than Start Time and 'Allow overnight interval' is enabled, add 1,440 minutes (24 hours) to span midnight.",
      "Format the elapsed minutes into hours, remaining minutes, and decimal hours (minutes ÷ 60).",
    ],
    workedExample: {
      title: "Overnight Nurse or Warehouse Shift",
      scenario: "A night shift starts at 22:15 (10:15 PM) and ends at 06:45 (6:45 AM) the next morning.",
      calculationSteps: [
        "Convert to minutes since midnight: 22:15 = 1,335 min; 06:45 = 405 min.",
        "Raw difference = 405 − 1,335 = −930 min; add 1,440 min for midnight crossover = 510 min.",
        "510 min ÷ 60 = 8 hours 30 minutes, or 8.50 decimal hours.",
      ],
      outcome: "The overnight elapsed span is 8h 30m (8.50 decimal hours, 510 minutes).",
    },
    howToUse: [
      "Pick Start Time and End Time in the native time inputs.",
      "Keep 'Allow overnight interval' checked for night shifts or red-eye flights crossing midnight; uncheck it to catch accidental AM/PM entry errors on same-day work.",
      "Read elapsed hours/minutes, decimal hours for timesheets, and total minutes.",
    ],
    assumptionsAndLimitations: [
      "Covers single intervals up to 24 hours across at most one midnight boundary; for multi-day spans across dates, use the Days Between Dates Calculator.",
      "Does not automatically subtract unpaid lunch or rest breaks—deduct break length using the Time Calculator if needed.",
      "Assumes both timestamps share the same local time zone without daylight-saving transitions.",
    ],
    faqs: [
      {
        question: "Why does payroll ask for decimal hours like 8.50 instead of 8h 30m?",
        answer:
          "Wage and invoicing formulas multiply hourly rates by decimal hours: 8.50 × $25 = $212.50, whereas mistakenly entering 8.30 would underpay by $5.00.",
      },
      {
        question: "When should I uncheck 'Allow overnight interval'?",
        answer:
          "Uncheck it when tracking strictly same-day appointments or daytime office hours so the calculator alerts you if the end time accidentally precedes the start time.",
      },
      {
        question: "How is Time Duration Calculator different from the Time Calculator?",
        answer:
          "Time Duration measures elapsed time between two clock times (Start → End) and outputs decimal hours; Time Calculator adds or subtracts two already-known durations (e.g., 4h 45m + 3h 35m).",
      },
    ],
    references: [
      {
        label: "U.S. Department of Labor – Decimal Hour Timekeeping Practices",
        source: "DOL Guidance",
      },
    ],
  },

  "unit-converter": {
    intro:
      "Convert cleanly between metric (SI) and imperial or US customary measurements across six everyday categories: Length, Weight & Mass, Temperature, Volume, Speed, and Area. Built with exact international constants for travel, recipes, logistics, engineering, and fitness tracking.",
    resultExplanation:
      "Linear categories convert through exact international SI base definitions (such as 1 inch = 2.54 cm exact and 1 lb = 0.45359237 kg exact), while Temperature converts with affine offsets (°C, °F, K) and enforces absolute zero bounds.",
    formulaTitle: "Exact Metric–Imperial Constants",
    formulas: [
      "Length: 1 in = 2.54 cm (exact)  |  1 ft = 0.3048 m  |  1 mi = 1.609344 km",
      "Weight: 1 lb = 0.45359237 kg (exact)  |  1 oz = 28.349523125 g  |  1 t = 1,000 kg",
      "Temperature: °F = (°C × 9/5) + 32  |  °C = (°F − 32) × 5/9  |  K = °C + 273.15",
      "Volume & Area: 1 US gal = 3.785411784 L  |  1 acre = 4,046.8564 m²",
    ],
    stepByStep: [
      "Pick one of the six measurement categories (Length, Weight, Temperature, Volume, Speed, or Area).",
      "Enter your value and select From and To units, or click Swap to reverse direction immediately.",
      "Linear units normalize to a metric base unit before scaling to the target unit; temperatures adjust for both scale factor (1.8) and zero offset (32 or 273.15).",
    ],
    workedExample: {
      title: "Converting Body Weight and Fever Temperature",
      scenario: "Convert 72 kg to pounds and 100.4°F to degrees Celsius.",
      calculationSteps: [
        "Weight: 72 kg ÷ 0.45359237 kg/lb = 158.732829 lb.",
        "Temperature: (100.4°F − 32) × 5/9 = 68.4 × 5/9 = 38.0°C.",
      ],
      outcome: "72 kg equals approximately 158.73 lb, and 100.4°F equals exactly 38.0°C.",
    },
    howToUse: [
      "Choose a measurement category tab.",
      "Type any decimal or negative value (where valid) and select From and To units.",
      "Use Swap Units to flip the conversion without retyping numbers.",
    ],
    assumptionsAndLimitations: [
      "Volume units represent US customary liquid volume (1 US gal = 3.7854 L; 1 US cup = 236.588 mL), not UK imperial gallons (4.546 L).",
      "Physical lower bounds are enforced: length, weight, volume, speed, and area cannot be negative, and temperatures cannot drop below absolute zero (−273.15°C / −459.67°F / 0 K).",
    ],
    faqs: [
      {
        question: "How do I convert cm to feet, kg to lbs, or Celsius to Fahrenheit?",
        answer:
          "Select Length, Weight, or Temperature above, set the From and To dropdowns (for instance cm → ft, kg → lb, or °C → °F), and type your figure for an instant NIST-standardized conversion.",
      },
      {
        question: "Are the conversion factors exact or rounded?",
        answer:
          "Definitions like 1 in = 2.54 cm and 1 lb = 0.45359237 kg follow exact international agreements, with final display rounded cleanly up to 6 decimal places.",
      },
      {
        question: "Why does US gallon differ from UK Imperial gallon?",
        answer:
          "The US liquid gallon equals 231 cubic inches (3.785 L), whereas the UK imperial gallon equals 4.546 L. All volume labels here specify US customary units explicitly.",
      },
    ],
    references: [
      {
        label: "NIST Handbook 44 – Appendix C: General Tables of Units of Measurement",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
  },
};
