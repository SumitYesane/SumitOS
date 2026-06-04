export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: number;
  question: string;
  category: string;
  difficulty: Difficulty;
  short_answer: string;
  medium_answer: string;
  deep_answer: string;
  follow_up_questions: string[];
  keywords: string[];
  topic?: string | null;
  embedding_hint?: string | null;
  usage_count: number;
  last_confidence?: number | null;
}

export interface AskResponse {
  matched_question: string;
  category: string;
  confidence: number;
  short_answer: string;
  medium_answer: string;
  deep_answer: string;
  follow_up_questions: string[];
  suggestions: Array<{
    id: number;
    question: string;
    category: string;
    confidence: number;
  }>;
}
