import { getDemoScenarioByStoryId } from '../data/conversationsData';
import type { ChatMessage, DemoScenario } from '../types/storyPreview.types';

/**
 * Modular conversation engine abstraction for the Convico web prototype.
 * Currently backed by local scripted scenarios and keyword matching so a real
 * backend or storytelling API can replace these methods without changing UI code.
 */
export interface StoryEngineResponse {
  messages: ChatMessage[];
  nextTurnIndex: number;
  completed: boolean;
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createMessage(
  sender: ChatMessage['sender'],
  text: string,
  senderName?: string
): ChatMessage {
  return {
    id: `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender,
    senderName,
    text,
    timestamp: nowTimeLabel(),
  };
}

export function getInitialDemoMessages(scenario: DemoScenario): ChatMessage[] {
  return [
    createMessage('narrator', scenario.openingNarration),
    createMessage('character', scenario.openingCharacterMessage, scenario.characterName),
  ];
}

export function resolveUserMessage(
  storyId: string,
  userText: string,
  currentTurnIndex: number
): StoryEngineResponse {
  const scenario = getDemoScenarioByStoryId(storyId);
  if (!scenario) {
    return {
      messages: [
        createMessage(
          'narrator',
          'This sample story preview is unavailable right now. Please select another story.'
        ),
      ],
      nextTurnIndex: currentTurnIndex,
      completed: true,
    };
  }

  const normalized = userText.toLowerCase();
  const turnConfig = scenario.turnResponses[currentTurnIndex];
  const outgoing: ChatMessage[] = [];

  if (!turnConfig) {
    outgoing.push(createMessage('narrator', scenario.closingNarration));
    outgoing.push(
      createMessage('character', scenario.closingCharacterLine, scenario.characterName)
    );
    return {
      messages: outgoing,
      nextTurnIndex: scenario.maxInteractiveTurns,
      completed: true,
    };
  }

  if (turnConfig.narration) {
    outgoing.push(createMessage('narrator', turnConfig.narration));
  }

  const matchedRule = turnConfig.keywordRules?.find((rule) =>
    rule.keywords.some((kw) => normalized.includes(kw))
  );

  if (matchedRule?.narration) {
    outgoing.push(createMessage('narrator', matchedRule.narration));
  }

  const replyText = matchedRule ? matchedRule.reply : turnConfig.defaultReply;
  outgoing.push(createMessage('character', replyText, scenario.characterName));

  const nextTurn = currentTurnIndex + 1;
  const isCompleted = nextTurn >= scenario.maxInteractiveTurns;

  if (isCompleted) {
    outgoing.push(createMessage('narrator', scenario.closingNarration));
    outgoing.push(
      createMessage('character', scenario.closingCharacterLine, scenario.characterName)
    );
  }

  return {
    messages: outgoing,
    nextTurnIndex: nextTurn,
    completed: isCompleted,
  };
}

export function createUserChatMessage(text: string): ChatMessage {
  return createMessage('user', text.trim(), 'You');
}
