import { CalculatorGuide } from "./types";

export const HEALTH_GUIDES: Record<string, CalculatorGuide> = {
  "bmi-calculator": {
    intro:
      "Body Mass Index (BMI) is a widely used population screening ratio comparing weight to height squared. Use this tool with either metric units (kilograms and centimetres) or imperial units (pounds, feet, and inches) to check your adult BMI number and standard category.",
    resultExplanation:
      "The calculator outputs your numeric BMI, its standard adult WHO/CDC weight category (Underweight below 18.5, Normal weight 18.5–24.9, Overweight 25.0–29.9, Obesity 30.0+), and the corresponding weight range for your height. Remember that BMI is an initial screening measure—not a clinical diagnosis of body fatness or health.",
    formulaTitle: "BMI Formula (Metric & Imperial)",
    formulas: [
      "Metric: BMI = Weight (kg) / [Height (m)]²",
      "Imperial: BMI = 703 × Weight (lb) / [Height (in)]²",
    ],
    stepByStep: [
      "Convert height to metres (cm ÷ 100) or total inches (feet × 12 + inches).",
      "Square the height value.",
      "Divide weight by height squared (multiplying by 703 if using pounds and inches).",
      "Compare the result against standard adult WHO/CDC cutoffs.",
    ],
    workedExample: {
      title: "Metric & Imperial BMI Examples",
      scenario:
        "Adult A is 172 cm tall and weighs 70 kg. Adult B is 5 ft 8 in (68 in) tall and weighs 160 lb.",
      calculationSteps: [
        "Adult A: 70 ÷ (1.72 × 1.72) = 70 ÷ 2.9584 = 23.7 (Normal weight).",
        "Adult B: 703 × 160 ÷ (68 × 68) = 112,480 ÷ 4,624 = 24.3 (Normal weight).",
      ],
      outcome: "Adult A has a BMI of 23.7 and Adult B has a BMI of 24.3.",
    },
    howToUse: [
      "Toggle between Metric (kg / cm) and Imperial (lb / ft + in).",
      "Enter your height and current body weight.",
      "Review your BMI score, standard adult category, and healthy BMI weight range.",
    ],
    assumptionsAndLimitations: [
      "Adult BMI vs. Child BMI: Standard adult cutoffs (18.5 / 25 / 30) apply only to adults aged 20 and older. Children and teens (ages 2–19) require age- and sex-specific BMI-for-age percentile charts rather than fixed adult thresholds.",
      "BMI does not directly measure body fat, muscle mass, bone density, or visceral fat distribution; muscular athletes can score in the overweight range despite low body fat.",
      "Some regional clinical guidelines (for example, Asia-Pacific and regional health consensus cutoffs) note that metabolic risk can occur at lower BMI thresholds (such as ≥23 kg/m²) than standard global cutoffs.",
    ],
    medicalDisclaimer:
      "BMI is a general screening indicator and is not a diagnosis of health, body composition, or disease risk. Consult a qualified physician or registered healthcare provider for personalized medical evaluation.",
    faqs: [
      {
        question: "Can I use this BMI calculator for children or teenagers?",
        answer:
          "No. While the mathematical BMI ratio uses the same formula, children and teens aged 2 to 19 must be evaluated against pediatric age- and sex-specific percentile growth charts, not adult cutoffs.",
      },
      {
        question: "Why do some regional clinical guidelines cite a lower BMI cutoff?",
        answer:
          "Some regional health guidelines note higher abdominal fat and cardiometabolic risk at lower BMI levels in certain populations (often flagging overweight at 23.0–24.9 kg/m²), though this tool displays the standard global WHO adult categories for universal reference.",
      },
      {
        question: "Does BMI distinguish between muscle and fat?",
        answer:
          "No. BMI measures total weight relative to height without separating lean muscle from adipose tissue. Consider pairing it with waist circumference or our Body Fat Calculator.",
      },
    ],
    references: [
      {
        label: "NIH NHLBI – Adult BMI Calculator & Weight Categories",
        source: "National Institutes of Health (NIH)",
        url: "https://www.nhlbi.nih.gov/calculate-your-bmi",
      },
      {
        label: "WHO – Obesity and Overweight Global Adult Classifications",
        source: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
  },

  "bmr-calculator": {
    intro:
      "Basal Metabolic Rate (BMR) measures only your resting calorie burn—the energy needed to power breathing, heart circulation, brain function, and core temperature while completely at rest. Use this BMR tool to find your physiological baseline via the Mifflin-St Jeor equation, then step up to our TDEE Calculator to layer in daily movement or our Calorie Calculator to set a weight-change target.",
    resultExplanation:
      "Your BMR is reported in kilocalories (kcal) per day. Because everyday walking, fidgeting, digestion, and exercise raise total daily burn well above BMR, treat this resting figure as a lower reference point rather than a daily food budget.",
    formulaTitle: "Mifflin-St Jeor BMR Equation (1990)",
    formulas: [
      "Men: BMR = (10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5",
      "Women: BMR = (10 × weight in kg) + (6.25 × height in cm) − (5 × age) − 161",
    ],
    stepByStep: [
      "Convert height from feet/inches to centimetres and weight from pounds to kilograms when using imperial inputs.",
      "Multiply weight (kg) by 10, height (cm) by 6.25, and age (years) by 5.",
      "Combine (weight term + height term − age term), then add +5 for male or subtract 161 for female.",
    ],
    workedExample: {
      title: "Mifflin-St Jeor Resting Baseline",
      scenario: "A 30-year-old woman who is 165 cm (5 ft 5 in) tall and weighs 62 kg (137 lb).",
      calculationSteps: [
        "Weight contribution: 10 × 62 = 620.",
        "Height contribution: 6.25 × 165 = 1,031.25.",
        "Age deduction: 5 × 30 = 150.",
        "Resting BMR: 620 + 1,031.25 − 150 − 161 = 1,340.25 kcal/day.",
      ],
      outcome: "Estimated resting BMR is approximately 1,340 kcal/day (before adding daily movement).",
    },
    howToUse: [
      "Toggle between Metric (cm/kg) and Imperial (ft/in/lb).",
      "Select the sex constant and enter age (15–110), height, and current weight.",
      "Multiply BMR by an activity tier in the TDEE Calculator to estimate maintenance calories.",
    ],
    assumptionsAndLimitations: [
      "Predictive equations like Mifflin-St Jeor reflect population averages and typically fall within ±10% of indirect calorimetry for healthy adults, with wider variance at extreme muscularity or obesity.",
      "Does not directly factor lean muscle percentage, thyroid disorders, medications, pregnancy, or breastfeeding.",
      "Eating chronically at or below BMR without medical supervision can cause fatigue, muscle loss, and micronutrient deficiencies.",
    ],
    medicalDisclaimer:
      "BMR figures are mathematical estimates for educational planning, not a medical assessment. Never restrict daily food intake below your BMR without clinical supervision.",
    faqs: [
      {
        question: "Why does this calculator use the Mifflin-St Jeor formula instead of Harris-Benedict?",
        answer:
          "Systematic evaluations by the Academy of Nutrition and Dietetics found Mifflin-St Jeor (1990) to be more accurate across modern populations than the older 1919 Harris-Benedict equation.",
      },
      {
        question: "Should I eat my BMR calories to lose weight?",
        answer:
          "Usually no. BMR covers complete bed-rest physiology; daily walking, work, and workouts burn substantial extra energy. Calculate your TDEE first, then apply a moderate deficit.",
      },
      {
        question: "What is the difference between BMR, TDEE, and the Calorie Calculator?",
        answer:
          "BMR estimates resting calories only. TDEE multiplies BMR by your activity level to estimate weight-maintenance burn. The Calorie Calculator adds deficit or surplus targets (−250/−500 or +250/+500 kcal) with non-clinical safety floors.",
      },
    ],
    references: [
      {
        label: "Mifflin MD, St Jeor ST et al. (1990) – A new predictive equation for resting energy expenditure",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
  },

  "tdee-calculator": {
    intro:
      "Total Daily Energy Expenditure (TDEE) estimates your real-world maintenance calories—the total energy your body burns every 24 hours across resting metabolism, walking, digesting food, and structured workouts. Built on Mifflin-St Jeor BMR scaled by five standard activity tiers.",
    resultExplanation:
      "Your headline figure shows estimated maintenance TDEE alongside the resting BMR component and active multiplier so you can compare how much of your burn comes from movement versus baseline physiology.",
    formulaTitle: "TDEE & Activity Multiplier Formula",
    formulas: [
      "TDEE = BMR (Mifflin-St Jeor) × Activity Multiplier",
      "Activity Tiers: Sedentary 1.2 · Light 1.375 · Moderate 1.55 · Very Active 1.725 · Extra Active 1.9",
    ],
    stepByStep: [
      "Compute resting BMR from sex constant, age, height, and body weight.",
      "Choose the activity multiplier matching your full week (accounting for both desk hours and workouts).",
      "Multiply BMR by the chosen factor to estimate 24-hour maintenance calories.",
    ],
    workedExample: {
      title: "Moderately Active Adult Maintenance TDEE",
      scenario:
        "A 32-year-old man (178 cm, 78 kg) works a mixed job and exercises moderately 4 days a week (1.55 multiplier).",
      calculationSteps: [
        "Resting BMR = (10 × 78) + (6.25 × 178) − (5 × 32) + 5 = 780 + 1,112.5 − 160 + 5 = 1,738 kcal/day.",
        "Daily Maintenance Burn (TDEE) = 1,738 × 1.55 = 2,693 kcal/day.",
      ],
      outcome: "Estimated maintenance TDEE is approximately 2,693 kcal/day.",
    },
    howToUse: [
      "Select Metric or Imperial units and enter age, sex factor, height, and weight.",
      "Select your realistic weekly average activity tier—avoid picking 'Very Active' unless you combine high daily step counts with intense training.",
      "Use the Calorie Calculator next if you want automated −250/−500 kcal weight-loss or gain targets.",
    ],
    assumptionsAndLimitations: [
      "Overestimating activity is the #1 error in TDEE estimation: an office worker exercising 45 minutes three times weekly generally aligns with Lightly Active (1.375) rather than Moderately Active (1.55).",
      "TDEE assumes weight stability; track 2–4 weeks of morning scale averages and intake to fine-tune your personal maintenance number.",
      "Pregnancy, lactation, endocrine conditions, and NEAT (non-exercise movement) create individual variation beyond fixed multipliers.",
    ],
    medicalDisclaimer:
      "TDEE estimates are informational approximations and do not account for metabolic disorders, medications, pregnancy, or breastfeeding.",
    faqs: [
      {
        question: "Which activity tier fits an office worker who goes to the gym 3 times per week?",
        answer:
          "If most waking hours are spent sitting at a desk, Lightly Active (1.375) is usually the safest starting point; step up to Moderately Active (1.55) only if you also walk 8,000+ steps daily.",
      },
      {
        question: "How is TDEE different from BMR and the Calorie Calculator?",
        answer:
          "BMR reflects complete rest only, TDEE adds daily movement to estimate maintenance calories, and our Calorie Calculator builds weight-loss or weight-gain calorie targets on top of TDEE.",
      },
      {
        question: "Should I subtract calories I see burned on a fitness watch from my food log on top of TDEE?",
        answer:
          "No. Because the TDEE activity multiplier already averages your weekly exercise into daily burn, also eating back smartwatch workout calories often double-counts exercise energy.",
      },
    ],
    references: [
      {
        label: "NIH National Heart, Lung, and Blood Institute – Aim for a Healthy Weight",
        source: "NIH NHLBI",
        url: "https://www.nhlbi.nih.gov/health/heart-healthy-living/healthy-weight",
      },
    ],
  },

  "calorie-calculator": {
    intro:
      "Plan your daily calorie intake target for steady weight loss, weight maintenance, or gradual weight gain. Combines Mifflin-St Jeor BMR and weekly activity levels with conservative ±250 and ±500 kcal adjustments and built-in minimum calorie floors.",
    resultExplanation:
      "Both your estimated maintenance intake (TDEE) and goal-adjusted calorie target are displayed side by side. To discourage aggressive under-eating, weight-loss targets automatically clamp at standard non-clinical minimums (1,200 kcal/day for female inputs and 1,500 kcal/day for male inputs) with a visible safety note whenever the floor triggers.",
    formulaTitle: "Goal-Adjusted Calorie & Safety Floor Formulas",
    formulas: [
      "Maintenance (TDEE) = Mifflin-St Jeor BMR × Activity Multiplier",
      "Mild / Moderate Loss = max(Floor [1,200 or 1,500 kcal], TDEE − 250 or −500 kcal)",
      "Mild / Moderate Gain = TDEE + 250 or +500 kcal",
    ],
    stepByStep: [
      "Calculate resting BMR using age, sex constant, height, and weight.",
      "Multiply by your weekly activity factor to establish maintenance burn (TDEE).",
      "Apply your selected daily deficit (−250 or −500 kcal) or surplus (+250 or +500 kcal), enforcing the non-clinical calorie floor on weight-loss goals.",
    ],
    workedExample: {
      title: "Moderate 500 kcal Deficit for Gradual Fat Loss",
      scenario:
        "An adult with an estimated TDEE of 2,200 kcal/day selects Moderate Weight Loss (−500 kcal/day).",
      calculationSteps: [
        "Maintenance burn (TDEE) = 2,200 kcal/day.",
        "Goal subtraction = 2,200 − 500 = 1,700 kcal/day (above both 1,200 and 1,500 floors).",
      ],
      outcome: "Estimated daily intake target is 1,700 kcal/day.",
    },
    howToUse: [
      "Select Metric or Imperial units and enter age, sex constant, height, and body weight.",
      "Choose your average weekly activity level honestly, then pick one of five weight goals.",
      "Pair your calorie goal with adequate protein via the Protein Calculator to help preserve lean mass during a deficit.",
    ],
    assumptionsAndLimitations: [
      "While 500 kcal/day roughly corresponds to ~0.45 kg (1 lb) per week in textbook arithmetic, real weight trends fluctuate with glycogen, water retention, sodium, and adaptive thermogenesis.",
      "Diets below 1,200 kcal (women) or 1,500 kcal (men) raise risks of nutrient gaps, fatigue, and gallstones and require medical supervision.",
      "Pregnant or breastfeeding individuals, minors, and athletes with clinical eating concerns should consult healthcare professionals rather than using general deficit calculators.",
    ],
    medicalDisclaimer:
      "This calculator provides general educational estimates only and is not a clinical nutrition prescription. Speak with a doctor or registered dietitian before making major dietary changes, especially if pregnant, nursing, or managing a health condition.",
    faqs: [
      {
        question: "How do I calculate a safe calorie deficit to lose weight?",
        answer:
          "Estimate daily maintenance calories (TDEE) first, then subtract a sustainable 250 to 500 kcal/day deficit while keeping intake above 1,200 kcal (women) or 1,500 kcal (men).",
      },
      {
        question: "Why does the calculator stop reducing calories below 1,200 or 1,500 kcal?",
        answer:
          "Public health guidance warns that dropping below those general floors makes meeting daily vitamin, mineral, and essential protein requirements difficult without medical oversight.",
      },
      {
        question: "How does this tool differ from the TDEE Calculator?",
        answer:
          "The TDEE Calculator focuses specifically on weight-maintenance calories burned across activity tiers, whereas the Calorie Calculator goes one step further to compute deficit and surplus food intake targets.",
      },
    ],
    references: [
      {
        label: "USDA & HHS Dietary Guidelines for Americans (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
  },

  "ideal-weight-calculator": {
    intro:
      "Historically, clinicians developed several height-based formulas to estimate reference body weights for medication dosing and general screening. This calculator compares four recognized formulas—Devine, Robinson, Miller, and Hamwi—alongside the broad healthy BMI weight range.",
    resultExplanation:
      "Because different formulas yield noticeably different numbers and cannot measure muscle mass or frame size, results are presented side by side as reference benchmarks rather than a single rigid target.",
    formulaTitle: "Recognized Reference Weight Formulas",
    formulas: [
      "Devine (1974): Male 50 + 2.3 kg/in over 5 ft  |  Female 45.5 + 2.3 kg/in over 5 ft",
      "Robinson (1983): Male 52 + 1.9 kg/in over 5 ft  |  Female 49 + 1.7 kg/in over 5 ft",
      "Miller (1983): Male 56.2 + 1.41 kg/in over 5 ft  |  Female 53.1 + 1.36 kg/in over 5 ft",
      "Hamwi (1964): Male 48 + 2.7 kg/in over 5 ft  |  Female 45.5 + 2.2 kg/in over 5 ft",
    ],
    stepByStep: [
      "Convert your height into total inches and calculate inches above 60 inches (5 feet).",
      "Apply each formula's base weight plus per-inch increment.",
      "Compare those point estimates with the broader weight span corresponding to BMI 18.5–24.9.",
    ],
    workedExample: {
      title: "Comparing Formulas at 5 ft 10 in (177.8 cm)",
      scenario: "Adult male at 70 inches tall (10 inches over 5 feet).",
      calculationSteps: [
        "Devine: 50 + (2.3 × 10) = 73.0 kg (160.9 lb).",
        "Robinson: 52 + (1.9 × 10) = 71.0 kg (156.5 lb).",
        "Miller: 56.2 + (1.41 × 10) = 70.3 kg (155.0 lb).",
        "Healthy BMI Range (18.5–24.9): 58.5–78.7 kg (129–173.5 lb).",
      ],
      outcome: "Formula estimates cluster around 70–75 kg inside a much wider 58.5–78.7 kg healthy BMI band.",
    },
    howToUse: [
      "Select Metric (cm) or Imperial (ft/in) and select the formula sex constant.",
      "Enter your height (120–240 cm).",
      "Review all four formula estimates alongside the broader healthy BMI range in both kg and lb.",
    ],
    assumptionsAndLimitations: [
      "There is no single 'ideal weight' for every person of a given height. Bone density, athletic muscle mass, age, and ethnicity all affect healthy body weight.",
      "These historical formulas were originally created for clinical drug dosing and extrapolate poorly below 5 feet (152.4 cm).",
    ],
    medicalDisclaimer:
      "Displayed weights are historical formula references, not medical recommendations or targets. Consult a healthcare professional to discuss a healthy weight range for your individual build.",
    faqs: [
      {
        question: "Why do the four ideal weight formulas give different answers?",
        answer:
          "Each formula was derived from different reference cohorts between 1964 and 1983. The wide healthy BMI span usually gives more realistic context than any single equation.",
      },
      {
        question: "Is the Devine formula a medical diagnosis?",
        answer:
          "No. It was originally published to assist pharmacists in calculating creatinine clearance and medication dosages.",
      },
    ],
    references: [
      {
        label: "Pai MP, Paloucek FP (2000) – The Origin of the 'Ideal' Body Weight Equations",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
  },

  "body-fat-calculator": {
    intro:
      "Estimate adult body fat percentage, fat mass, and lean body mass using the logarithmic U.S. Navy circumference formula. Unlike BMI—which cannot separate dense muscle from fat—tape measurements around the waist, neck, and (for women) hips offer a practical visual check on central body composition over time.",
    resultExplanation:
      "The calculator displays estimated body fat percentage alongside general reference categories (Essential Fat, Athletes, Fitness, Average, and Above Average). Adding your current weight splits total weight into estimated Fat Mass and Lean Body Mass in both kilograms and pounds.",
    formulaTitle: "U.S. Navy Logarithmic Body Fat Equations",
    formulas: [
      "Men: %BF = 495 / (1.0324 − 0.19077 × log₁₀(waist − neck) + 0.15456 × log₁₀(height)) − 450",
      "Women: %BF = 495 / (1.29579 − 0.35004 × log₁₀(waist + hip − neck) + 0.22100 × log₁₀(height)) − 450",
      "Fat Mass = Weight × (%BF / 100)  |  Lean Body Mass = Weight − Fat Mass",
    ],
    stepByStep: [
      "Stand upright with relaxed posture; measure height barefoot, neck just below the Adam's apple, waist horizontally at navel level (men) or narrowest natural torso (women), and widest hip circumference (women).",
      "Convert inch measurements into centimetres (in × 2.54) before evaluating the base-10 logarithm terms.",
      "Compute body fat percentage and, if body weight is entered, split weight into fat mass and lean mass.",
    ],
    workedExample: {
      title: "Male Circumference Body Composition Check",
      scenario: "Adult male measuring 178 cm tall, 38 cm neck, 86 cm waist, and 76 kg body weight.",
      calculationSteps: [
        "Waist minus neck: 86 − 38 = 48 cm.",
        "Denominator: 1.0324 − 0.19077 × log₁₀(48) + 0.15456 × log₁₀(178) ≈ 1.0598.",
        "Estimated body fat: (495 / 1.0598) − 450 ≈ 17.1%.",
        "Fat vs. lean split: 76 kg × 17.1% ≈ 13.0 kg fat mass and 63.0 kg lean mass.",
      ],
      outcome: "Estimated body fat is 17.1% (approx. 13.0 kg fat mass and 63.0 kg lean body mass).",
    },
    howToUse: [
      "Select Metric (cm/kg) or Imperial (in/lb) units and pick male or female equation inputs.",
      "Measure consistently in the morning before meals without pulling the tape tight into the skin.",
      "Track measurements every 2–4 weeks alongside scale weight to monitor waist-to-height progress.",
    ],
    assumptionsAndLimitations: [
      "Tape-based equations carry a typical error margin of ±3% to ±5% compared with DEXA scans or underwater weighing.",
      "Small tape errors (even 1–2 cm) from bloating, tape angle, or inhalation noticeably move the output.",
      "Pair this tool with the BMI Calculator for clinical weight screening or the Protein Calculator when preserving lean mass.",
    ],
    medicalDisclaimer:
      "Circumference-based body fat calculations are rough fitness estimates, not medical body composition diagnostics like DEXA or hydrostatic weighing.",
    faqs: [
      {
        question: "Where exactly should I measure my waist for the Navy formula?",
        answer:
          "Men should measure horizontally right across the belly button after a relaxed exhale. Women should measure at the narrowest part of the natural waist while keeping the tape level with the floor.",
      },
      {
        question: "Why is body fat percentage sometimes more informative than BMI?",
        answer:
          "BMI uses only height and weight, so strength athletes can register as 'Overweight' despite low body fat, while sedentary individuals can carry high abdominal fat inside a 'Normal' BMI.",
      },
      {
        question: "What if I leave weight blank?",
        answer:
          "Weight is optional: leaving it blank still computes body fat percentage cleanly, while entering weight unlocks fat mass and lean body mass estimates.",
      },
    ],
    references: [
      {
        label: "Hodgdon JA & Beckett MB – Prediction of percent body fat for U.S. Navy men and women",
        source: "Naval Health Research Center",
      },
    ],
  },

  "protein-calculator": {
    intro:
      "Estimate how many grams of dietary protein per day align with your body weight and training routine. Protein supports muscle protein synthesis, recovery, immune enzymes, and satiety during weight management across both plant-based and omnivorous diets.",
    resultExplanation:
      "Rather than prescribing a single rigid gram count, this tool calculates a realistic daily range (minimum to maximum grams/day) and midpoint based on per-kilogram multipliers anchored to general health and sports nutrition consensus.",
    formulaTitle: "Per-Kilogram Daily Protein Multipliers",
    formulas: [
      "General Adult Baseline (Sedentary): 0.8–1.0 g/kg body weight",
      "Light / Active Fitness: 1.2–1.5 g/kg  |  Endurance Sports: 1.2–1.6 g/kg",
      "Strength / Muscle Gain: 1.6–2.0 g/kg",
    ],
    stepByStep: [
      "Convert body weight from pounds to kilograms if needed (lb × 0.45359237).",
      "Multiply weight in kilograms by the lower and upper activity-goal bounds to establish your daily gram range.",
      "Divide your daily target across 3–4 balanced meals for comfortable digestion and absorption.",
    ],
    workedExample: {
      title: "Active Fitness Daily Protein Target",
      scenario: "A 70 kg (154 lb) adult exercising 4 days per week selects Active Fitness (1.2–1.5 g/kg).",
      calculationSteps: [
        "Lower bound: 70 kg × 1.2 g/kg = 84 g/day.",
        "Upper bound: 70 kg × 1.5 g/kg = 105 g/day.",
        "Midpoint: (84 + 105) / 2 = 94.5 ≈ 95 g/day.",
      ],
      outcome: "Estimated daily protein intake range is 84–105 g/day (midpoint 95 g/day).",
    },
    howToUse: [
      "Toggle Metric (kg) or Imperial (lb) and enter your current body weight.",
      "Pick the goal tier closest to your weekly training volume.",
      "Match your protein plan with daily hydration using our Water Intake Calculator or total calorie goals via our Calorie Calculator.",
    ],
    assumptionsAndLimitations: [
      "Individuals with chronic kidney disease (CKD), liver conditions, or medically prescribed low-protein diets must follow clinical limits from a physician or renal dietitian rather than sports multipliers.",
      "Because multipliers apply to total body weight, individuals with higher body fat percentages often achieve better accuracy by calculating against estimated lean weight or target healthy weight.",
      "Pregnancy, breastfeeding, and older adults (65+) can alter protein requirements; consult a qualified healthcare provider.",
    ],
    medicalDisclaimer:
      "Protein ranges shown are general educational guidelines, not individualized medical nutrition therapy. Consult a healthcare professional or registered dietitian if you have kidney or metabolic conditions.",
    faqs: [
      {
        question: "What is the standard Recommended Dietary Allowance (RDA) for protein?",
        answer:
          "For healthy sedentary adults, the standard baseline RDA is 0.8 grams per kilogram of body weight per day—designed to cover basic physiological needs rather than maximize resistance-training recovery.",
      },
      {
        question: "How should someone with higher body fat estimate protein needs?",
        answer:
          "Using your Ideal Weight or Lean Body Mass (via our Body Fat Calculator) instead of high total scale weight often prevents inflated protein estimates.",
      },
      {
        question: "Does plant-based vs. animal protein change the daily gram target?",
        answer:
          "Total gram ranges are similar, though vegans and vegetarians often combine diverse sources (lentils, tofu, tempeh, chickpeas, quinoa, nuts, and seeds) and aim slightly toward the upper half of their range.",
      },
    ],
    references: [
      {
        label: "National Academies – Dietary Reference Intakes for Protein",
        source: "National Academies Press / NCBI Bookshelf",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK56068/",
      },
    ],
  },

  "water-intake-calculator": {
    intro:
      "Estimate how much fluid to drink each day based on body weight, daily exercise duration, and local climate conditions. Displays your target in liters, milliliters, US fluid ounces, and standard 8-ounce cups so you can measure easily with any water bottle worldwide.",
    resultExplanation:
      "Total daily fluid needs combine a body-weight hydration baseline (~33 mL/kg) with extra sweat-replacement fluid for active minutes and warm or humid environments. Remember that roughly 20% of total water typically comes from water-rich foods like fruits, vegetables, and soups.",
    formulaTitle: "Weight, Exercise & Climate Hydration Formula",
    formulas: [
      "Baseline Fluid (mL) = Body Weight (kg) × 33 mL",
      "Exercise Sweat Addition = (Daily Exercise Minutes / 30) × 350 mL",
      "Warm / Humid Climate Addition = +300 mL",
    ],
    stepByStep: [
      "Convert pounds to kilograms (lb × 0.45359237) if using imperial weight.",
      "Multiply kg by 33 mL to compute the resting daily baseline.",
      "Add 350 mL per 30 minutes of exercise plus 300 mL when spending hours in hot or humid weather.",
    ],
    workedExample: {
      title: "Warm-Climate Runner Hydration Estimate",
      scenario: "A 68 kg (150 lb) adult runs or trains 45 minutes a day in a warm climate.",
      calculationSteps: [
        "Body weight baseline: 68 × 33 = 2,244 mL.",
        "Exercise addition: (45 ÷ 30) × 350 = 525 mL.",
        "Warm/humid climate addition: +300 mL.",
        "Combined total: 2,244 + 525 + 300 = 3,069 mL ≈ 3.07 L (104 fl oz).",
      ],
      outcome: "Estimated daily hydration target is 3.07 liters (104 US fl oz, or ~13 cups).",
    },
    howToUse: [
      "Select Metric (kg) or Imperial (lb) and enter your weight.",
      "Add average daily exercise minutes and choose Temperate or Warm/Humid climate.",
      "Pace fluid intake steadily across waking hours rather than drinking huge volumes all at once.",
    ],
    assumptionsAndLimitations: [
      "Patients on medically prescribed fluid restrictions (such as heart failure or dialysis/kidney disease) must strictly follow their doctor's limits.",
      "Does not automatically model high-altitude travel, fever/illness fluid losses, pregnancy, breastfeeding, or ultra-endurance electrolyte needs.",
      "Standard cups displayed are 8 US fl oz (~236.6 mL) cups.",
    ],
    medicalDisclaimer:
      "This calculation provides a general wellness estimate and is not a medical prescription. Individuals on fluid-restricted diets (for heart or kidney conditions) must follow their doctor's specific limits.",
    faqs: [
      {
        question: "Do tea, coffee, milk, and food count toward daily water intake?",
        answer:
          "Yes. Plain water is calorie-free and ideal, but herbal tea, moderate coffee, milk, and water-dense fruits and soups all contribute toward total daily hydration.",
      },
      {
        question: "Is drinking too much water dangerous?",
        answer:
          "Yes. Drinking large amounts of plain water rapidly—especially during endurance events without sodium replacement—can cause hyponatremia (diluted blood sodium). Use thirst cues and pale-yellow urine color as practical checks.",
      },
      {
        question: "How does this compare to the '8 glasses a day' rule?",
        answer:
          "Eight 8-oz glasses (~1.9 liters) is a casual ballpark that underestimates needs for larger individuals or athletes in hot climates and overestimates needs for smaller sedentary adults.",
      },
    ],
    references: [
      {
        label: "NHS – Water, Drinks and Hydration Guidelines",
        source: "UK National Health Service (NHS)",
        url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/",
      },
    ],
  },

  "pregnancy-weeks-to-months": {
    intro:
      "Convert exact gestational age (weeks and extra days) into approximate pregnancy months, current trimester, and 40-week progress percentage. Built specifically for parents comparing clinic week counts against everyday month questions—use our Pregnancy Calculator to count current weeks from a date, or Pregnancy Due Date Calculator to project your EDD from your last period.",
    resultExplanation:
      "Because an average calendar month spans 30.44 days (~4.33 weeks) rather than 4.0 weeks, dividing pregnancy weeks by 4 wrongly implies 10 months. Using 4.33 weeks per month maps 40 weeks cleanly across 9 calendar months plus roughly a week.",
    formulaTitle: "40-Week to 9-Month Mapping",
    formulas: [
      "Total Gestational Days = (Weeks × 7) + Extra Days",
      "Approximate Month = min(9, ceil((Weeks + Days/7) / 4.33))",
      "Trimester Cutoffs: 1st (0–13w 6d) · 2nd (14w 0d–27w 6d) · 3rd (28w+)",
    ],
    stepByStep: [
      "Combine completed weeks and remaining days (0–6) into fractional weeks.",
      "Divide by 4.33 weeks per average calendar month (capped at Month 9).",
      "Classify the week into First (weeks 0–13), Second (weeks 14–27), or Third (week 28+) Trimester under ACOG boundaries.",
    ],
    workedExample: {
      title: "Converting 24 Weeks and 3 Days into Months",
      scenario: "An ultrasound clinic visit notes gestational age as 24 weeks 3 days.",
      calculationSteps: [
        "Total days = (24 × 7) + 3 = 171 gestational days.",
        "Decimal weeks = 24 + (3 / 7) ≈ 24.43 weeks.",
        "24.43 ÷ 4.33 ≈ 5.64 → Month 6 (Second Trimester, 61.1% of 40 weeks).",
      ],
      outcome: "24 weeks 3 days corresponds to Month 6 and the Second Trimester.",
    },
    howToUse: [
      "Enter completed gestational weeks (0 to 42) and extra days (0 to 6).",
      "Don't know your current week count yet? Check it first using the Pregnancy Calculator.",
      "Compare the resulting month, trimester, and progress percentage.",
    ],
    assumptionsAndLimitations: [
      "Months are inherently approximate because calendar months range from 28 to 31 days; clinicians always track prenatal tests and growth scans in exact weeks and days.",
      "Assumes a standard 40-week (280-day) full-term reference window.",
    ],
    medicalDisclaimer:
      "This conversion is an educational reference. Always rely on your obstetrician, midwife, or prenatal clinic for official gestational age dating.",
    faqs: [
      {
        question: "How many months pregnant is 20 weeks?",
        answer:
          "Using 4.33 weeks per calendar month, 20 weeks equals about 4.6 months (inside Month 5) and marks the midpoint of pregnancy in the Second Trimester.",
      },
      {
        question: "Why is pregnancy 40 weeks if 40 divided by 4 is 10?",
        answer:
          "Only non-leap February has 28 days (4 weeks). Every other calendar month has 30 or 31 days (~4.33 weeks), so 40 weeks equals roughly 9 calendar months plus 1 week.",
      },
      {
        question: "Which pregnancy tool should I use: Weeks to Months, Due Date, or Pregnancy Calculator?",
        answer:
          "Use Weeks to Months when you already know your week count (like 24w 3d) and want the month/trimester. Use Pregnancy Due Date Calculator to estimate an EDD from your LMP and cycle length, and Pregnancy Calculator to track current weeks and progress % from LMP or an ultrasound EDD.",
      },
    ],
    references: [
      {
        label: "ACOG – How Your Fetus Grows During Pregnancy & Gestational Trimesters",
        source: "American College of Obstetricians and Gynecologists",
        url: "https://www.acog.org/",
      },
    ],
  },

  "pregnancy-due-date-calculator": {
    intro:
      "Estimate your Expected Due Date (EDD) from the first day of your Last Menstrual Period (LMP) and your typical menstrual cycle length (21–35 days). Best used early in pregnancy before an ultrasound assigns a confirmed due date—if you already have a confirmed due date or want to track current gestational progress %, use our Pregnancy Calculator.",
    resultExplanation:
      "Standard clinical Naegele-style dating adds 280 days (40 weeks) to LMP for a textbook 28-day cycle and shifts the estimate earlier or later by (Cycle Length − 28) days when regular cycles differ from 28 days.",
    formulaTitle: "Cycle-Adjusted 280-Day EDD Formula",
    formulas: [
      "Estimated Due Date (EDD) = LMP + 280 days + (Cycle Length − 28 days)",
      "Adjusted Gestational Age = (Today − LMP) − (Cycle Length − 28 days)",
    ],
    stepByStep: [
      "Anchor the first day of bleeding of your Last Menstrual Period (LMP).",
      "Add 280 calendar days (40 weeks) to obtain a 28-day cycle baseline due date.",
      "Add (Cycle Length − 28) days—for instance +4 days for a 32-day cycle or −3 days for a 25-day cycle—to account for shifted ovulation timing.",
    ],
    workedExample: {
      title: "31-Day Cycle Estimated Due Date",
      scenario: "Last menstrual period began June 1, 2026 with a regular 31-day cycle.",
      calculationSteps: [
        "Baseline 28-day EDD = June 1, 2026 + 280 days = March 8, 2027.",
        "Cycle adjustment = +(31 − 28) = +3 days.",
        "Adjusted EDD = March 11, 2027.",
      ],
      outcome: "Estimated due date is March 11, 2027.",
    },
    howToUse: [
      "Select the first day of your Last Menstrual Period.",
      "Set your usual cycle length between 21 and 35 days (default 28).",
      "Share your estimate with an obstetric provider; once an early ultrasound confirms a due date, track weekly progress in the Pregnancy Calculator.",
    ],
    assumptionsAndLimitations: [
      "Assumes ovulation happens 14 days before the next expected period; irregular cycles, recent hormonal birth control, or late ovulation can shift true conception by days or weeks.",
      "Only roughly 4%–5% of babies arrive on the exact EDD; normal full-term births commonly range from 37 weeks 0 days to 41 weeks 6 days.",
      "A first-trimester ultrasound crown-rump length (CRL) measurement is the clinical gold standard for pregnancy dating and supersedes LMP calculations when discrepancies occur.",
    ],
    medicalDisclaimer:
      "Due dates generated online are estimates only and cannot replace prenatal care or clinical ultrasound dating. Contact a qualified obstetric provider for confirmed pregnancy dating.",
    faqs: [
      {
        question: "How accurate is an LMP-based due date?",
        answer:
          "When periods are regular and the start date is remembered accurately, LMP gives a reliable starting window. Early first-trimester ultrasound remains the clinical standard for confirming or adjusting your official EDD.",
      },
      {
        question: "Why does gestational age start from my last period rather than conception?",
        answer:
          "Because ovulation and fertilization dates are rarely known with precision without fertility monitoring, obstetrics measures from the first day of the last period—meaning weeks 1 and 2 actually precede ovulation.",
      },
      {
        question: "How is this different from the Pregnancy Calculator?",
        answer:
          "The Pregnancy Due Date Calculator focuses on projecting your EDD from LMP and cycle length (21–35 days), whereas the Pregnancy Calculator lets you input either LMP or a clinic-confirmed EDD to track current gestational weeks, days remaining, and progress percentage.",
      },
    ],
    references: [
      {
        label: "ACOG Committee Opinion No. 700 – Methods for Estimating the Due Date",
        source: "ACOG / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/28426621/",
      },
    ],
  },

  "pregnancy-calculator": {
    intro:
      "Track how many weeks and days pregnant you are today, see remaining days until 40 weeks, check your current trimester, and view overall progress percentage. Supports both Last Menstrual Period (LMP) and ultrasound-confirmed Estimated Due Date (EDD)—whereas our Pregnancy Due Date Calculator is tailored for estimating an initial EDD from variable cycle lengths.",
    resultExplanation:
      "Switching to 'From Estimated Due Date' reverse-anchors your 280-day gestational timeline directly to the due date provided by your clinic, keeping your weekly count aligned with ultrasound dating rather than assuming a 28-day cycle.",
    formulaTitle: "Dual-Mode Gestational Progress Formulas",
    formulas: [
      "From LMP: Elapsed Days = Check Date − LMP  |  Estimated Due Date = LMP + 280 days",
      "From Confirmed EDD: Baseline = EDD − 280 days  |  Elapsed Days = Check Date − Baseline",
      "Progress % = clamp((Elapsed Days / 280) × 100, 0%, 100%)",
    ],
    stepByStep: [
      "Pick whether to anchor your timeline from Last Menstrual Period or an ultrasound-confirmed Estimated Due Date.",
      "Compute elapsed gestational days relative to today (or any custom check date).",
      "Convert elapsed days into completed weeks + remainder days and classify into Trimester 1 (0–13w), 2 (14–27w), or 3 (28w+).",
    ],
    workedExample: {
      title: "Tracking Current Week from an Ultrasound Due Date",
      scenario: "A clinic confirms an Estimated Due Date of March 15, 2027, checked on November 24, 2026.",
      calculationSteps: [
        "Reverse-anchored 280-day baseline: March 15, 2027 − 280 days = June 8, 2026.",
        "Elapsed days on November 24, 2026: June 8 to November 24 = 169 days.",
        "Convert to weeks and progress: 169 ÷ 7 = 24 weeks 1 day (169 / 280 = 60.4%, Second Trimester).",
      ],
      outcome: "Estimated gestational age is 24 weeks and 1 day (60.4% progress, Second Trimester).",
    },
    howToUse: [
      "Choose 'From Last Menstrual Period' or 'From Estimated Due Date'.",
      "Enter your LMP or confirmed EDD and adjust the 'As of date' if checking a future milestone.",
      "To translate a week count like 24w 1d into a calendar month number, open Pregnancy Weeks to Months.",
    ],
    assumptionsAndLimitations: [
      "All calculations assume a standard 280-day (40-week) gestational reference; IVF/FET transfers, twin gestations, and medically indicated early deliveries follow clinician-specific schedules.",
      "LMP mode uses the standard 28-day assumption; if you have a longer or shorter cycle and no confirmed EDD yet, use the Pregnancy Due Date Calculator instead.",
    ],
    medicalDisclaimer:
      "Results are strictly informational estimates and do not constitute medical diagnosis or prenatal advice. Always follow guidance from your obstetrician, gynecologist, or midwife.",
    faqs: [
      {
        question: "Should I enter my LMP or my ultrasound Estimated Due Date?",
        answer:
          "If your doctor or midwife has already confirmed or adjusted your due date via ultrasound, choose 'From Estimated Due Date' so your weekly count matches your medical chart.",
      },
      {
        question: "What does 100% progress mean?",
        answer:
          "100% corresponds to 40 weeks and 0 days (280 days). Healthy full-term births commonly take place anywhere from 37 weeks through 41+ weeks.",
      },
      {
        question: "Can I check how many weeks pregnant I will be on a future travel date?",
        answer:
          "Yes. Simply adjust the 'Check date' field to any upcoming calendar date to preview your gestational week and trimester on that day.",
      },
    ],
    references: [
      {
        label: "NHS – Due Date & Gestational Weeks Guide",
        source: "UK National Health Service",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
  },

  "ovulation-calculator": {
    intro:
      "Estimate your upcoming menstrual period, projected ovulation day, and approximate 6-day fertile window from the first day of your last period and average cycle length. Designed for cycle awareness and conception timing; if you already have a positive test, switch to our Pregnancy Due Date Calculator.",
    resultExplanation:
      "Because the post-ovulation luteal phase is typically more consistent (~14 days) than the pre-ovulation follicular phase, subtracting 14 days from the expected start of your next period estimates likely ovulation, while the 5 days leading up to and including ovulation day form your estimated fertile window.",
    formulaTitle: "Calendar Luteal-Phase Estimation",
    formulas: [
      "Next Period Start = LMP + Average Cycle Length (21–45 days)",
      "Estimated Ovulation Date = Next Period Start − 14 days (default luteal length)",
      "Estimated Fertile Window = [Ovulation − 5 days] through [Ovulation Date]",
    ],
    stepByStep: [
      "Start with the first day of full menstrual bleeding (LMP).",
      "Add your average cycle length (for example 28, 30, or 32 days) to project when your next period would begin.",
      "Subtract 14 days (standard luteal phase assumption) to estimate ovulation, then highlight the 5 days prior through ovulation day because sperm can survive up to ~5 days inside fertile cervical mucus.",
    ],
    workedExample: {
      title: "30-Day Menstrual Cycle Projection",
      scenario: "Last menstrual period started November 1, 2026 with a consistent 30-day cycle.",
      calculationSteps: [
        "Projected next period = Nov 1 + 30 days = December 1, 2026.",
        "Estimated ovulation day = Dec 1 − 14 days = November 17, 2026 (cycle day 17).",
        "Estimated fertile window = Nov 12 through Nov 17, 2026.",
      ],
      outcome: "Estimated ovulation falls around November 17, with peak fertile days from November 12–17.",
    },
    howToUse: [
      "Select the first day of your Last Menstrual Period.",
      "Set your average cycle length (21 to 45 days) based on recent cycle tracking.",
      "Combine calendar projections with physical signs (LH urine strips or basal body temperature) when timing conception.",
    ],
    assumptionsAndLimitations: [
      "NOT BIRTH CONTROL: Calendar ovulation calculators MUST NEVER be used as contraception or to avoid pregnancy—ovulation can occur days earlier or later without warning.",
      "Assumes a 14-day luteal phase, whereas normal luteal phases vary between 11 and 17 days across individuals.",
      "Stress, illness, travel, PCOS, breastfeeding, perimenopause, and stopping hormonal birth control all shift cycle regularity and reduce calendar accuracy.",
    ],
    medicalDisclaimer:
      "This tool provides general calendar estimates only. It cannot guarantee ovulation, fertility, or safe days and MUST NOT be used as contraception. Consult a qualified physician or OB/GYN for fertility or family-planning guidance.",
    faqs: [
      {
        question: "Can I use an ovulation calculator as birth control?",
        answer:
          "No. Calendar-based estimates cannot anticipate unexpected early or delayed ovulation and must never be relied upon to prevent pregnancy.",
      },
      {
        question: "Why is the fertile window 6 days long if an egg only lives ~24 hours?",
        answer:
          "While an ovulated egg survives roughly 12–24 hours, sperm can remain viable inside the reproductive tract for up to 5 days—making the 5 days before ovulation plus ovulation day itself the typical fertile window.",
      },
      {
        question: "What if my cycle length changes from month to month?",
        answer:
          "When cycles vary by more than a few days, urinary LH ovulation tests, cervical mucus observation, basal body temperature tracking, or speaking with an OB/GYN provide much better precision than calendar math alone.",
      },
    ],
    references: [
      {
        label: "ACOG – Fertility Awareness and Ovulation Basics",
        source: "American College of Obstetricians and Gynecologists",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },
};
