import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStoryPreviewSession } from '../hooks/useStoryPreviewSession';
import PreviewCharacterSwitcher from './PreviewCharacterSwitcher';
import PreviewChatPanel from './PreviewChatPanel';

interface StoryPreviewStageProps {
  selectedStoryId: string;
  onSelectStoryId: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

/**
 * Full-bleed atmospheric interactive story stage: artwork fading into a dark chat
 * veil on the right, floating story details bottom-left, top-right character pills,
 * stacked suggestion chips, and frosted pill composer.
 */
export default function StoryPreviewStage({
  selectedStoryId,
  onSelectStoryId,
  onOpenAppModal,
}: StoryPreviewStageProps) {
  const {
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
  } = useStoryPreviewSession(selectedStoryId);

  if (!scenario) return null;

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

      {/* Soft cinematic scrims */}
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
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(7,10,16,0.35) 0%, rgba(7,10,16,0.82) 48%, rgba(7,10,16,0.96) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-between px-5 py-7 sm:min-h-[720px] sm:px-8 sm:py-9 lg:min-h-[760px] lg:px-12 lg:py-10">
        <PreviewCharacterSwitcher
          stories={playableStories}
          activeStoryId={activeStory.id}
          onSelectStoryId={onSelectStoryId}
        />

        <div className="mt-10 grid flex-1 items-end gap-10 lg:mt-6 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Story metadata & headline */}
          <div className="flex flex-col justify-end lg:col-span-7 lg:self-end lg:pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: genre?.accentHex ?? '#B892F2' }}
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
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#C3A2F7]"
              >
                <span>Explore story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <PreviewChatPanel
            storyTitle={activeStory.title}
            scenario={scenario}
            character={character}
            messages={messages}
            turnsUsed={turnsUsed}
            completed={completed}
            isTyping={isTyping}
            isLoadingScene={isLoadingScene}
            suggestions={suggestions}
            draft={draft}
            onDraftChange={setDraft}
            inputError={inputError}
            onClearError={() => setInputError(null)}
            onSendReply={sendReply}
            onRestart={handleRestart}
            onOpenAppModal={onOpenAppModal}
          />
        </div>
      </div>
    </section>
  );
}
