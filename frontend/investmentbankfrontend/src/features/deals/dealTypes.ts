export type DealStage =
  | "PROSPECT"
  | "UNDEREVALUATION"
  | "TERMSHEETSUBMITTED"
  | "CLOSED"
  | "LOST";

export interface DealNote {
  userId: string;
  note: string;
  timestamp: string;
  username?: string; // Added for display purposes
}

export interface Deal {
  id: string;
  clientName: string;
  dealType: string;
  sector: string;
  summary: string;
  currentStage: DealStage;
  dealValue?: number; // ADMIN only
  notes?: DealNote[];
  createdBy?: string;
  assignedTo?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDealRequest {
  clientName: string;
  dealType: string;
  sector: string;
  summary?: string; // Optional
}

export interface UpdateDealRequest {
  clientName?: string;
  dealType?: string;
  sector?: string;
  summary?: string;
}

export interface AddNoteRequest {
  note: string;
}
