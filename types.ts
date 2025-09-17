export interface ApiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

export interface HistoryItem {
  id: string;
  prompt: string;
  parts: ApiPart[];
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
}
