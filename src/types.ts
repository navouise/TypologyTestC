/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CognitiveFunction = 'Ni' | 'Ne' | 'Si' | 'Se' | 'Fi' | 'Fe' | 'Ti' | 'Te';

export type MBTIType =
  | 'INTJ' | 'INFJ' | 'ENTJ' | 'ENFJ'
  | 'INTP' | 'INFP' | 'ENTP' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

export type EnneagramType = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

export type Instinct = 'sp' | 'sx' | 'so';

export type BigFiveTrait = 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism';

export type Temperament = 'melancholic' | 'phlegmatic' | 'choleric' | 'sanguine';

export type SocionicsType =
  | 'LII' | 'ILE' | 'ESE' | 'SEI'  // Alpha
  | 'EIE' | 'LSI' | 'SLE' | 'IEI'  // Beta
  | 'LIE' | 'ESI' | 'SEE' | 'ILI'  // Gamma
  | 'LSE' | 'EII' | 'IEE' | 'SLI'; // Delta

export type PsycheDimension = 'volition' | 'emotion' | 'logic' | 'physics';

export type MoralAlignment =
  | 'Lawful Good' | 'Neutral Good' | 'Chaotic Good'
  | 'Lawful Neutral' | 'True Neutral' | 'Chaotic Neutral'
  | 'Lawful Evil' | 'Neutral Evil' | 'Chaotic Evil';

export interface ScoreMap {
  functions: { [key in CognitiveFunction]: number };
  enneagram: { [key in EnneagramType]: number };
  instincts: { [key in Instinct]: number };
  bigFive: { [key in BigFiveTrait]: number };
  temperament: { [key in Temperament]: number };
  psyche: { [key in PsycheDimension]: number };
  moral: {
    lawful: number;
    chaotic: number;
    good: number;
    evil: number;
  };
  stress: number;
  bias: number; // ideal self-image answer bias indicator
}

export interface AnswerOption {
  text: string;
  primarySignal: string;
  antiTieSignal?: string;
  interpretationTag?: string; // Indonesian explanation of what this choice signifies
  evidenceText?: string;     // Contextual evidence shown in final results
  possibleBias?: string;    // If this indicates "ideal self-image" bias
  stressClue?: string;      // If this indicates acting under high stress
  scores: {
    functions?: Partial<{ [key in CognitiveFunction]: number }>;
    enneagram?: Partial<{ [key in EnneagramType]: number }>;
    instincts?: Partial<{ [key in Instinct]: number }>;
    bigFive?: Partial<{ [key in BigFiveTrait]: number }>;
    temperament?: Partial<{ [key in Temperament]: number }>;
    psyche?: Partial<{ [key in PsycheDimension]: number }>;
    moral?: Partial<{ lawful?: number; chaotic?: number; good?: number; evil?: number }>;
    stress?: number;
    bias?: number;
  };
}

export interface Question {
  id: string;
  target: string; // Dimension tested
  tieBreakerFor?: MBTIType[];
  contextType?: string; // e.g., 'Keluarga', 'Pekerjaan', 'Sendiri'
  memoryAnchor: string; // The situation context anchor (e.g., 'Saat disindir keluarga')
  pressureType?: string; // The psychological pressure (e.g., 'Takut dianggap salah')
  text: string;
  reminder?: string;
  options: AnswerOption[];
}

export interface UserAnswer {
  questionId: string;
  selectedOptionIndex: number; // -1 if skipped
}

export interface MBTIMatch {
  type: MBTIType;
  score: number;
  uniquenessBonus: number;
  fitReason: string;
  conflictReason: string;
  ambiguousPoints: string[];
}

export interface TestResult {
  // MBTI
  topMBTI: MBTIType;
  confidence: number;
  functionRanking: { name: CognitiveFunction; score: number; label: string; activeInStack: boolean }[];
  mbtiMatches: MBTIMatch[]; // Top 3
  
  // Enneagram
  topEnneagram: EnneagramType;
  wing: string;
  instinctualStacking: string; // e.g., sp/so
  tritype: string; // e.g., 459 atau 145
  enneagramRanking: { type: EnneagramType; score: number }[];
  
  // Big Five
  bigFive: { [key in BigFiveTrait]: { score: number; level: 'Rendah' | 'Sedang' | 'Tinggi'; description: string } };
  
  // Custom Typologies
  temperament: { primary: Temperament; secondary: Temperament; scores: { [key in Temperament]: number } };
  socionics: SocionicsType;
  attitudinalPsyche: string; // e.g., LVEF
  moralAlignment: MoralAlignment;
  
  // Stress and Bias
  stressLevel: 'Rendah' | 'Sedang' | 'Tinggi';
  biasLevel: 'Rendah' | 'Sedang' | 'Tinggi';
  biasDescription: string;
  stressDescription: string;
  
  // Custom Indonesian descriptive arrays
  evidences: string[];
  strengths: string[];
  weaknesses: string[];
  growthAdvice: string[];
}
