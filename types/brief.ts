export interface ConfirmedItem {
  requirement: string;
  category: "Deliverable" | "Feature" | "Timeline" | "Budget" | "Responsibility" | "Constraint";
  exactQuote: string;
}

export interface UnclearItem {
  termOrPhrase: string;
  exactQuote: string;
  whyUnclear: string;
  clarificationNeeded: string;
}

export interface MissingItem {
  topic: string;
  whyImportant: string;
}

export interface DeliverableItem {
  id: string;
  task: string;
  status: "Confirmed" | "To be confirmed";
  exactQuote?: string;
}

export interface ClientQuestion {
  priority: "High" | "Medium" | "Low";
  question: string;
  relatedTo: string;
}

export interface BriefAnalysis {
  confirmed: ConfirmedItem[];
  unclear: UnclearItem[];
  missing: MissingItem[];
  draftBrief: {
    projectSummary: string;
    confirmedScope: string;
    timeline: string;
    budget: string;
    contentOwnership: string;
    definitionOfDone: string;
  };
  deliverablesChecklist: DeliverableItem[];
  clientQuestions: ClientQuestion[];
}
