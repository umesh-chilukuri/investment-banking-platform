export const DEAL_STAGES = [
  "PROSPECT",
  "UNDER_EVALUATION",
  "TERM_SHEET_SUBMITTED",
  "CLOSED",
  "LOST",
] as const;

export type DealStage = typeof DEAL_STAGES[number];
