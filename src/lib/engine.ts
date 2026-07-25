import OpenAI from "openai";
import { ACADEMIC_DICTIONARY } from "./dictionary";

export type EngineGlossaryTerm = {
  termFr: string;
  termAr: string;
  termEn: string;
  definitionFr: string;
  definitionAr: string;
  definitionEn: string;
};

export type EngineQuizQuestion = {
  questionAr: string;
  questionFr: string;
  questionEn: string;
  options: { ar: string[]; fr: string[]; en: string[] };
  correctIndex: number;
};

export type EngineResult = {
  cleanedText: string;
  summaryAr: string;
  summaryFr: string;
  summaryEn: string;
  glossary: EngineGlossaryTerm[];
  quiz: EngineQuizQuestion[];
  engine: "ai" | "fallback";
};

function getOpenAiClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

const SYSTEM_PROMPT = `Tu es "Fahemni", un assistant pédagogique expert qui aide des étudiants algériens à comprendre des cours universitaires scientifiques rédigés en français ou en anglais, alors qu'ils ont étudié au lycée en arabe.
A partir du texte brut d'un cours (qui peut provenir d'un OCR imparfait), tu dois produire un JSON strict avec cette forme exacte:
{
  "cleanedText": "texte du cours nettoyé, reformaté et structuré en paragraphes clairs, dans la langue d'origine du texte",
  "summaryAr": "résumé concis du cours en arabe standard, 4-8 phrases",
  "summaryFr": "résumé concis du cours en français, 4-8 phrases",
  "summaryEn": "résumé concis du cours en anglais, 4-8 phrases",
  "glossary": [
    {"termFr": "...", "termAr": "...", "termEn": "...", "definitionFr": "...", "definitionAr": "...", "definitionEn": "..."}
  ],
  "quiz": [
    {
      "questionAr": "...", "questionFr": "...", "questionEn": "...",
      "options": {"ar": ["...","...","...","..."], "fr": ["...","...","...","..."], "en": ["...","...","...","..."]},
      "correctIndex": 0
    }
  ]
}
Règles importantes:
- Extrais entre 6 et 14 termes techniques/scientifiques réellement présents ou impliqués par le cours pour le glossaire, avec des définitions courtes et pédagogiques (une phrase chacune) dans les 3 langues.
- Génère entre 4 et 6 questions à choix multiples (4 options chacune) qui testent la compréhension du cours, cohérentes dans les 3 langues (même question et même bonne réponse, juste traduite).
- Corrige les fautes d'OCR évidentes dans cleanedText sans changer le sens.
- Réponds UNIQUEMENT avec le JSON, sans texte autour, sans markdown.`;

export async function processDocumentWithEngine(
  rawText: string,
  sourceLocale: string
): Promise<EngineResult> {
  const client = getOpenAiClient();

  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Langue d'origine indiquée: ${sourceLocale}. Voici le texte du cours à traiter:\n\n${rawText.slice(0, 12000)}`,
          },
        ],
        temperature: 0.4,
        response_format: { type: "json_object" },
      });

      const content = completion.choices[0]?.message?.content;
      if (content) {
        const parsed = JSON.parse(content);
        if (parsed.cleanedText && Array.isArray(parsed.glossary)) {
          return {
            cleanedText: parsed.cleanedText,
            summaryAr: parsed.summaryAr || "",
            summaryFr: parsed.summaryFr || "",
            summaryEn: parsed.summaryEn || "",
            glossary: parsed.glossary,
            quiz: Array.isArray(parsed.quiz) ? parsed.quiz : [],
            engine: "ai",
          };
        }
      }
    } catch (err) {
      console.error("AI engine failed, falling back to offline engine:", err);
    }
  }

  return fallbackEngine(rawText);
}

// --- Offline / fallback engine ---------------------------------------
// Works without any external API key: cleans whitespace, detects known
// academic terms from the built-in dictionary, and builds a simple quiz
// out of fill-in-the-blank sentences using the detected terms.

function cleanWhitespace(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .join("\n");
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\n/g, " ")
    .split(/(?<=[.!؟?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
}

function fallbackEngine(rawText: string): EngineResult {
  const cleanedText = cleanWhitespace(rawText);
  const lowerText = cleanedText.toLowerCase();

  const foundTerms = ACADEMIC_DICTIONARY.filter((entry) =>
    lowerText.includes(entry.fr.toLowerCase())
  ).slice(0, 12);

  const glossary: EngineGlossaryTerm[] = foundTerms.map((entry) => ({
    termFr: entry.fr,
    termAr: entry.ar,
    termEn: entry.en,
    definitionFr: entry.defFr,
    definitionAr: entry.defAr,
    definitionEn: entry.defEn,
  }));

  const sentences = splitSentences(cleanedText);
  const summarySource = sentences.slice(0, 6).join(" ") || cleanedText.slice(0, 400);

  const summaryFr = summarySource || "Résumé indisponible en mode démo (pas de clé IA configurée).";
  const summaryAr =
    "ملخص تلقائي (وضع تجريبي بدون مفتاح ذكاء اصطناعي): " +
    (foundTerms.length > 0
      ? `تم رصد المصطلحات التالية في هذا الدرس: ${foundTerms.map((t) => t.ar).join("، ")}.`
      : "لم يتم رصد مصطلحات علمية معروفة، يرجى تفعيل محرك الذكاء الاصطناعي للحصول على ملخص كامل.");
  const summaryEn =
    "Automatic summary (demo mode, no AI key configured): " +
    (foundTerms.length > 0
      ? `The following terms were detected in this lecture: ${foundTerms.map((t) => t.en).join(", ")}.`
      : "No known scientific terms detected, enable the AI engine for a full summary.");

  // Build a very simple fill-in-the-blank quiz from detected terms.
  const quiz: EngineQuizQuestion[] = foundTerms.slice(0, 5).map((entry, idx) => {
    const distractors = ACADEMIC_DICTIONARY.filter((e) => e.fr !== entry.fr)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const optionsFr = shuffleWithCorrect(entry.fr, distractors.map((d) => d.fr));
    const optionsAr = optionsFr.map((f) =>
      f === entry.fr ? entry.ar : ACADEMIC_DICTIONARY.find((d) => d.fr === f)?.ar || f
    );
    const optionsEn = optionsFr.map((f) =>
      f === entry.fr ? entry.en : ACADEMIC_DICTIONARY.find((d) => d.fr === f)?.en || f
    );
    const correctIndex = optionsFr.indexOf(entry.fr);

    return {
      questionFr: `Quel terme correspond à cette définition : "${entry.defFr}" ?`,
      questionAr: `أي مصطلح يتوافق مع هذا التعريف: "${entry.defAr}"؟`,
      questionEn: `Which term matches this definition: "${entry.defEn}"?`,
      options: { fr: optionsFr, ar: optionsAr, en: optionsEn },
      correctIndex: correctIndex === -1 ? 0 : correctIndex,
    };
  });

  return {
    cleanedText,
    summaryAr,
    summaryFr,
    summaryEn,
    glossary,
    quiz,
    engine: "fallback",
  };
}

function shuffleWithCorrect(correct: string, distractors: string[]): string[] {
  const arr = [correct, ...distractors];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
