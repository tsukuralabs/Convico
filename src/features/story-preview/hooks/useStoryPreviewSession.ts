import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getPlayableStories } from '../../stories/data/storiesData';
import { getDemoScenarioByStoryId } from '../data/conversationsData';
import { getCharacterById } from '../../characters/data/charactersData';
import { getGenreBySlug } from '../../stories/data/genresData';
import {
  createUserChatMessage,
  getInitialDemoMessages,
  resolveUserMessage,
} from '../services/storyEngineService';
import { useDemoProgress } from './useDemoProgress';
import type { ChatMessage } from '../types/storyPreview.types';

export function useStoryPreviewSession(selectedStoryId: string) {
  const playableStories = useMemo(() => getPlayableStories(), []);
  const { savedSession, persistSession } = useDemoProgress();

  const activeStory =
    playableStories.find((s) => s.id === selectedStoryId) ?? playableStories[0];
  const scenario = getDemoScenarioByStoryId(activeStory.id);
  const character = scenario ? getCharacterById(scenario.characterId) : undefined;
  const genre = getGenreBySlug(activeStory.primaryGenre);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [turnIndex, setTurnIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [draft, setDraft] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoadingScene, setIsLoadingScene] = useState(false);

  const replyTimerRef = useRef<number | null>(null);
  const savedSessionRef = useRef(savedSession);
  savedSessionRef.current = savedSession;

  const clearPendingReply = useCallback(() => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!scenario) return;
    clearPendingReply();

    setInputError(null);
    setDraft('');
    setIsTyping(false);

    const existing = savedSessionRef.current;
    if (
      existing &&
      existing.storyId === activeStory.id &&
      existing.messages.length > 0
    ) {
      setMessages(existing.messages);
      setTurnIndex(existing.turnIndex);
      setCompleted(existing.completed);
      setIsLoadingScene(false);
      return;
    }

    setIsLoadingScene(true);
    const loadTimer = window.setTimeout(() => {
      setMessages(getInitialDemoMessages(scenario));
      setTurnIndex(0);
      setCompleted(false);
      setIsLoadingScene(false);
    }, 120);

    return () => window.clearTimeout(loadTimer);
  }, [activeStory.id, scenario, clearPendingReply]);

  useEffect(() => {
    return () => clearPendingReply();
  }, [clearPendingReply]);

  const handleRestart = useCallback(() => {
    if (!scenario) return;
    clearPendingReply();
    setMessages(getInitialDemoMessages(scenario));
    setTurnIndex(0);
    setCompleted(false);
    setIsTyping(false);
    setDraft('');
    setInputError(null);
    if (savedSessionRef.current?.storyId === activeStory.id) {
      persistSession(null);
    }
  }, [activeStory.id, scenario, clearPendingReply, persistSession]);

  const sendReply = useCallback(
    (text: string) => {
      if (!scenario) return;
      const cleaned = text.trim();
      if (!cleaned) {
        setInputError('Write a reply or tap a suggestion.');
        return;
      }
      if (isTyping || completed || isLoadingScene) return;

      setInputError(null);
      setDraft('');

      const userMsg = createUserChatMessage(cleaned);
      const nextThread = [...messages, userMsg];
      setMessages(nextThread);
      setIsTyping(true);

      replyTimerRef.current = window.setTimeout(() => {
        const response = resolveUserMessage(activeStory.id, cleaned, turnIndex);
        const updated = [...nextThread, ...response.messages];
        setMessages(updated);
        setTurnIndex(response.nextTurnIndex);
        setCompleted(response.completed);
        setIsTyping(false);

        persistSession({
          storyId: activeStory.id,
          storySlug: activeStory.slug,
          storyTitle: activeStory.title,
          characterName: scenario.characterName,
          messages: updated,
          turnIndex: response.nextTurnIndex,
          completed: response.completed,
          updatedAt: new Date().toISOString(),
        });
      }, 580);
    },
    [
      activeStory.id,
      activeStory.slug,
      activeStory.title,
      scenario,
      messages,
      turnIndex,
      completed,
      isTyping,
      isLoadingScene,
      persistSession,
    ]
  );

  const suggestions =
    scenario && !completed && scenario.suggestedPromptsByTurn[turnIndex]
      ? scenario.suggestedPromptsByTurn[turnIndex]
      : [];

  const turnsUsed = scenario ? Math.min(turnIndex, scenario.maxInteractiveTurns) : 0;

  return {
    playableStories,
    activeStory,
    scenario,
    character,
    genre,
    messages,
    completed,
    draft,
    setDraft,
    inputError,
    setInputError,
    isTyping,
    isLoadingScene,
    suggestions,
    turnsUsed,
    handleRestart,
    sendReply,
  };
}
