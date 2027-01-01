export interface ChatMessage {
  id: string;
  sender: 'narrator' | 'character' | 'user';
  senderName?: string;
  text: string;
  timestamp: string;
}

export interface DemoTurnRule {
  keywords: string[];
  reply: string;
  narration?: string;
}

export interface DemoScenario {
  storyId: string;
  characterId: string;
  characterName: string;
  characterRole: string;
  characterPortrait: string;
  sceneTitle: string;
  settingLine: string;
  openingNarration: string;
  openingCharacterMessage: string;
  suggestedPromptsByTurn: string[][];
  turnResponses: Array<{
    narration?: string;
    defaultReply: string;
    keywordRules?: DemoTurnRule[];
  }>;
  closingNarration: string;
  closingCharacterLine: string;
  appContinuationNote: string;
  maxInteractiveTurns: number;
}

export interface DemoSessionState {
  storyId: string;
  storySlug: string;
  storyTitle: string;
  characterName: string;
  messages: ChatMessage[];
  turnIndex: number;
  completed: boolean;
  updatedAt: string;
}
