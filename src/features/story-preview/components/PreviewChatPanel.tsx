import { useEffect, useRef, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Loader2, RotateCcw } from 'lucide-react';
import type { Character } from '../../characters/types/character.types';
import type { ChatMessage, DemoScenario } from '../types/storyPreview.types';

interface PreviewChatPanelProps {
  storyTitle: string;
  scenario: DemoScenario;
  character?: Character;
  messages: ChatMessage[];
  turnsUsed: number;
  completed: boolean;
  isTyping: boolean;
  isLoadingScene: boolean;
  suggestions: string[];
  draft: string;
  onDraftChange: (value: string) => void;
  inputError: string | null;
  onClearError: () => void;
  onSendReply: (text: string) => void;
  onRestart: () => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function PreviewChatPanel({
  storyTitle,
  scenario,
  character,
  messages,
  turnsUsed,
  completed,
  isTyping,
  isLoadingScene,
  suggestions,
  draft,
  onDraftChange,
  inputError,
  onClearError,
  onSendReply,
  onRestart,
  onOpenAppModal,
}: PreviewChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSendReply(draft);
  };

  return (
    <div className="flex flex-col lg:col-span-5 lg:h-[580px] lg:justify-between">
      {/* Hairline character header */}
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.14] pb-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/35 font-display text-sm font-semibold text-white backdrop-blur-md">
            {character?.initials ?? scenario.characterName.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-white">
              {scenario.characterName}
            </p>
            <p className="truncate text-xs text-white/60">
              {scenario.characterRole} · Simulated preview
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <div
            className="flex items-center gap-2"
            aria-label={`Turn ${turnsUsed} of ${scenario.maxInteractiveTurns}`}
          >
            {Array.from({ length: scenario.maxInteractiveTurns }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition-colors ${i < turnsUsed ? 'bg-white' : 'bg-white/40'
                  }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={onRestart}
            title="Restart conversation"
            aria-label="Restart conversation"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable messages */}
      <div
        ref={scrollRef}
        className="my-5 max-h-[300px] flex-1 space-y-5 overflow-y-auto pr-1 lg:max-h-none"
        aria-live="polite"
      >
        {isLoadingScene ? (
          <div className="flex h-36 items-center justify-center gap-2 text-xs text-white/60">
            <Loader2 className="h-4 w-4 animate-spin text-white" />
            Opening scene…
          </div>
        ) : (
          <>
            {messages.map((msg) => {
              if (msg.sender === 'narrator') {
                return (
                  <p
                    key={msg.id}
                    className="font-display animate-msg-enter text-[19px] font-normal italic leading-[1.55] text-white/75"
                  >
                    {msg.text}
                  </p>
                );
              }

              if (msg.sender === 'user') {
                return (
                  <div
                    key={msg.id}
                    className="animate-msg-enter ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-[#0B0E14] shadow-lg"
                  >
                    <p className="text-[13.5px] font-medium leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className="animate-msg-enter rounded-2xl border border-white/[0.1] bg-[#161E29]/78 px-5 py-4 text-white/95 shadow-xl backdrop-blur-md"
                >
                  <p className="font-display text-[19.5px] font-normal leading-[1.5]">
                    {msg.text}
                  </p>
                </div>
              );
            })}

            {isTyping && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#161E29]/78 px-4 py-2.5 backdrop-blur-md">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/80" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/80" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/80" />
              </div>
            )}
          </>
        )}
      </div>

      {/* Vertically stacked frosted suggestion pills + pill input */}
      <div className="mt-auto">
        {completed ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-md sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                Continue with {scenario.characterName}
              </p>
              <p className="mt-0.5 text-xs text-white/65">
                End of simulated 3-turn preview.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenAppModal(
                    `Continue “${storyTitle}” with ${scenario.characterName} in the Convico mobile app.`
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-white/90"
              >
                Get App
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white hover:border-white/50"
              >
                Replay
              </button>
            </div>
          </div>
        ) : (
          <>
            {suggestions.length > 0 && (
              <div className="mb-4 flex flex-col items-start gap-2">
                {suggestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isTyping || isLoadingScene}
                    onClick={() => onSendReply(prompt)}
                    className="w-fit max-w-full cursor-pointer rounded-full border border-white/[0.15] bg-black/30 px-4 py-2 text-left text-[13px] text-white/90 backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/12 hover:text-white disabled:opacity-40"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 rounded-full border border-white/[0.2] bg-white/[0.04] p-2 pl-5 backdrop-blur-md transition-colors focus-within:border-white/45 focus-within:bg-white/[0.07]"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => {
                  onDraftChange(e.target.value);
                  if (inputError) onClearError();
                }}
                disabled={isTyping || isLoadingScene}
                placeholder={`Reply to ${scenario.characterName}…`}
                aria-label={`Reply to ${scenario.characterName}`}
                className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-white/50 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isTyping || isLoadingScene}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#0B0E14] shadow-md transition-transform hover:scale-105 disabled:opacity-40"
              >
                <ArrowUp className="h-4 w-4 stroke-[2.25]" />
              </button>
            </form>

            {inputError && (
              <p role="alert" className="mt-2 pl-4 text-xs text-[#D4B8FF]">
                {inputError}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
