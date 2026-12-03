import { GuideReference } from "@/lib/content/types";
import { NonDefaultLocale } from "../config";

export const LOCALIZED_REFERENCES: Record<
  NonDefaultLocale,
  Record<string, GuideReference[]>
> = {
  hi: {
    "percentage-calculator": [
      {
        label: "NIST – SI इकाइयाँ और दशमलव अंकगणित संदर्भ",
        source: "राष्ट्रीय मानक और प्रौद्योगिकी संस्थान (NIST)",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
    "average-calculator": [
      {
        label: "NIST/SEMATECH सांख्यिकी पुस्तिका – स्थिति के माप (माध्य व माध्यिका)",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
    "age-calculator": [
      {
        label: "ISO 8601 तिथि एवं समय मानक और ग्रेगोरियन कैलेंडर नियम",
        source: "U.S. Naval Observatory / ISO",
      },
    ],
    "date-calculator": [
      {
        label: "समय और तिथि मानक – ग्रेगोरियन कैलेंडर व लीप वर्ष नियम",
        source: "NIST समय एवं आवृत्ति प्रभाग",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
    "days-between-dates-calculator": [
      {
        label: "ISO 8601 कैलेंडर तिथि निरूपण मानक",
        source: "अंतरराष्ट्रीय मानकीकरण संगठन (ISO)",
      },
    ],
    "discount-calculator": [
      {
        label: "उपभोक्ता मूल्य निर्धारण और प्रतिशत छूट अंकगणित",
        source: "मानक वाणिज्यिक गणित",
      },
    ],
    "profit-loss-calculator": [
      {
        label: "U.S. SBA – मूल्य निर्धारण, सकल मार्जिन और लाभ अवधारणाएँ",
        source: "SBA बिज़नेस गाइड",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
    "ratio-calculator": [
      {
        label: "प्रारंभिक संख्या सिद्धांत – महत्तम समापवर्तक (GCD) के लिए यूक्लिडियन एल्गोरिथ्म",
        source: "मानक गणित",
      },
    ],
    "fraction-calculator": [
      {
        label: "भिन्न अंकगणित और परिमेय संख्या सरलीकरण नियम",
        source: "मानक गणित",
      },
    ],
    "time-calculator": [
      {
        label: "षष्टिक (बेस-60) समय मापन प्रणाली",
        source: "NIST समय मानक",
      },
    ],
    "time-duration-calculator": [
      {
        label: "U.S. श्रम विभाग – दशमलव घंटे समय-लेखन पद्धतियाँ",
        source: "DOL दिशानिर्देश",
      },
    ],
    "unit-converter": [
      {
        label: "NIST हैंडबुक 44 – परिशिष्ट C: माप इकाइयों की सामान्य तालिकाएँ",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
    "bmi-calculator": [
      {
        label: "CDC – वयस्क BMI एवं स्क्रीनिंग सीमाओं की जानकारी",
        source: "रोग नियंत्रण और रोकथाम केंद्र (CDC)",
        url: "https://www.cdc.gov/bmi/adult-calculator/index.html",
      },
      {
        label: "WHO – मोटापा एवं अधिक वजन के वैश्विक वयस्क वर्गीकरण",
        source: "विश्व स्वास्थ्य संगठन (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    "bmr-calculator": [
      {
        label: "Mifflin MD, St Jeor ST आदि (1990) – विश्राम ऊर्जा व्यय के लिए नया समीकरण",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
    "tdee-calculator": [
      {
        label: "NIH राष्ट्रीय हृदय, फेफड़ा एवं रक्त संस्थान – स्वस्थ वजन मार्गदर्शन",
        source: "NIH NHLBI",
        url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/index.htm",
      },
    ],
    "calorie-calculator": [
      {
        label: "USDA और HHS आहार दिशानिर्देश (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
    "ideal-weight-calculator": [
      {
        label: "Pai MP, Paloucek FP (2000) – 'आदर्श' शारीरिक वजन समीकरणों की उत्पत्ति",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
    "body-fat-calculator": [
      {
        label: "Hodgdon JA & Beckett MB – U.S. Navy पुरुषों व महिलाओं के लिए बॉडी फ़ैट प्रतिशत अनुमान",
        source: "नौसेना स्वास्थ्य अनुसंधान केंद्र (Naval Health Research Center)",
      },
    ],
    "protein-calculator": [
      {
        label: "नेशनल एकेडमीज़ – प्रोटीन के लिए आहार संदर्भ सेवन (DRI)",
        source: "National Academies Press",
        url: "https://nap.nationalacademies.org/",
      },
    ],
    "water-intake-calculator": [
      {
        label: "नेशनल एकेडमीज़ – जल और इलेक्ट्रोलाइट्स के लिए आहार संदर्भ सेवन",
        source: "नेशनल एकेडमी ऑफ साइंसेज़",
        url: "https://www.nationalacademies.org/",
      },
    ],
    "pregnancy-weeks-to-months": [
      {
        label: "ACOG – गर्भावस्था के दौरान भ्रूण का विकास और तिमाही चरण",
        source: "अमेरिकन कॉलेज ऑफ़ ऑब्स्टेट्रिशियन्स एंड गाइनेकोलॉजिस्ट्स (ACOG)",
        url: "https://www.acog.org/",
      },
    ],
    "pregnancy-due-date-calculator": [
      {
        label: "ACOG समिति मत – प्रसव की अनुमानित तिथि निर्धारित करने की विधियाँ",
        source: "ACOG",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
      },
    ],
    "pregnancy-calculator": [
      {
        label: "NHS – प्रसव तिथि एवं गर्भावस्था सप्ताह मार्गदर्शिका",
        source: "यूके राष्ट्रीय स्वास्थ्य सेवा (NHS)",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
    "ovulation-calculator": [
      {
        label: "ACOG – प्रजनन जागरूकता और ओव्यूलेशन के मूल सिद्धांत",
        source: "अमेरिकन कॉलेज ऑफ़ ऑब्स्टेट्रिशियन्स एंड गाइनेकोलॉजिस्ट्स (ACOG)",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },

  es: {
    "percentage-calculator": [
      {
        label: "NIST – Unidades SI y aritmética decimal de referencia",
        source: "Instituto Nacional de Estándares y Tecnología (NIST)",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
    "average-calculator": [
      {
        label: "Manual de Estadística NIST/SEMATECH – Medidas de tendencia central",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
    "age-calculator": [
      {
        label: "Norma ISO 8601 de fecha y hora y reglas del calendario gregoriano",
        source: "Observatorio Naval de EE. UU. / ISO",
      },
    ],
    "date-calculator": [
      {
        label: "Estándares de tiempo y fecha – Reglas del calendario gregoriano",
        source: "División de Tiempo y Frecuencia del NIST",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
    "days-between-dates-calculator": [
      {
        label: "Representación de fechas del calendario según ISO 8601",
        source: "Organización Internacional de Normalización (ISO)",
      },
    ],
    "discount-calculator": [
      {
        label: "Precios comerciales y aritmética de descuentos porcentuales",
        source: "Matemática Comercial Estándar",
      },
    ],
    "profit-loss-calculator": [
      {
        label: "SBA de EE. UU. – Conceptos de precios, margen bruto y recargo",
        source: "Guía Empresarial SBA",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
    "ratio-calculator": [
      {
        label: "Teoría elemental de números – Algoritmo de Euclides para el MCD",
        source: "Matemática Estándar",
      },
    ],
    "fraction-calculator": [
      {
        label: "Aritmética de fracciones y reducción de números racionales",
        source: "Matemática Estándar",
      },
    ],
    "time-calculator": [
      {
        label: "Medición sexagesimal (base 60) del tiempo",
        source: "Estándares de Tiempo NIST",
      },
    ],
    "time-duration-calculator": [
      {
        label: "Departamento de Trabajo de EE. UU. – Registro de horas decimales",
        source: "Guía del DOL",
      },
    ],
    "unit-converter": [
      {
        label: "Manual 44 del NIST – Apéndice C: Tablas generales de unidades de medida",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
    "bmi-calculator": [
      {
        label: "CDC – Información sobre el IMC en adultos y limitaciones de cribado",
        source: "Centros para el Control y la Prevención de Enfermedades (CDC)",
        url: "https://www.cdc.gov/bmi/adult-calculator/index.html",
      },
      {
        label: "OMS – Clasificación mundial de obesidad y sobrepeso en adultos",
        source: "Organización Mundial de la Salud (OMS)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    "bmr-calculator": [
      {
        label: "Mifflin MD, St Jeor ST et al. (1990) – Ecuación predictiva del gasto energético en reposo",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
    "tdee-calculator": [
      {
        label: "NIH NHLBI – Guía para alcanzar y mantener un peso saludable",
        source: "Institutos Nacionales de Salud (NIH)",
        url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/index.htm",
      },
    ],
    "calorie-calculator": [
      {
        label: "Guías Alimentarias del USDA y HHS para estadounidenses (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
    "ideal-weight-calculator": [
      {
        label: "Pai MP, Paloucek FP (2000) – Origen de las ecuaciones de peso corporal ideal",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
    "body-fat-calculator": [
      {
        label: "Hodgdon JA & Beckett MB – Estimación del porcentaje de grasa corporal (U.S. Navy)",
        source: "Centro de Investigación de Salud Naval",
      },
    ],
    "protein-calculator": [
      {
        label: "Academias Nacionales – Ingestas Dietéticas de Referencia para proteínas",
        source: "National Academies Press",
        url: "https://nap.nationalacademies.org/",
      },
    ],
    "water-intake-calculator": [
      {
        label: "Academias Nacionales – Ingestas Dietéticas de Referencia para agua",
        source: "Academias Nacionales de Ciencias",
        url: "https://www.nationalacademies.org/",
      },
    ],
    "pregnancy-weeks-to-months": [
      {
        label: "ACOG – Desarrollo fetal durante el embarazo y trimestres gestacionales",
        source: "Colegio Americano de Obstetras y Ginecólogos (ACOG)",
        url: "https://www.acog.org/",
      },
    ],
    "pregnancy-due-date-calculator": [
      {
        label: "Opinión del Comité ACOG – Métodos para estimar la fecha probable de parto",
        source: "ACOG",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
      },
    ],
    "pregnancy-calculator": [
      {
        label: "NHS – Guía de fecha de parto y semanas de gestación",
        source: "Servicio Nacional de Salud del Reino Unido (NHS)",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
    "ovulation-calculator": [
      {
        label: "ACOG – Fundamentos sobre fertilidad y estimación de la ovulación",
        source: "Colegio Americano de Obstetras y Ginecólogos (ACOG)",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },

  fr: {
    "percentage-calculator": [
      {
        label: "NIST – Unités SI et arithmétique décimale de référence",
        source: "National Institute of Standards and Technology (NIST)",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
    "average-calculator": [
      {
        label: "Manuel statistique NIST/SEMATECH – Mesures de tendance centrale",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
    "age-calculator": [
      {
        label: "Norme ISO 8601 date et heure & règles du calendrier grégorien",
        source: "Observatoire naval américain / ISO",
      },
    ],
    "date-calculator": [
      {
        label: "Normes temporelles et calendaires – Règles du calendrier grégorien",
        source: "Division Temps et Fréquences du NIST",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
    "days-between-dates-calculator": [
      {
        label: "Représentation des dates calendaires selon la norme ISO 8601",
        source: "Organisation internationale de normalisation (ISO)",
      },
    ],
    "discount-calculator": [
      {
        label: "Tarification commerciale et calcul des remises en pourcentage",
        source: "Mathématiques commerciales courantes",
      },
    ],
    "profit-loss-calculator": [
      {
        label: "SBA – Principes de tarification, marge brute et taux de marque",
        source: "Guide de gestion SBA",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
    "ratio-calculator": [
      {
        label: "Arithmétique élémentaire – Algorithme d'Euclide pour le PGCD",
        source: "Mathématiques générales",
      },
    ],
    "fraction-calculator": [
      {
        label: "Opérations sur les fractions et réduction des nombres rationnels",
        source: "Mathématiques générales",
      },
    ],
    "time-calculator": [
      {
        label: "Mesure sexagésimale (base 60) des durées",
        source: "Normes temporelles du NIST",
      },
    ],
    "time-duration-calculator": [
      {
        label: "Département du Travail américain – Pratiques d'heures décimales",
        source: "Documentation DOL",
      },
    ],
    "unit-converter": [
      {
        label: "Manuel NIST 44 – Annexe C : Tables générales des unités de mesure",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
    "bmi-calculator": [
      {
        label: "CDC – IMC adulte et limites de l'indice de masse corporelle",
        source: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/bmi/adult-calculator/index.html",
      },
      {
        label: "OMS – Classifications mondiales du surpoids et de l'obésité chez l'adulte",
        source: "Organisation mondiale de la santé (OMS)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    "bmr-calculator": [
      {
        label: "Mifflin MD, St Jeor ST et al. (1990) – Équation prédictive de la dépense énergétique de repos",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
    "tdee-calculator": [
      {
        label: "NIH NHLBI – Objectifs caloriques et maintien d'un poids santé",
        source: "National Institutes of Health (NIH)",
        url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/index.htm",
      },
    ],
    "calorie-calculator": [
      {
        label: "Recommandations nutritionnelles USDA & HHS (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
    "ideal-weight-calculator": [
      {
        label: "Pai MP, Paloucek FP (2000) – Origine des équations de poids corporel idéal",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
    "body-fat-calculator": [
      {
        label: "Hodgdon JA & Beckett MB – Prédiction du taux de masse grasse (U.S. Navy)",
        source: "Naval Health Research Center",
      },
    ],
    "protein-calculator": [
      {
        label: "Académies nationales américaines – Apports nutritionnels de référence en protéines",
        source: "National Academies Press",
        url: "https://nap.nationalacademies.org/",
      },
    ],
    "water-intake-calculator": [
      {
        label: "Académies nationales – Apports hydriques journaliers de référence",
        source: "National Academies of Sciences",
        url: "https://www.nationalacademies.org/",
      },
    ],
    "pregnancy-weeks-to-months": [
      {
        label: "ACOG – Développement fœtal et trimestres de grossesse",
        source: "Collège américain des obstétriciens et gynécologues (ACOG)",
        url: "https://www.acog.org/",
      },
    ],
    "pregnancy-due-date-calculator": [
      {
        label: "Avis du comité ACOG – Méthodes d'estimation de la date prévue d'accouchement",
        source: "ACOG",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
      },
    ],
    "pregnancy-calculator": [
      {
        label: "NHS – Guide des semaines de grossesse et du terme estimé",
        source: "National Health Service (NHS)",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
    "ovulation-calculator": [
      {
        label: "ACOG – Notions d'ovulation et de fenêtre fertile",
        source: "Collège américain des obstétriciens et gynécologues (ACOG)",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },

  de: {
    "percentage-calculator": [
      {
        label: "NIST – SI-Einheiten und Referenz-Dezimalarithmetik",
        source: "National Institute of Standards and Technology (NIST)",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
    "average-calculator": [
      {
        label: "NIST/SEMATECH Statistik-Handbuch – Lagemaße (Mittelwert und Median)",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
    "age-calculator": [
      {
        label: "ISO 8601 Datums- und Zeitnorm sowie gregorianische Kalenderregeln",
        source: "U.S. Naval Observatory / ISO",
      },
    ],
    "date-calculator": [
      {
        label: "Zeit- und Datumsstandards – Gregorianische Kalenderarithmetik",
        source: "NIST Time and Frequency Division",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
    "days-between-dates-calculator": [
      {
        label: "ISO 8601 Darstellung von Kalenderdaten",
        source: "Internationale Organisation für Normung (ISO)",
      },
    ],
    "discount-calculator": [
      {
        label: "Verbraucherpreisberechnung und prozentuale Rabattarithmetik",
        source: "Kaufmännische Grundrechenarten",
      },
    ],
    "profit-loss-calculator": [
      {
        label: "U.S. SBA – Grundlagen zu Preisgestaltung, Gewinnmarge und Aufschlag",
        source: "SBA Business Guide",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
    "ratio-calculator": [
      {
        label: "Elementare Zahlentheorie – Euklidischer Algorithmus für den ggT",
        source: "Grundlagen der Mathematik",
      },
    ],
    "fraction-calculator": [
      {
        label: "Bruchrechnung und Kürzen rationaler Zahlen",
        source: "Grundlagen der Mathematik",
      },
    ],
    "time-calculator": [
      {
        label: "Sexagesimale (Basis-60) Zeitmessung",
        source: "NIST Zeitstandards",
      },
    ],
    "time-duration-calculator": [
      {
        label: "U.S. Arbeitsministerium – Zeiterfassung in Dezimalstunden",
        source: "DOL-Leitfaden",
      },
    ],
    "unit-converter": [
      {
        label: "NIST Handbuch 44 – Anhang C: Allgemeine Tabellen der Maßeinheiten",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
    "bmi-calculator": [
      {
        label: "CDC – Informationen zum Erwachsenen-BMI und Screening-Grenzen",
        source: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/bmi/adult-calculator/index.html",
      },
      {
        label: "WHO – Globale Klassifikation von Übergewicht und Adipositas bei Erwachsenen",
        source: "Weltgesundheitsorganisation (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    "bmr-calculator": [
      {
        label: "Mifflin MD, St Jeor ST et al. (1990) – Schätzformel für den Ruheenergiebedarf",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
    "tdee-calculator": [
      {
        label: "NIH NHLBI – Leitfaden für gesundes Körpergewicht und Energiebilanz",
        source: "National Institutes of Health (NIH)",
        url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/index.htm",
      },
    ],
    "calorie-calculator": [
      {
        label: "USDA & HHS Ernährungsrichtlinien (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
    "ideal-weight-calculator": [
      {
        label: "Pai MP, Paloucek FP (2000) – Herkunft der Gleichungen für das Idealgewicht",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
    "body-fat-calculator": [
      {
        label: "Hodgdon JA & Beckett MB – Körperfett-Prozentschätzung nach U.S.-Navy-Methode",
        source: "Naval Health Research Center",
      },
    ],
    "protein-calculator": [
      {
        label: "National Academies – Referenzwerte für die Proteinzufuhr (DRI)",
        source: "National Academies Press",
        url: "https://nap.nationalacademies.org/",
      },
    ],
    "water-intake-calculator": [
      {
        label: "National Academies – Referenzwerte für den täglichen Flüssigkeitsbedarf",
        source: "National Academies of Sciences",
        url: "https://www.nationalacademies.org/",
      },
    ],
    "pregnancy-weeks-to-months": [
      {
        label: "ACOG – Fetale Entwicklung und Schwangerschaftstrimester",
        source: "American College of Obstetricians and Gynecologists (ACOG)",
        url: "https://www.acog.org/",
      },
    ],
    "pregnancy-due-date-calculator": [
      {
        label: "ACOG Committee Opinion – Methoden zur Bestimmung des Entbindungstermins",
        source: "ACOG",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
      },
    ],
    "pregnancy-calculator": [
      {
        label: "NHS – Leitfaden zu Schwangerschaftswochen und Entbindungstermin",
        source: "UK National Health Service (NHS)",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
    "ovulation-calculator": [
      {
        label: "ACOG – Grundlagen zu Zyklus, Eisprung und fruchtbaren Tagen",
        source: "American College of Obstetricians and Gynecologists (ACOG)",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },

  pt: {
    "percentage-calculator": [
      {
        label: "NIST – Unidades SI e aritmética decimal de referência",
        source: "National Institute of Standards and Technology (NIST)",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
    "average-calculator": [
      {
        label: "Manual Estatístico NIST/SEMATECH – Medidas de posição (média e mediana)",
        source: "NIST",
        url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      },
    ],
    "age-calculator": [
      {
        label: "Norma ISO 8601 de data e hora e regras do calendário gregoriano",
        source: "Observatório Naval dos EUA / ISO",
      },
    ],
    "date-calculator": [
      {
        label: "Padrões de tempo e data – Regras do calendário gregoriano",
        source: "Divisão de Tempo e Frequência do NIST",
        url: "https://www.nist.gov/pml/time-and-frequency-division",
      },
    ],
    "days-between-dates-calculator": [
      {
        label: "Representação de datas de calendário segundo a norma ISO 8601",
        source: "Organização Internacional de Padronização (ISO)",
      },
    ],
    "discount-calculator": [
      {
        label: "Precificação ao consumidor e aritmética de descontos percentuais",
        source: "Matemática Comercial Padrão",
      },
    ],
    "profit-loss-calculator": [
      {
        label: "SBA dos EUA – Conceitos de precificação, margem bruta e markup",
        source: "Guia Empresarial SBA",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
      },
    ],
    "ratio-calculator": [
      {
        label: "Teoria elementar dos números – Algoritmo de Euclides para o MDC",
        source: "Matemática Padrão",
      },
    ],
    "fraction-calculator": [
      {
        label: "Aritmética de frações e simplificação de números racionais",
        source: "Matemática Padrão",
      },
    ],
    "time-calculator": [
      {
        label: "Medição sexagesimal (base 60) de tempo",
        source: "Padrões de Tempo NIST",
      },
    ],
    "time-duration-calculator": [
      {
        label: "Departamento do Trabalho dos EUA – Registro em horas decimais",
        source: "Orientação DOL",
      },
    ],
    "unit-converter": [
      {
        label: "Manual 44 do NIST – Apêndice C: Tabelas gerais de unidades de medida",
        source: "NIST",
        url: "https://www.nist.gov/pml/owm/publications/nist-handbook-44",
      },
    ],
    "bmi-calculator": [
      {
        label: "CDC – Sobre o IMC adulto e limitações de triagem",
        source: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/bmi/adult-calculator/index.html",
      },
      {
        label: "OMS – Classificações globais de sobrepeso e obesidade em adultos",
        source: "Organização Mundial da Saúde (OMS)",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      },
    ],
    "bmr-calculator": [
      {
        label: "Mifflin MD, St Jeor ST et al. (1990) – Equação preditiva para gasto energético em repouso",
        source: "American Journal of Clinical Nutrition / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
      },
    ],
    "tdee-calculator": [
      {
        label: "NIH NHLBI – Orientações para peso saudável e balanço energético",
        source: "National Institutes of Health (NIH)",
        url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/index.htm",
      },
    ],
    "calorie-calculator": [
      {
        label: "Diretrizes Alimentares do USDA e HHS (2020–2025)",
        source: "DietaryGuidelines.gov",
        url: "https://www.dietaryguidelines.gov/",
      },
    ],
    "ideal-weight-calculator": [
      {
        label: "Pai MP, Paloucek FP (2000) – Origem das equações de peso corporal ideal",
        source: "Annals of Pharmacotherapy / PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/11009138/",
      },
    ],
    "body-fat-calculator": [
      {
        label: "Hodgdon JA & Beckett MB – Estimativa de gordura corporal pelo método da Marinha dos EUA",
        source: "Naval Health Research Center",
      },
    ],
    "protein-calculator": [
      {
        label: "Academias Nacionais – Valores de Referência Alimentar para proteínas",
        source: "National Academies Press",
        url: "https://nap.nationalacademies.org/",
      },
    ],
    "water-intake-calculator": [
      {
        label: "Academias Nacionais – Valores de Referência Alimentar para água",
        source: "National Academies of Sciences",
        url: "https://www.nationalacademies.org/",
      },
    ],
    "pregnancy-weeks-to-months": [
      {
        label: "ACOG – Desenvolvimento fetal durante a gestação e trimestres",
        source: "Colégio Americano de Obstetras e Ginecologistas (ACOG)",
        url: "https://www.acog.org/",
      },
    ],
    "pregnancy-due-date-calculator": [
      {
        label: "Parecer do Comitê ACOG – Métodos para estimar a data provável do parto",
        source: "ACOG",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
      },
    ],
    "pregnancy-calculator": [
      {
        label: "NHS – Guia de semanas de gravidez e data provável do parto",
        source: "National Health Service do Reino Unido (NHS)",
        url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/",
      },
    ],
    "ovulation-calculator": [
      {
        label: "ACOG – Noções sobre fertilidade, ovulação e janela fértil",
        source: "Colégio Americano de Obstetras e Ginecologistas (ACOG)",
        url: "https://www.acog.org/womens-health/faqs/evaluating-infertility",
      },
    ],
  },
};
