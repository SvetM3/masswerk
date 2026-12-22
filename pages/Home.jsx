import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TabNav from "@/components/TabNav";
import KitchenConverter from "@/components/tools/KitchenConverter";
import PixelRemConverter from "@/components/tools/PixelRemConverter";
import AspectRatioCalculator from "@/components/tools/AspectRatioCalculator";
import PercentageCalculator from "@/components/tools/PercentageCalculator";
import PasswordGenerator from "@/components/tools/PasswordGenerator";
import WordCounter from "@/components/tools/WordCounter";
import SecretSanctuary from "@/components/SecretSanctuary";
import { useARG } from "../lib/ARGContext";
import { useI18n } from "@/lib/i18n";

const SITE_ORIGIN = "https://masswerktools.com";

const TAB_ROUTES = {
  kueche: "/kitchen-calculator",
  rem: "/px-to-rem",
  format: "/aspect-ratio",
  prozent: "/percentage-vat",
  passwort: "/password-generator",
  text: "/word-counter",
};

const TAB_META = {
  kueche: {
    de: {
      title: "Küchen-Rechner: Cups in Gramm & Fahrenheit in Celsius | Maßwerk",
      desc: "Cups in Gramm und Milliliter umrechnen, Ofentemperaturen anpassen. Kostenlos und ohne Anmeldung.",
      h1: "Küchen- & Backrechner: Cups, Gramm und Ofentemperaturen",
      lead: "Rechnen Sie US- und UK-Cups, Esslöffel sowie Fahrenheit in Gramm, Milliliter und Grad Celsius um – direkt im Browser und ohne Registrierung.",
    },
    en: {
      title: "Kitchen Converter: Cups to Grams & Fahrenheit to Celsius | Maßwerk",
      desc: "Convert US cups to grams and milliliters, adjust oven temperatures. Fast, free, and no sign-up.",
      h1: "Kitchen & Baking Converter: Cups, Grams, and Oven Temps",
      lead: "Convert US and UK cups, tablespoons, and Fahrenheit into grams, milliliters, and Celsius locally in your browser with no sign-up.",
    },
  },
  rem: {
    de: {
      title: "Pixel in REM Rechner & CSS Einheiten | Maßwerk",
      desc: "Pixelwerte (px) in REM umrechnen bei jeder beliebigen Basis-Schriftgröße für responsives Webdesign.",
      h1: "Pixel-in-REM-Rechner für responsives CSS & Typografie",
      lead: "Wandeln Sie Pixelwerte (px) präzise in REM um – mit frei wählbarer Basis-Schriftgröße für barrierefreie Layouts und saubere Design-Tokens.",
    },
    en: {
      title: "Pixel to REM Converter & CSS Units | Maßwerk",
      desc: "Convert pixel values (px) to REM units with custom root font sizes for responsive web typography.",
      h1: "Pixel-to-REM Converter for Responsive CSS & Typography",
      lead: "Convert pixel dimensions (px) into REM units using any root font size for accessible scaling and consistent UI spacing.",
    },
  },
  format: {
    de: {
      title: "Seitenverhältnis & Aspect Ratio Rechner | Maßwerk",
      desc: "Bildabmessungen und Seitenverhältnisse (16:9, 4:3) proportional berechnen vor dem Export.",
      h1: "Seitenverhältnis-Rechner für Bilder, Video & Layouts",
      lead: "Berechnen Sie fehlende Breiten oder Höhen proportional für 16:9, 4:3, 1:1 oder 9:16, bevor Sie Grafiken oder Videos exportieren.",
    },
    en: {
      title: "Aspect Ratio Calculator & Image Dimensions | Maßwerk",
      desc: "Calculate proportional image dimensions and aspect ratios (16:9, 4:3) quickly before exporting.",
      h1: "Aspect Ratio Calculator for Images, Video & Layouts",
      lead: "Calculate matching widths or heights proportionally for 16:9, 4:3, 1:1, and 9:16 formats before exporting assets.",
    },
  },
  prozent: {
    de: {
      title: "Prozent- & MwSt.-Rechner | Maßwerk",
      desc: "Prozentuale Veränderungen, Rabatte und Mehrwertsteuer (MwSt.) in Sekunden berechnen.",
      h1: "Prozent- & Mehrwertsteuer-Rechner (Brutto, Netto, Rabatte)",
      lead: "Ermitteln Sie Brutto- und Nettobeträge, Mehrwertsteueranteile, Rabatte sowie prozentuale Zu- oder Abnahmen schnell und nachvollziehbar.",
    },
    en: {
      title: "Percentage & VAT Calculator | Maßwerk",
      desc: "Compute percentage increases, discount savings, and regional sales tax rates in seconds.",
      h1: "Percentage & VAT Calculator (Gross, Net & Discounts)",
      lead: "Calculate gross and net prices, VAT amounts, discount savings, and percentage changes clearly in seconds.",
    },
  },
  passwort: {
    de: {
      title: "Sicherer Passwort-Generator | Maßwerk",
      desc: "Starke, anpassbare Passwörter sicher und lokal direkt in Ihrem Browser generieren.",
      h1: "Sicherer Passwort-Generator mit lokaler Zufallszahlengenerierung",
      lead: "Erstellen Sie zufällige, starke Passwörter mit wählbarer Länge und Zeichensätzen – 100 % lokal im Browser ohne Serverübertragung.",
    },
    en: {
      title: "Secure Password Generator | Maßwerk",
      desc: "Generate strong, customizable passwords securely and locally right inside your browser.",
      h1: "Secure Password Generator with Local Browser Entropy",
      lead: "Generate strong, customizable passwords with controlled length and character sets locally in your browser with zero server storage.",
    },
  },
  text: {
    de: {
      title: "Wortzähler & Zeichenzähler | Maßwerk",
      desc: "Wörter, Zeichen, Sätze und geschätzte Lesezeit für Texte und Artikel live zählen.",
      h1: "Wortzähler, Zeichenzähler & Lesezeit-Rechner",
      lead: "Zählen Sie Wörter, Zeichen mit und ohne Leerzeichen, Absätze und Lesezeiten in Echtzeit – ideal für Redaktion, Studium und SEO.",
    },
    en: {
      title: "Word & Character Counter | Maßwerk",
      desc: "Count words, characters, sentences, and estimated reading time live as you type or paste.",
      h1: "Word Counter, Character Count & Reading Time Tool",
      lead: "Track words, characters with and without spaces, paragraphs, and reading time live for writing, SEO, and academic work.",
    },
  },
};

const TOOL_ARTICLES = {
  kueche: {
    de: {
      heading: "Präzises Backen: Warum Gewicht (Gramm) besser ist als Volumen (Cups)",
      intro:
        "Amerikanische und britische Backrezepte verwenden fast ausschließlich Volumeneinheiten wie Cups, Tablespoons (tbsp) und Fluid Ounces. Da Zutaten jedoch unterschiedliche Dichten besitzen, wiegt 1 Cup Mehl deutlich weniger als 1 Cup Zucker oder Butter. Schon geringe Abweichungen beim Schöpfen von Mehl können dazu führen, dass ein Kuchenteig zu trocken oder ein Brot zu kompakt wird.",
      howToTitle: "So nutzen Sie den Küchen-Rechner Schritt für Schritt",
      howToSteps: [
        "Wählen Sie die gewünschte Zutat oder Einheit (z. B. Mehl, Zucker, Butter, Flüssigkeit oder Ofentemperatur).",
        "Geben Sie den Wert aus Ihrem Rezept ein (z. B. 1,5 Cups oder 350 °F).",
        "Übernehmen Sie das Ergebnis in Gramm, Milliliter oder Grad Celsius und prüfen Sie bei Umluft den Hinweis zur Temperaturreduktion.",
      ],
      deepDiveHeading: "Praktische Hinweise für reproduzierbare Ergebnisse in der Küche",
      deepDiveText:
        "Beim Backen – insbesondere bei Rührkuchen, Biskuit, Hefeteig oder Gebäck – ist eine Küchenwaage die zuverlässigste Methode. Wenn Sie dennoch mit Cups arbeiten, lockern Sie trockene Zutaten wie Mehl vor dem Messen auf, füllen Sie sie vorsichtig mit einem Löffel ein und streichen Sie den Rand glatt, anstatt den Messbecher direkt durch das Mehl zu drücken.",
      formulaTitle: "Wichtige Umrechnungsformeln & Richtwerte",
      formulaText:
        "1 US Cup entspricht exakt 236,59 ml (in Rezepten meist auf 240 ml gerundet), während 1 UK Imperial Cup 284,13 ml fasst. Für Ofentemperaturen gilt: °C = (°F − 32) × 5 ÷ 9. Bei Umluftöfen (Fan Oven) sollten Sie zusätzlich etwa 20 °C von der Ober-/Unterhitze-Angabe abziehen.",
      tableTitle: "Schnellübersicht gängiger Richtwerte",
      tableHeaders: ["Angabe / Zutat", "Richtwert / Umrechnung", "Hinweis"],
      tableRows: [
        ["1 US Cup Weizenmehl", "ca. 120–125 g", "Locker eingefüllt und glatt gestrichen"],
        ["1 US Cup Zucker (weiß)", "ca. 200 g", "Rieselfähiger Haushaltszucker"],
        ["1 US Cup Butter", "ca. 227 g", "Entspricht 2 US-Sticks bzw. 1/2 lb"],
        ["350 °F Ofentemperatur", "ca. 175–177 °C", "Bei Umluft ca. 155 °C einstellen"],
        ["1 Tablespoon (tbsp)", "ca. 15 ml", "Flüssigkeit; bei trockenen Zutaten je nach Dichte"],
      ],
      faqs: [
        {
          q: "Wie viel Gramm entspricht 1 US Cup Weizenmehl?",
          a: "1 US Cup gesiebtes oder locker geschöpftes Weizenmehl (Type 405 / All-Purpose Flour) wiegt durchschnittlich 120 bis 125 Gramm. Wird das Mehl fest in den Messbecher gedrückt, kann es bis zu 150 Gramm wiegen.",
        },
        {
          q: "Was ist der Unterschied zwischen US Cups und UK Cups?",
          a: "Ein standardisierter US Cup fasst ca. 237 ml, während der traditionelle britische Imperial Cup 284 ml entspricht. Moderne britische Rezepte nutzen meist metrische Gramm-Angaben.",
        },
        {
          q: "Welche Temperatur entspricht 350 °F in Umluft?",
          a: "350 °F entsprechen 175 °C Ober-/Unterhitze. Bei einem Umluftbackofen stellen Sie idealerweise 155 °C ein, damit das Gebäck gleichmäßig bräunt und nicht austrocknet.",
        },
        {
          q: "Warum unterscheiden sich Volumenangaben bei Flüssigkeiten und trockenen Zutaten?",
          a: "Milliliter und Cups messen Raumvolumen, während Gramm das Gewicht bestimmen. 240 ml Wasser wiegen rund 240 g, während 240 ml Haferflocken oder Mehl deutlich leichter sind.",
        },
        {
          q: "Wie rechne ich Butter aus 'Sticks' in Gramm um?",
          a: "In den USA entspricht 1 Stick Butter genau 1/2 Cup bzw. 113,4 Gramm. Zwei Sticks sind demnach rund 227 Gramm.",
        },
      ],
    },
    en: {
      heading: "Precision Baking: Why Weight (Grams) Beats Volume (Cups)",
      intro:
        "North American and classic British baking recipes rely heavily on volume measurements such as cups, tablespoons, and fluid ounces. Because dry ingredients vary significantly in density, 1 cup of all-purpose flour weighs far less than 1 cup of granulated sugar or butter. Scooping flour directly from a bag can pack up to 25% more weight into the cup, resulting in dense cakes or dry bread.",
      howToTitle: "How to Use the Kitchen Converter Effectively",
      howToSteps: [
        "Choose the ingredient, volume unit, or oven temperature scale you are converting from.",
        "Enter the amount listed in your recipe (for example, 1.5 cups or 350 °F).",
        "Read the equivalent in grams, milliliters, or Celsius, and account for fan/convection heat when baking.",
      ],
      deepDiveHeading: "Practical Habits for Consistent Results Every Bake",
      deepDiveText:
        "Whenever you bake pastries, cakes, or breads, weighing ingredients in grams gives you repeatability across batches. If you do measure by volume, aerate dry ingredients first, spoon them lightly into the measuring cup, and level off the top with a straight edge rather than compacting the scoop.",
      formulaTitle: "Key Conversion Formulas & Reference Standards",
      formulaText:
        "1 US customary cup equals 236.59 ml (often rounded to 240 ml in nutrition labeling), whereas 1 UK Imperial cup equals 284.13 ml. To convert oven temperatures from Fahrenheit to Celsius, use the formula: °C = (°F − 32) × 5 ÷ 9. When baking with a convection or fan-assisted oven, reduce the converted Celsius temperature by roughly 20 °C.",
      tableTitle: "Quick Reference Conversion Table",
      tableHeaders: ["Measurement / Ingredient", "Approximate Value", "Practical Note"],
      tableRows: [
        ["1 US Cup All-Purpose Flour", "~120–125 g", "Spooned lightly and leveled"],
        ["1 US Cup Granulated Sugar", "~200 g", "Standard white cane or beet sugar"],
        ["1 US Cup Butter", "~227 g", "Equal to 2 US sticks (1/2 lb)"],
        ["350 °F Oven Temperature", "~175–177 °C", "Around 155 °C in a fan/convection oven"],
        ["1 Tablespoon (tbsp)", "~15 ml", "Standard liquid volume measure"],
      ],
      faqs: [
        {
          q: "How many grams are in 1 US cup of all-purpose flour?",
          a: "One US cup of spooned and leveled all-purpose flour weighs approximately 120 to 125 grams. Granulated white sugar weighs around 200 grams per cup, and butter weighs 227 grams (two standard US sticks).",
        },
        {
          q: "What is the difference between US Cups and UK Cups?",
          a: "A US cup holds 236.6 ml, while an Imperial UK cup holds 284.1 ml. Our converter lets you switch between both systems immediately so your ingredient ratios stay accurate.",
        },
        {
          q: "How do I convert 350 °F to Celsius for a fan oven?",
          a: "350 °F equals 177 °C (commonly rounded to 175 °C or Gas Mark 4). If using a fan-assisted convection oven, set the dial to 155 °C.",
        },
        {
          q: "Why do dry ingredients need weight conversions instead of pure volume?",
          a: "Volume measures space, while mass measures weight. A cup of rolled oats or cocoa powder contains air pockets between particles, so packing or tapping changes the actual amount added to your bowl.",
        },
        {
          q: "How much does one stick of US butter weigh in grams?",
          a: "One standard US stick of butter equals half a cup or approximately 113.4 grams.",
        },
      ],
    },
  },
  rem: {
    de: {
      heading: "CSS REM vs. Pixel: Barrierefreie und skalierbare Web-Typografie",
      intro:
        "Im modernen Webdesign sind starre Pixel-Werte (px) für Schriftgrößen und Abstände oft problematisch: Wenn Nutzer in ihren Browsereinstellungen die Standard-Schriftgröße zur besseren Lesbarkeit vergrößern, bleiben hartcodierte Pixelgrößen unverändert. Die Einheit REM (Root EM) löst dieses Problem, indem sie sich immer relativ zur Schriftgröße des HTML-Wurzelelements (<html>) berechnet.",
      howToTitle: "So berechnen Sie Pixelwerte in REM",
      howToSteps: [
        "Prüfen Sie die Basis-Schriftgröße Ihres Projekts (meist 16 px).",
        "Geben Sie den gewünschten Pixelwert (z. B. 18 px oder 24 px) ein.",
        "Übernehmen Sie den berechneten REM-Wert direkt in Ihre CSS- oder Tailwind-Konfiguration.",
      ],
      deepDiveHeading: "Wann REM gegenüber PX und EM die bessere Wahl ist",
      deepDiveText:
        "REM eignet sich hervorragend für Fließtext, Überschriften, Karten-Abstände und Layout-Strukturen, weil alle Elemente sauber miteinander mitskalieren, wenn Besucher ihre Standardschriftgröße im Browser anpassen. So bleibt die visuelle Hierarchie erhalten, ohne dass verschachtelte Elemente unkontrolliert anwachsen.",
      formulaTitle: "Berechnungsformel für REM-Einheiten",
      formulaText:
        "Die Formel lautet: REM = Pixelwert ÷ Basis-Schriftgröße. Da nahezu alle modernen Browser standardmäßig eine Basis-Schriftgröße von 16 px verwenden, entsprechen 16 px genau 1 rem, 24 px entsprechen 1.5 rem und 32 px entsprechen 2 rem.",
      tableTitle: "Referenzwerte bei 16 px Basis-Schriftgröße",
      tableHeaders: ["Pixel (px)", "REM (bei 16 px)", "Typischer Einsatzbereich"],
      tableRows: [
        ["12 px", "0.75 rem", "Kleine Hinweise, Labels, Metadaten"],
        ["16 px", "1.00 rem", "Standard-Fließtext im Web"],
        ["24 px", "1.50 rem", "Zwischenüberschriften und Abschnitts-Titel"],
        ["32 px", "2.00 rem", "Hauptüberschriften (H1) auf Desktop"],
        ["48 px", "3.00 rem", "Große Hero-Überschriften oder Kennzahlen"],
      ],
      faqs: [
        {
          q: "Warum sollte ich REM statt EM verwenden?",
          a: "Während EM sich auf das direkte Elternelement bezieht und bei verschachtelten Containern zu unerwünschten Skalierungseffekten (Compounding) führt, bleibt REM im gesamten Dokument konsistent am Wurzelelement verankert.",
        },
        {
          q: "Was bewirkt der 62,5-%-Trick in CSS?",
          a: "Setzt man html { font-size: 62.5%; }, sinkt die Basis von 16 px auf 10 px. Dadurch lässt sich im Kopf rechnen (1.4 rem = 14 px), ohne die Barrierefreiheit beim Browser-Zoom einzuschränken.",
        },
        {
          q: "Sollte ich feine Haarlinien oder Schatten ebenfalls in REM schreiben?",
          a: "Für 1-px-Rahmen (borders) wird oft weiterhin 1px verwendet, damit Linien scharf bleiben, während Schriften, Innenabstände (padding) und Außenabstände (margin) idealerweise in rem definiert werden.",
        },
        {
          q: "Wie verhält sich REM, wenn ein Nutzer eine andere Basis-Schriftgröße nutzt?",
          a: "Da REM auf der Wurzelgröße basiert, passt sich der berechnete Pixelwert automatisch an die konfigurierte Basisgröße an – genau dafür ist die Einheit gedacht.",
        },
        {
          q: "Funktioniert REM auch in Media Queries?",
          a: "Ja, in Media Queries orientiert sich REM ebenfalls an der Wurzel- bzw. Browser-Schriftgröße und hilft dabei, Breakpoints an vergrößerte Schriftgrößen anzupassen.",
        },
      ],
    },
    en: {
      heading: "CSS REM vs. Pixels: Accessible & Scalable Web Typography",
      intro:
        "In responsive web development, hardcoding font sizes and spacing in pixels (px) can override user accessibility preferences. When visitors increase their browser's default font size for readability, fixed pixel declarations fail to scale. The REM (Root EM) unit solves this by scaling proportionally to the root <html> element's font size.",
      howToTitle: "How to Convert Pixels to REM in Three Steps",
      howToSteps: [
        "Confirm your project's root font size (typically 16 px).",
        "Enter the pixel measurement you want to convert (such as 18 px or 24 px).",
        "Copy the resulting REM value into your stylesheet or design tokens.",
      ],
      deepDiveHeading: "Choosing Between REM, EM, and Fixed Pixels",
      deepDiveText:
        "Using REM for typography, spacing tokens, and layout containers helps ensure your interface respects user font-size preferences while keeping component sizing predictable. Unlike EM, which multiplies relative to each parent element, REM stays anchored to a single root reference.",
      formulaTitle: "Pixel to REM Calculation Formula",
      formulaText:
        "The formula is straightforward: REM = Pixels ÷ Root Font Size. Because virtually all desktop and mobile browsers default to a 16 px root font size, 16 px equals 1 rem, 24 px equals 1.5 rem, and 32 px equals 2 rem.",
      tableTitle: "Common Pixel-to-REM Equivalents (16 px Base)",
      tableHeaders: ["Pixels (px)", "REM (16 px Base)", "Common UI Usage"],
      tableRows: [
        ["12 px", "0.75 rem", "Captions, helper labels, small badges"],
        ["16 px", "1.00 rem", "Default body copy and form inputs"],
        ["24 px", "1.50 rem", "Section headings and subheaders"],
        ["32 px", "2.00 rem", "Primary display headlines"],
        ["48 px", "3.00 rem", "Large hero headings or KPI numbers"],
      ],
      faqs: [
        {
          q: "What is the difference between REM and EM in CSS?",
          a: "EM inherits its scale from the immediate parent container, which can cause compounding size issues in deeply nested components. REM always references the root <html> element, ensuring predictable sizing across your entire layout.",
        },
        {
          q: "Should I use REM for media queries and padding?",
          a: "Yes. Using REM for padding, margins, and breakpoints ensures your entire layout expands harmoniously alongside your typography when users zoom in.",
        },
        {
          q: "What happens if my root font size is 20 px instead of 16 px?",
          a: "With a 20 px root, 1 rem equals 20 px, so 30 px becomes 1.5 rem. You can test custom root values directly in the converter.",
        },
        {
          q: "Are there cases where px still makes sense?",
          a: "Thin 1 px borders or hairline dividers are often kept in pixels so they do not become overly thick when text scales up.",
        },
        {
          q: "Why is REM helpful for accessibility compliance?",
          a: "Respecting root font scaling allows users with low vision to read content comfortably without breaking container proportions.",
        },
      ],
    },
  },
  format: {
    de: {
      heading: "Seitenverhältnisse (Aspect Ratio) in Design, Video & Social Media",
      intro:
        "Das Seitenverhältnis beschreibt das proportionale Verhältnis zwischen der Breite und der Höhe eines Bildes oder Bildschirms. Werden Grafiken oder Videos ohne Berücksichtigung des korrekten Seitenverhältnisses skaliert, entstehen unschöne Verzerrungen, schwarze Balken (Letterboxing) oder wichtige Bildbereiche werden beim automatischen Zuschnitt abgeschnitten.",
      howToTitle: "So berechnen Sie proportionale Maße",
      howToSteps: [
        "Geben Sie die ursprüngliche Breite und Höhe Ihres Ausgangsbildes oder -videos ein.",
        "Tragen Sie die gewünschte Zielbreite oder Zielhöhe ein.",
        "Lesen Sie den passenden Wert ab, damit das Seitenverhältnis exakt erhalten bleibt.",
      ],
      deepDiveHeading: "Verzerrungen und ungewollten Zuschnitt vermeiden",
      deepDiveText:
        "Vor dem Exportieren für Websites, Präsentationen, Videoplattformen oder Social-Media-Kanäle lohnt sich ein kurzer Blick auf das Zielformat. Wenn Ausgangs- und Zielformat stark voneinander abweichen (etwa Querformat 16:9 auf Hochformat 9:16), sollte das Motiv bewusst neu kadriert und nicht einfach gestaucht werden.",
      formulaTitle: "Proportionale Skalierung berechnen",
      formulaText:
        "Neue Höhe = (Neue Breite × Ursprüngliche Höhe) ÷ Ursprüngliche Breite. Das klassische Breitbildformat 16:9 (z. B. 1920 × 1080 px) hat einen Faktor von 1,78, während das klassische Fotoformat 4:3 einen Faktor von 1,33 aufweist.",
      tableTitle: "Beliebte Seitenverhältnisse und typische Auflösungen",
      tableHeaders: ["Verhältnis", "Beispiel-Auflösung", "Typische Verwendung"],
      tableRows: [
        ["16:9", "1920 × 1080 px", "Full-HD-Video, YouTube, Präsentationen"],
        ["16:10", "1920 × 1200 px", "Arbeitsmonitore, Laptops, Produktiv-Screens"],
        ["4:3", "1600 × 1200 px", "Klassische Fotos, Tablets, Dokument-Views"],
        ["9:16", "1080 × 1920 px", "Reels, Shorts, TikTok, Stories"],
        ["1:1", "1080 × 1080 px", "Quadratische Avatare, Icons und Kacheln"],
      ],
      faqs: [
        {
          q: "Welches Seitenverhältnis eignet sich für YouTube und Web-Banner?",
          a: "16:9 ist der weltweite Standard für HD- und 4K-Videos (1920 × 1080 px oder 3840 × 2160 px) sowie für breite Hero-Header auf Websites.",
        },
        {
          q: "Welches Format nutzen Instagram Reels und TikTok?",
          a: "Vertikale Kurzvideos verwenden das Hochformat 9:16 (1080 × 1920 px), während klassische Instagram-Feed-Beiträge im 4:5-Hochformat (1080 × 1350 px) die maximale Bildschirmfläche einnehmen.",
        },
        {
          q: "Wie berechne ich die passende Höhe zu einer gegebenen Breite?",
          a: "Multiplizieren Sie die neue Breite mit der ursprünglichen Höhe und teilen Sie das Ergebnis durch die ursprüngliche Breite.",
        },
        {
          q: "Was bedeutet Aspect Ratio 1:1?",
          a: "Bei 1:1 sind Breite und Höhe exakt gleich groß – zum Beispiel 1080 × 1080 px für quadratische Profilbilder oder Produktkarten.",
        },
        {
          q: "Wann sollte ich ein Bild neu zuschneiden statt nur zu skalieren?",
          a: "Immer dann, wenn das Ziel-Seitenverhältnis deutlich vom Original abweicht, da sonst starke Verzerrungen oder breite Ränder entstehen.",
        },
      ],
    },
    en: {
      heading: "Aspect Ratios in UI Design, Video Production & Social Media",
      intro:
        "An aspect ratio expresses the proportional relationship between an image or screen's width and height. Scaling assets without locking the aspect ratio leads to stretched visuals, unwanted letterboxing bars, or awkward cropping when platforms resize uploads automatically.",
      howToTitle: "How to Calculate Proportional Dimensions",
      howToSteps: [
        "Enter your original width and height values.",
        "Type in your target width or target height.",
        "Use the calculated counterpart dimension to keep proportions locked.",
      ],
      deepDiveHeading: "Preventing Stretching and Awkward Auto-Cropping",
      deepDiveText:
        "Checking target dimensions before exporting saves time across design handoffs, video edits, and social publishing. When moving between landscape and vertical placements, re-framing the subject intentionally is much cleaner than forcing an incompatible ratio.",
      formulaTitle: "Proportional Dimension Formula",
      formulaText:
        "Target Height = (Target Width × Original Height) ÷ Original Width. Standard widescreen video uses 16:9 (such as 1920 × 1080 px, ratio 1.78), while traditional photography and tablet displays commonly use 4:3 (ratio 1.33).",
      tableTitle: "Common Aspect Ratios and Resolutions",
      tableHeaders: ["Ratio", "Example Size", "Typical Context"],
      tableRows: [
        ["16:9", "1920 × 1080 px", "HD/4K video, YouTube, widescreen banners"],
        ["16:10", "1920 × 1200 px", "Laptop and productivity displays"],
        ["4:3", "1600 × 1200 px", "Classic photography and tablet layouts"],
        ["9:16", "1080 × 1920 px", "Vertical short-form video and stories"],
        ["1:1", "1080 × 1080 px", "Square avatars, icons, and grid cards"],
      ],
      faqs: [
        {
          q: "What is the standard aspect ratio for YouTube and HD video?",
          a: "16:9 is the universal widescreen standard for Full HD (1920 × 1080) and 4K UHD (3840 × 2160) video playback.",
        },
        {
          q: "Which aspect ratio performs best on vertical social feeds?",
          a: "Full-screen vertical video formats like Reels, Shorts, and TikTok require 9:16 (1080 × 1920 px), whereas portrait feed images perform best at 4:5 (1080 × 1350 px).",
        },
        {
          q: "How do I find the matching height for a new width?",
          a: "Multiply the new width by the original height, then divide by the original width.",
        },
        {
          q: "When is a 1:1 square ratio ideal?",
          a: "A 1:1 ratio (width equals height) is ideal for avatars, icons, and uniform product or gallery grids.",
        },
        {
          q: "When should I crop instead of stretching an image?",
          a: "Whenever the target aspect ratio differs significantly from the source image, cropping preserves natural geometry.",
        },
      ],
    },
  },
  prozent: {
    de: {
      heading: "Prozentrechnung & Mehrwertsteuer (MwSt.) sicher kalkulieren",
      intro:
        "Ob bei Rabattaktionen im Einzelhandel, Gehaltsverhandlungen, Margenkalkulationen oder der Rechnungsstellung im DACH-Raum: Prozent- und Steuerberechnungen gehören zu den häufigsten Aufgaben im Alltag. Besonders beim Herausrechnen der Mehrwertsteuer aus einem Bruttopreis unterläuft vielen ein klassischer Denkfehler.",
      howToTitle: "So führen Sie Prozent- und MwSt.-Rechnungen durch",
      howToSteps: [
        "Wählen Sie den gewünschten Rechenfall (Aufschlag/MwSt., MwSt. herausrechnen, Rabatt oder prozentuale Änderung).",
        "Geben Sie Ausgangsbetrag und Prozentsatz bzw. Steuersatz ein.",
        "Kontrollieren Sie Netto-, Steuer- und Bruttobetrag übersichtlich auf einen Blick.",
      ],
      deepDiveHeading: "Typische Rechenfehler bei Rabatten und Steuern vermeiden",
      deepDiveText:
        "Prozente beziehen sich immer auf den jeweiligen Ausgangswert (Grundwert). Deshalb ist eine Erhöhung um 10 % gefolgt von einer Senkung um 10 % nicht neutral, und beim Herausrechnen der Mehrwertsteuer aus dem Bruttopreis muss durch (1 + Steuersatz) geteilt werden.",
      formulaTitle: "Brutto zu Netto: So rechnen Sie die MwSt. richtig heraus",
      formulaText:
        "Um aus einem Bruttopreis mit 20 % MwSt. (Österreich) oder 19 % MwSt. (Deutschland) den Nettobetrag zu ermitteln, dürfen Sie nicht einfach 20 % abziehen. Stattdessen teilen Sie den Bruttobetrag durch 1,20 bzw. 1,19: Netto = Brutto ÷ (1 + Steuersatz).",
      tableTitle: "Wichtige Formeln für den Alltag",
      tableHeaders: ["Rechenfall", "Formel", "Kurzes Beispiel"],
      tableRows: [
        ["Aufschlag / MwSt. addieren", "Netto × (1 + p/100)", "100 € + 20 % = 120 €"],
        ["MwSt. aus Brutto rechnen", "Brutto ÷ (1 + p/100)", "120 € ÷ 1,20 = 100 €"],
        ["Rabatt abziehen", "Preis × (1 − p/100)", "80 € mit 25 % Rabatt = 60 €"],
        ["Prozentuale Änderung", "((Neu − Alt) ÷ Alt) × 100", "Von 50 auf 60 = +20 %"],
        ["Prozentanteil bestimmen", "(Teil ÷ Ganzes) × 100", "25 von 200 = 12,5 %"],
      ],
      faqs: [
        {
          q: "Wie hoch sind die regulären MwSt.-Sätze in Österreich, Deutschland und der Schweiz?",
          a: "In Österreich beträgt der Normalsteuersatz 20 % (ermäßigt 10 % bzw. 13 %), in Deutschland 19 % (ermäßigt 7 %) und in der Schweiz 8,1 % (ermäßigt 2,6 %).",
        },
        {
          q: "Warum ergibt +20 % und danach −20 % nicht wieder den Ausgangswert?",
          a: "Weil sich die zweite Prozentrechnung auf den bereits erhöhten Gesamtwert bezieht. 100 € + 20 % sind 120 €; zieht man davon 20 % ab (24 €), landet man bei 96 €.",
        },
        {
          q: "Wie berechne ich den reinen Steuerbetrag aus einem Bruttopreis?",
          a: "Ziehen Sie zuerst den berechneten Nettobetrag vom Bruttopreis ab: Steuerbetrag = Brutto − Netto.",
        },
        {
          q: "Wie ermittle ich, wie viel Prozent A von B ist?",
          a: "Teilen Sie A durch B und multiplizieren Sie das Ergebnis mit 100: (A ÷ B) × 100.",
        },
        {
          q: "Wie berechne ich einen doppelten Rabatt (z. B. 20 % und zusätzlich 10 %)?",
          a: "Wenden Sie die Rabatte nacheinander auf das jeweilige Zwischenergebnis an, nicht einfach durch Addieren der Prozente.",
        },
      ],
    },
    en: {
      heading: "Percentage Changes, Discounts & VAT Calculations Explained",
      intro:
        "From calculating retail discounts and profit margins to preparing invoices with Value Added Tax (VAT), percentage math is essential in daily business and personal finance. One of the most common mistakes occurs when extracting inclusive VAT from a gross total.",
      howToTitle: "How to Calculate Percentages and VAT Accurately",
      howToSteps: [
        "Select the calculation mode you need (add VAT/markup, extract net from gross, discount, or percentage change).",
        "Enter your base amount and percentage or VAT rate.",
        "Review the resulting net, tax, and gross figures immediately.",
      ],
      deepDiveHeading: "Avoiding Common Percentage and Tax Pitfalls",
      deepDiveText:
        "Percentages always apply to a specific base amount. Applying sequential percentage changes alters the base each step, and extracting VAT from a gross price requires dividing by one plus the tax rate rather than subtracting the percentage directly.",
      formulaTitle: "Gross to Net VAT Formula",
      formulaText:
        "To remove 20% VAT from a gross price, never subtract 20% directly from the gross total. Instead, divide the gross amount by 1.20 (or 1.19 for 19% VAT): Net Price = Gross Price ÷ (1 + VAT Rate).",
      tableTitle: "Essential Percentage & VAT Formulas",
      tableHeaders: ["Calculation Type", "Formula", "Quick Example"],
      tableRows: [
        ["Add VAT / Markup", "Net × (1 + rate/100)", "100 + 20% = 120"],
        ["Extract Net from Gross", "Gross ÷ (1 + rate/100)", "120 ÷ 1.20 = 100"],
        ["Apply Discount", "Price × (1 − disc/100)", "80 with 25% off = 60"],
        ["Percentage Change", "((New − Old) ÷ Old) × 100", "50 to 60 = +20%"],
        ["Percentage of Total", "(Part ÷ Whole) × 100", "25 of 200 = 12.5%"],
      ],
      faqs: [
        {
          q: "What are the standard VAT rates in the DACH region?",
          a: "Austria applies a standard VAT rate of 20% (10% reduced), Germany applies 19% (7% reduced), and Switzerland applies 8.1% (2.6% reduced).",
        },
        {
          q: "How do I calculate percentage increase between two numbers?",
          a: "Subtract the original value from the new value, divide by the original value, and multiply by 100: ((New − Old) ÷ Old) × 100.",
        },
        {
          q: "Why doesn't adding 20% and then subtracting 20% return the original number?",
          a: "The second 20% is taken from the larger post-increase amount, so 100 → 120 → 96.",
        },
        {
          q: "How do I find the VAT amount included in a gross total?",
          a: "Calculate the net amount first (Gross ÷ (1 + VAT rate)) and subtract it from the gross amount.",
        },
        {
          q: "How do stacked discounts work?",
          a: "Each discount applies to the updated subtotal rather than adding percentages together.",
        },
      ],
    },
  },
  passwort: {
    de: {
      heading: "Passwortsicherheit & Entropie: Was ein Passwort unknackbar macht",
      intro:
        "Moderne Grafikprozessoren können Milliarden einfacher Passwort-Kombinationen pro Sekunde durchprobieren (Brute-Force-Angriffe). Kurze Passwörter oder bekannte Wörter mit angehängten Zahlen wie „Sommer2026!“ sind innerhalb von Sekunden kompromittiert. Entscheidend für echte Sicherheit ist die sogenannte Passwort-Entropie – also die Kombination aus Länge und Zeichenvielfalt.",
      howToTitle: "So erstellen Sie ein starkes Passwort",
      howToSteps: [
        "Wählen Sie eine ausreichende Passwortlänge (mindestens 14–16 Zeichen für Standardkonten).",
        "Aktivieren Sie Großbuchstaben, Kleinbuchstaben, Zahlen und Sonderzeichen nach Bedarf.",
        "Kopieren Sie das Passwort direkt in Ihren Passwort-Manager und nutzen Sie es nur für ein Konto.",
      ],
      deepDiveHeading: "Gute Praxis für Konten, Passwort-Manager und Teams",
      deepDiveText:
        "Verwenden Sie für jedes Konto ein eigenes Passwort, damit ein Datenleck an einer Stelle nicht andere Zugänge gefährdet. In Kombination mit einem Passwort-Manager und Zwei-Faktor-Authentifizierung (2FA) lassen sich auch lange, zufällige Passwörter mühelos im Alltag nutzen.",
      formulaTitle: "Warum lokale Client-Generierung entscheidend ist",
      formulaText:
        "Unser Passwort-Generator nutzt die kryptografisch sichere Web Crypto API (window.crypto.getRandomValues) direkt in Ihrem Browser. Kein generiertes Passwort wird jemals über das Internet gesendet oder auf einem Server gespeichert.",
      tableTitle: "Empfohlene Längen nach Anwendungsfall",
      tableHeaders: ["Einsatzbereich", "Empfohlene Länge", "Empfehlung"],
      tableRows: [
        ["Standard-Webkonten", "14–16 Zeichen", "Groß-/Kleinbuchstaben, Zahlen, Symbole"],
        ["E-Mail & Cloud-Konten", "16–20+ Zeichen", "Unbedingt mit 2FA kombinieren"],
        ["Master-Passwort / Tresor", "20+ Zeichen", "Einzigartig und gut merkbar/gesichert"],
        ["Router / WLAN / Admin", "16–24 Zeichen", "Keine Wörterbuchbegriffe verwenden"],
        ["API-Schlüssel / Tokens", "24–32+ Zeichen", "Hohe Zufälligkeit ohne Muster"],
      ],
      faqs: [
        {
          q: "Wie lang sollte ein sicheres Passwort heute sein?",
          a: "Sicherheitsbehörden empfehlen mindestens 14 bis 16 Zeichen mit einer Mischung aus Groß- und Kleinbuchstaben, Ziffern und Sonderzeichen. Für Master-Passwörter sind 20 oder mehr Zeichen ideal.",
        },
        {
          q: "Werden meine generierten Passwörter irgendwo gespeichert?",
          a: "Nein. Die Berechnung erfolgt zu 100 % lokal auf Ihrem Endgerät. Sobald Sie den Tab schließen, existiert das Passwort nur noch in Ihrem Passwort-Manager.",
        },
        {
          q: "Ist Länge wichtiger als seltene Sonderzeichen?",
          a: "Beides hilft, aber zusätzliche Länge vergrößert den Suchraum exponentiell. Ein langes, zufälliges Passwort ist deutlich widerstandsfähiger als ein kurzes mit nur einem Sonderzeichen.",
        },
        {
          q: "Sollte ich Passwörter in Notizen oder Browser-Listen doppelt nutzen?",
          a: "Nein. Jedes Konto sollte ein eigenes Passwort erhalten, damit kompromittierte Zugangsdaten eines Dienstes nicht auf andere Konten übertragbar sind.",
        },
        {
          q: "Warum reicht 2FA allein nicht ohne starkes Passwort?",
          a: "Ein starkes Passwort bildet die erste Verteidigungslinie, während Zwei-Faktor-Authentifizierung zusätzlichen Schutz bietet, falls ein Passwort geleakt wird.",
        },
      ],
    },
    en: {
      heading: "Password Entropy & Security: What Makes a Password Uncrackable",
      intro:
        "Modern GPU clusters can test billions of password combinations per second using automated brute-force and dictionary attacks. Predictable substitutions are cracked almost instantly. True cryptographic strength comes from high entropy—combining sufficient character length with genuine randomness.",
      howToTitle: "How to Generate a Strong Password Safely",
      howToSteps: [
        "Pick a strong length (14–16+ characters for everyday accounts, 20+ for critical logins).",
        "Enable uppercase letters, lowercase letters, numbers, and symbols as supported by the service.",
        "Store the generated password inside a dedicated password manager rather than reusing it.",
      ],
      deepDiveHeading: "Everyday Habits That Strengthen Account Security",
      deepDiveText:
        "Avoid reusing passwords across services so a breach on one site cannot compromise others. Pairing unique generated passwords with a password manager and two-factor authentication (2FA) gives you strong security without memorizing dozens of strings.",
      formulaTitle: "100% Client-Side Cryptographic Generation",
      formulaText:
        "Maßwerk generates passwords locally in your browser using the native Web Crypto API (window.crypto.getRandomValues). Your passwords never touch a network connection, analytics log, or external server.",
      tableTitle: "Suggested Lengths by Account Importance",
      tableHeaders: ["Account Type", "Suggested Length", "Best Practice"],
      tableRows: [
        ["Everyday Accounts", "14–16 chars", "Mix uppercase, lowercase, digits, symbols"],
        ["Email & Cloud Storage", "16–20+ chars", "Always enable 2FA alongside strong passwords"],
        ["Password Manager Vault", "20+ chars", "Unique high-entropy passphrase or key"],
        ["Routers & Admin Panels", "16–24 chars", "Avoid predictable words or defaults"],
        ["Service Tokens / Keys", "24–32+ chars", "High randomness with no patterns"],
      ],
      faqs: [
        {
          q: "What is the recommended minimum password length?",
          a: "Security standards recommend at least 14 to 16 random characters mixing uppercase, lowercase, digits, and symbols. For email accounts and password manager master keys, aim for 20+ characters.",
        },
        {
          q: "Are generated passwords transmitted or logged?",
          a: "Never. All generation happens strictly inside your browser's local memory.",
        },
        {
          q: "Does length matter more than symbols?",
          a: "Adding extra characters increases combinations rapidly, making length one of the strongest contributors to password entropy.",
        },
        {
          q: "Why shouldn't I reuse the same password on multiple websites?",
          a: "If one service suffers a credential leak, attackers test those credentials elsewhere. Unique passwords isolate each account.",
        },
        {
          q: "Should I still enable two-factor authentication (2FA)?",
          a: "Yes. Combining a unique random password with 2FA significantly reduces account takeover risk.",
        },
      ],
    },
  },
  text: {
    de: {
      heading: "Textlänge, Wortanzahl & Lesezeit für SEO, Studium und Redaktion",
      intro:
        "Ob bei wissenschaftlichen Hausarbeiten mit strengen Zeichenvorgaben, Social-Media-Beiträgen mit Zeichenlimits oder SEO-optimierten Blogartikeln: Die genaue Kontrolle über Wortanzahl, Zeichen (mit und ohne Leerzeichen) sowie Satzstruktur spart wertvolle Zeit beim Redigieren.",
      howToTitle: "So nutzen Sie den Wort- und Zeichenzähler",
      howToSteps: [
        "Tippen oder fügen Sie Ihren Text direkt in das Eingabefeld ein.",
        "Prüfen Sie Wörter, Zeichen (inkl. und exkl. Leerzeichen), Sätze und geschätzte Lesezeit.",
        "Passen Sie Länge und Struktur Ihres Textes an Ihr Zielformat oder Limit an.",
      ],
      deepDiveHeading: "Klarheit, Rhythmus und Zielvorgaben im Blick behalten",
      deepDiveText:
        "Neben der reinen Wortzahl lohnt sich ein Blick auf die Satzlängen und die geschätzte Lesezeit. Sehr lange Verschachtelungen ermüden beim Lesen am Bildschirm, während klare Absätze und prägnante Formulierungen die Verständlichkeit deutlich erhöhen.",
      formulaTitle: "Wie wird die geschätzte Lesezeit berechnet?",
      formulaText:
        "Erwachsene lesen am Bildschirm durchschnittlich etwa 200 bis 225 Wörter pro Minute. Unser Rechner teilt die Gesamtanzahl der Wörter durch diesen Richtwert, damit Sie sofort sehen, wie lange Leser für Ihren Artikel oder Ihr Vortragsskript benötigen.",
      tableTitle: "Orientierungswerte für Texte und Formate",
      tableHeaders: ["Textformat", "Typischer Umfang", "Worauf es ankommt"],
      tableRows: [
        ["SEO Meta-Title", "ca. 50–60 Zeichen", "Wichtigstes Keyword früh platzieren"],
        ["SEO Meta-Description", "ca. 140–155 Zeichen", "Klare Nutzenaussage statt Keyword-Stuffing"],
        ["DIN-A4-Normseite", "ca. 250–300 Wörter", "30 Zeilen à 60 Anschläge (1.800 Zeichen)"],
        ["Kurzbeitrag / Blog-Intro", "ca. 150–400 Wörter", "Schneller Einstieg und klare Struktur"],
        ["Ausführlicher Ratgeber", "ca. 800–1.500+ Wörter", "Klare Zwischenüberschriften und Beispiele"],
      ],
      faqs: [
        {
          q: "Wie viele Wörter hat eine DIN-A4-Normseite?",
          a: "Eine klassische Normseite (30 Zeilen à 60 Anschläge = 1.800 Zeichen inkl. Leerzeichen) entspricht im Deutschen durchschnittlich etwa 250 bis 300 Wörtern.",
        },
        {
          q: "Was ist die optimale Länge für SEO-Meta-Beschreibungen?",
          a: "Meta-Titles sollten 50 bis 60 Zeichen nicht überschreiten, während Meta-Descriptions idealerweise zwischen 140 und 155 Zeichen inklusive Leerzeichen liegen.",
        },
        {
          q: "Warum wird zwischen Zeichen mit und ohne Leerzeichen unterschieden?",
          a: "Manche Vorgaben (z. B. bestimmte Formulare, Übersetzungsabrechnungen oder Normseiten) zählen Leerzeichen mit, andere bewerten nur sichtbare Schriftzeichen.",
        },
        {
          q: "Wie lange dauert ein gesprochener Vortrag mit 1.000 Wörtern?",
          a: "Beim ruhigen Sprechen liegt das Tempo meist bei rund 120 bis 150 Wörtern pro Minute – 1.000 Wörter entsprechen also etwa 7 bis 8 Minuten Vortragszeit.",
        },
        {
          q: "Werden eingegebene Texte auf einem Server gespeichert?",
          a: "Nein. Die Auswertung erfolgt direkt lokal im Browser Ihrer aktuellen Sitzung.",
        },
      ],
    },
    en: {
      heading: "Word Count, Character Limits & Reading Time for Writers & SEO",
      intro:
        "Whether you are drafting an academic essay with strict word limits, crafting social media copy, or optimizing a blog post for search engines, tracking exact word counts, characters (with and without spaces), and sentence density helps keep your writing sharp and focused.",
      howToTitle: "How to Check Text Length and Reading Time",
      howToSteps: [
        "Paste or type your draft directly into the word counter field.",
        "Review word count, character totals, sentence count, and reading time.",
        "Refine wording or paragraph pacing to match your target platform or limit.",
      ],
      deepDiveHeading: "Balancing Length Limits with Readability",
      deepDiveText:
        "Tracking word count alongside reading time and sentence structure helps catch wordiness early. Breaking dense blocks into scannable sections and clear sentences makes articles easier to read on both desktop and mobile screens.",
      formulaTitle: "How Estimated Reading Time Is Calculated",
      formulaText:
        "The average adult reads digital screen text at roughly 200 to 225 words per minute. Our counter divides your live word count by this benchmark to give an accurate reading duration for articles, newsletters, and speeches.",
      tableTitle: "Helpful Length Benchmarks",
      tableHeaders: ["Content Type", "Typical Range", "Key Focus"],
      tableRows: [
        ["SEO Title Tag", "~50–60 characters", "Lead with primary topic and brand clarity"],
        ["SEO Meta Description", "~145–155 characters", "Summarize value clearly for searchers"],
        ["Double-Spaced Page", "~250 words", "Common academic formatting baseline"],
        ["Short Article / Summary", "~200–600 words", "Concise points with clear headings"],
        ["In-Depth Guide", "~800–1,500+ words", "Structured sections with practical examples"],
      ],
      faqs: [
        {
          q: "How many words fit on a standard single-spaced page?",
          a: "A standard single-spaced page in 12pt Times New Roman or Arial holds roughly 450 to 500 words, while a double-spaced academic page holds around 250 words.",
        },
        {
          q: "What are the ideal character counts for SEO titles and descriptions?",
          a: "Keep SEO page titles under 60 characters and meta descriptions between 145 and 155 characters (including spaces) to prevent truncation in search results.",
        },
        {
          q: "Why check both character count with and without spaces?",
          a: "Different platforms, translation tools, and strict character limits count spaces differently, so checking both avoids unexpected cutoffs.",
        },
        {
          q: "How long does it take to read 600 words?",
          a: "At an average silent reading pace of roughly 200–225 words per minute, 600 words takes about 2.5 to 3 minutes.",
        },
        {
          q: "Is pasted text sent to a backend server?",
          a: "No. Counting runs locally in your browser session.",
        },
      ],
    },
  },
};

const TOOL_DIRECTORY = [
  {
    key: "kueche",
    deTitle: "Küchen-Rechner",
    enTitle: "Kitchen Converter",
    deDesc: "Cups, Gramm, Milliliter und °F/°C für Rezepte und Backen.",
    enDesc: "Cups, grams, milliliters, and °F/°C for recipes and baking.",
  },
  {
    key: "rem",
    deTitle: "Pixel in REM",
    enTitle: "Pixel to REM",
    deDesc: "CSS-Pixelwerte in skalierbare REM-Einheiten umrechnen.",
    enDesc: "Convert CSS pixel sizes into scalable REM values.",
  },
  {
    key: "format",
    deTitle: "Seitenverhältnis",
    enTitle: "Aspect Ratio",
    deDesc: "Bild- und Videoformate wie 16:9, 4:3 oder 9:16 berechnen.",
    enDesc: "Calculate proportional image and video dimensions like 16:9 or 9:16.",
  },
  {
    key: "prozent",
    deTitle: "Prozent & MwSt.",
    enTitle: "Percentage & VAT",
    deDesc: "Brutto, Netto, Mehrwertsteuer, Rabatte und Änderungen.",
    enDesc: "Gross, net, VAT, discounts, and percentage changes.",
  },
  {
    key: "passwort",
    deTitle: "Passwort-Generator",
    enTitle: "Password Generator",
    deDesc: "Zufällige Passwörter direkt im Browser erzeugen.",
    enDesc: "Generate random passwords locally in your browser.",
  },
  {
    key: "text",
    deTitle: "Wortzähler",
    enTitle: "Word Counter",
    deDesc: "Wörter, Zeichen und Lesezeit live analysieren.",
    enDesc: "Count words, characters, and reading time live.",
  },
];

export default function Home({ initialTab = "kueche" }) {
  const [tab, setTab] = useState(initialTab);
  const navigate = useNavigate();
  const { lang } = useI18n();
  const { isUnlocked } = useARG();
  const isDe = lang === "de";

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    if (TAB_ROUTES[nextTab]) {
      navigate(TAB_ROUTES[nextTab]);
    }
  };

  const currentMeta = TAB_META[tab]?.[lang] || TAB_META.kueche[lang];
  const currentArticle = TOOL_ARTICLES[tab]?.[lang] || TOOL_ARTICLES.kueche[lang];
  const canonicalUrl = `${SITE_ORIGIN}${TAB_ROUTES[tab] || "/"}`;

  useEffect(() => {
    document.title = currentMeta.title;

    const upsertMeta = (selector, attrName, attrValue, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    upsertMeta('meta[name="description"]', "name", "description", currentMeta.desc);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta('meta[property="og:title"]', "property", "og:title", currentMeta.title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", currentMeta.desc);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);
  }, [currentMeta, canonicalUrl]);

  const activeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: currentArticle.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="rise relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(activeFaqSchema),
        }}
      />

      <section className="pb-5 pt-6 sm:pb-6 sm:pt-10">
        <h1 className="font-heading text-[26px] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-[36px]">
          {currentMeta.h1}
        </h1>
        <p className="mt-2.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground sm:text-[15px]">
          {currentMeta.lead}
        </p>
      </section>

      <TabNav active={tab} onChange={handleTabChange} />

      <div key={tab} className="rise mt-4 sm:mt-5" role="tabpanel" id={`panel-${tab}`}>
        {tab === "kueche" && <KitchenConverter />}
        {tab === "rem" && <PixelRemConverter />}
        {tab === "format" && <AspectRatioCalculator />}
        {tab === "prozent" && <PercentageCalculator />}
        {tab === "passwort" && <PasswordGenerator />}
        {tab === "text" && <WordCounter />}
      </div>

      <article className="mt-12 border-t border-border pt-8 sm:mt-14">
        <div className="max-w-3xl space-y-6">
          <div>
            <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {currentArticle.heading}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">
              {currentArticle.intro}
            </p>
          </div>

          {currentArticle.howToSteps && (
            <div className="rounded-xl border border-border/70 bg-secondary/15 p-5">
              <h3 className="font-heading text-[14px] font-semibold text-foreground">
                {currentArticle.howToTitle}
              </h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-muted-foreground">
                {currentArticle.howToSteps.map((step, sIdx) => (
                  <li key={sIdx}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          <div className="rounded-xl border border-border/70 bg-secondary/30 p-5">
            <h3 className="font-heading text-[14px] font-semibold text-foreground">
              {currentArticle.formulaTitle}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              {currentArticle.formulaText}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[15px] font-semibold text-foreground">
              {currentArticle.deepDiveHeading}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              {currentArticle.deepDiveText}
            </p>
          </div>

          {currentArticle.tableRows && (
            <div className="overflow-x-auto rounded-xl border border-border/70">
              <div className="border-b border-border/60 bg-secondary/20 px-4 py-2.5">
                <h3 className="font-heading text-[13px] font-semibold text-foreground">
                  {currentArticle.tableTitle}
                </h3>
              </div>
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border/60 bg-secondary/10 text-muted-foreground">
                    {currentArticle.tableHeaders.map((header, idx) => (
                      <th key={idx} className="px-4 py-2.5 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {currentArticle.tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2.5 ${
                            cIdx === 0
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="pt-2">
            <h3 className="font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {isDe ? "Häufig gestellte Fragen (FAQ)" : "Frequently Asked Questions"}
            </h3>
            <div className="mt-4 space-y-4">
              {currentArticle.faqs.map((faq, idx) => (
                <div key={idx} className="border-b border-border/50 pb-4 last:border-none">
                  <h4 className="font-heading text-[14.5px] font-semibold text-foreground">
                    {faq.q}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="mt-10 border-t border-border/70 pt-7">
        <h2 className="font-heading text-sm font-semibold text-foreground">
          {isDe ? "Weitere Rechner & Werkzeuge auf Maßwerk" : "More Calculators & Tools on Maßwerk"}
        </h2>
        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_DIRECTORY.map((item) => {
            const active = item.key === tab;
            const to = TAB_ROUTES[item.key] || "/";
            return (
              <Link
                key={item.key}
                to={to}
                className={`block rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-foreground/40 bg-secondary/40"
                    : "border-border/70 bg-secondary/10 hover:bg-secondary/25"
                }`}
              >
                <div className="font-heading text-[13.5px] font-semibold text-foreground">
                  {isDe ? item.deTitle : item.enTitle}
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {isDe ? item.deDesc : item.enDesc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8 border-t border-border/60 pt-6 text-muted-foreground">
        <h2 className="font-heading text-xs font-semibold uppercase tracking-wider text-foreground">
          {isDe ? "Über Maßwerk" : "About Maßwerk"}
        </h2>
        <p className="mt-1.5 max-w-3xl text-xs leading-relaxed">
          {isDe
            ? "Maßwerk bietet präzise und kostenlose Werkzeuge für alltägliche Aufgaben in Küche, Webdesign, Finanzen und Redaktion. Alle Berechnungen laufen zu 100 % clientseitig in Ihrem Browser – ohne Tracking von Eingabedaten, ohne Registrierung und ohne Verzögerung."
            : "Maßwerk provides precise, free utilities for everyday tasks across baking, web design, finance, and writing. All calculations execute 100% client-side in your browser—with zero input tracking, no sign-up required, and instant results."}
        </p>
      </section>

      {isUnlocked && <SecretSanctuary />}
    </div>
  );
}
