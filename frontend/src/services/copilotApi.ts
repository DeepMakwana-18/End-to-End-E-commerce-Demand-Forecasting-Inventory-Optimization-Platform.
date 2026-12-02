/**
 * Copilot API service — typed client for the AI Supply Chain Analyst.
 *
 * Uses the shared Axios instance from api.ts so JWT auth and
 * token refresh are handled automatically.
 */

import api from '@/services/api';

// ── Types ──────────────────────────────────────────────────────────

export type CopilotIntent =
  | 'executive_summary'
  | 'forecast'
  | 'forecast_explain'
  | 'anomaly'
  | 'alert'
  | 'inventory'
  | 'scenario'
  | 'unknown';

export interface CopilotMessage {
  message: string;
  context?: Record<string, unknown>;
}

export interface CopilotResponse {
  intent: CopilotIntent;
  response: string;
  data?: Record<string, unknown> | null;
  suggested_followups: string[];
  confidence: number;
}

export interface StarterPrompt {
  category: string;
  label: string;
  prompt: string;
  icon: string;
}

export interface PromptsResponse {
  prompts: StarterPrompt[];
}

// ── API methods ────────────────────────────────────────────────────

export const copilotApi = {
  /**
   * Send a message to the AI Analyst and receive a structured response.
   */
  chat: async (request: CopilotMessage): Promise<CopilotResponse> => {
    const { data } = await api.post<CopilotResponse>('/copilot/chat', request, {
      timeout: 15000,
    });
    return data;
  },

  /**
   * Fetch suggested starter prompts for the copilot UI.
   */
  getPrompts: async (): Promise<PromptsResponse> => {
    const { data } = await api.get<PromptsResponse>('/copilot/prompts');
    return data;
  },
};
