import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, RotateCcw, Loader2, MoreHorizontal } from 'lucide-react';
import { getPlayableStories } from '../../data/stories';
import { getDemoScenarioByStoryId } from '../../data/conversations';
import { getCharacterById } from '../../data/characters';
import { getGenreBySlug } from '../../data/genres';
import {
  createUserChatMessage,
  getInitialDemoMessages,
  resolveUserMessage,
} from '../../services/storyEngine';
import { useDemoProgress } from '../../hooks/useDemoProgress';
import type { ChatMessage } from '../../types/story';

interface StoryPreviewSectionProps {
  selectedStoryId: string;
  onSelectStoryId: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

/**
 * Full-bleed atmospheric interactive story stage matching the reference layout:
 * full-bleed artwork fading into a dark chat veil on the right, floating
 * story details bottom-left, top-right character pills, stacked suggestion
 * chips, and frosted pill composer with circular white send arrow.
 */
export default function StoryPreviewSection({
  selectedStoryId,
  onSelectStoryId,
  onOpenAppModal,
}: StoryPreviewSectionProps) {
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
  const [showAllCharacters, setShowAllCharacters] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!scenario) return;
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }

    setInputError(null);
    setDraft('');
    setIsTyping(false);

    if (
      savedSession &&
      savedSession.storyId === activeStory.id &&
      savedSession.messages.length > 0
    ) {
      setMessages(savedSession.messages);
      setTurnIndex(savedSession.turnIndex);
      setCompleted(savedSession.completed);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStory.id]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  if (!scenario) return null;

  const visibleStories = showAllCharacters
    ? playableStories
    : playableStories.slice(0, 5);
  const hasOverflow = playableStories.length > 5;

  const suggestions =
    !completed && scenario.suggestedPromptsByTurn[turnIndex]
      ? scenario.suggestedPromptsByTurn[turnIndex]
      : [];

  const turnsUsed = Math.min(turnIndex, scenario.maxInteractiveTurns);

  const handleRestart = () => {
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setMessages(getInitialDemoMessages(scenario));
    setTurnIndex(0);
    setCompleted(false);
    setIsTyping(false);
    setDraft('');
    setInputError(null);
    if (savedSession?.storyId === activeStory.id) {
      persistSession(null);
    }
  };

  const sendReply = (text: string) => {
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
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendReply(draft);
  };

  return (
    <section
      id="enter-story"
      className="relative my-8 min-h-[680px] w-full overflow-hidden border-y border-white/[0.08] bg-[#070A10] sm:min-h-[720px] lg:min-h-[760px]"
    >
      {/* Full-bleed atmospheric story illustration */}
      {playableStories.map((story) => (
        <img
          key={story.id}
          src={story.coverImage}
          alt={story.id === activeStory.id ? story.title : ''}
          aria-hidden={story.id !== activeStory.id}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[28%_28%] transition-opacity duration-500 ${story.id === activeStory.id ? 'opacity-100' : 'opacity-0'
            }`}
        />
      ))}

      {/* Soft cinematic scrims: clear artwork on left, deep twilight veil on right */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,10,16,0.06) 0%, rgba(7,10,16,0.18) 38%, rgba(8,12,20,0.78) 60%, rgba(8,12,20,0.92) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(7,9,14,0.92) 0%, rgba(7,9,14,0.34) 36%, rgba(7,9,14,0.12) 65%, rgba(7,9,14,0.45) 100%)',
        }}
      />

      {/* Mobile vertical veil so chat stays readable on narrow screens */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(7,10,16,0.35) 0%, rgba(7,10,16,0.82) 48%, rgba(7,10,16,0.96) 100%)',
        }}
      />

      {/* Stage container */}
      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-between px-5 py-7 sm:min-h-[720px] sm:px-8 sm:py-9 lg:min-h-[760px] lg:px-12 lg:py-10">
        {/* Top row: floating character switcher pills on right */}
        <div className="flex items-center justify-end">
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-end md:overflow-visible md:pb-0"
            role="tablist"
            aria-label="Choose a character"
          >
            {visibleStories.map((story) => {
              const s = getDemoScenarioByStoryId(story.id);
              const active = story.id === activeStory.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectStoryId(story.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 text-xs font-medium backdrop-blur-md transition-all ${active
                    ? 'border-white bg-white text-[#0B0E14] shadow-lg'
                    : 'border-white/15 bg-black/35 text-white/90 hover:border-white/35 hover:bg-black/55 hover:text-white'
                    }`}
                >
                  <img
                    src={story.coverImage}
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 rounded-full object-cover"
                  />
                  <span>{s?.characterName ?? story.title}</span>
                </button>
              );
            })}

            {hasOverflow && (
              <button
                type="button"
                onClick={() => setShowAllCharacters((prev) => !prev)}
                aria-label={showAllCharacters ? 'Show fewer characters' : 'Show more characters'}
                title={showAllCharacters ? 'Show fewer' : 'More characters'}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/35 text-white/80 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Main 2-column open stage */}
        <div className="mt-10 grid flex-1 items-end gap-10 lg:mt-6 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Story metadata & headline floating cleanly in lower-left */}
          <div className="flex flex-col justify-end lg:col-span-7 lg:self-end lg:pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: genre?.accentHex ?? '#F0B26A' }}
                aria-hidden="true"
              />
              <span>{genre?.name ?? activeStory.primaryGenre}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/75">{scenario.sceneTitle}</span>
            </div>

            <h2 className="font-display mt-3 max-w-xl text-4xl font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-5xl lg:text-[54px]">
              {activeStory.title}
            </h2>

            <p className="mt-3.5 max-w-md text-[14.5px] leading-relaxed text-white/78">
              {activeStory.shortDescription}
            </p>

            <div className="mt-5">
              <Link
                to={`/stories/${activeStory.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F0B26A]"
              >
                <span>Explore story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: Open floating chat column directly over darkened twilight sky */}
          <div className="flex flex-col lg:col-span-5 lg:h-[580px] lg:justify-between">
            {/* Hairline character header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.14] pb-4">
              <div className="flex min-w-0 items-center gap-3">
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

              <div className="flex shrink-0 items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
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
                  onClick={handleRestart}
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
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#161E29]/78 px-4 py-2.5 backdrop-blur-md">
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
                          `Continue “${activeStory.title}” with ${scenario.characterName} in the Convico mobile app.`
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-white/90"
                    >
                      Get App
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white hover:border-white/50"
                    >
                      Replay
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {suggestions.length > 0 && (
                    <div className="mb-4 flex flex-col items-start gap-2.5">
                      {suggestions.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          disabled={isTyping || isLoadingScene}
                          onClick={() => sendReply(prompt)}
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
                        setDraft(e.target.value);
                        if (inputError) setInputError(null);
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
                    <p role="alert" className="mt-2 pl-4 text-xs text-[#F0B26A]">
                      {inputError}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
