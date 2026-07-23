import Groq from 'groq-sdk';
import type { Sentiment, RiskLevel, Versions } from './supabase/types';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export interface AnalysisResult {
  rewritten_text: string;
  sbi_situation: string;
  sbi_behavior: string;
  sbi_impact: string;
  sentiment: Sentiment;
  risk_level: RiskLevel;
  suggestions: string;
  versions: Versions;
}

const SYSTEM_PROMPT = `Sei un esperto di comunicazione aziendale. Ricevi un feedback grezzo scritto da un dipendente/manager su un collega. Devi restituire SOLO un oggetto JSON valido (nessun testo fuori dal JSON) con questa forma esatta:
{
  "rewritten_text": "versione professionale riscritta del feedback",
  "sbi_situation": "la situazione (Situation)",
  "sbi_behavior": "il comportamento osservato (Behavior)",
  "sbi_impact": "l'impatto generato (Impact)",
  "sentiment": "positivo" | "neutro" | "negativo",
  "risk_level": "basso" | "medio" | "alto",
  "suggestions": "suggerimenti di miglioramento per chi riceve il feedback",
  "versions": {
    "empatica": "versione con tono empatico",
    "assertiva": "versione con tono assertivo diretto",
    "manageriale": "versione con tono manageriale/formale",
    "peer": "versione con tono da collega a collega (peer-to-peer)"
  }
}
Tutti i testi in italiano, professionali, pronti da inviare.`;

export async function analyzeFeedback(rawInput: string): Promise<AnalysisResult> {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: rawInput },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.4,
  });

  const raw = completion.choices[0]?.message?.content ?? '{}';
  return JSON.parse(raw) as AnalysisResult;
}
