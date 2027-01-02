import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStoryPreviewSession } from '../hooks/useStoryPreviewSession';
import PreviewCharacterSwitcher from './PreviewCharacterSwitcher';
import PreviewChatPanel from './PreviewChatPanel';
import PreloadImage from '../../../components/common/PreloadImage';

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

  const accent = genre?.accentHex ?? '#B892F2';

  return (
    <section
      id="enter-story"
      className="relative w-full overflow-hidden bg-transparent"
    >
      {/* Translucent color-matched ambient glow from active cover */}
      {playableStories.map((story) => (
        <img
          key={story.id}
          src={story.coverImage}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover object-center saturate-[1.7] blur-[52px] transition-opacity duration-700 ${story.id === activeStory.id ? 'opacity-65' : 'opacity-0'
            }`}
        />
      ))}

      {/* Lighter multi-tone glass veil so cover colors glow vividly through the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse 62% 72% at 24% 48%, ${accent}48 0%, transparent 66%), radial-gradient(ellipse 58% 68% at 82% 28%, rgba(184,146,242,0.32) 0%, transparent 68%), linear-gradient(135deg, rgba(12,10,22,0.22) 0%, rgba(9,8,16,0.34) 55%, rgba(7,6,14,0.46) 100%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col px-5 py-5 sm:px-7 sm:py-5 lg:px-9 lg:py-6">
        <div className="pr-12">
          <PreviewCharacterSwitcher
            stories={playableStories}
            activeStoryId={activeStory.id}
            onSelectStoryId={onSelectStoryId}
          />
        </div>

        <div className="mt-5 grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Centered uncropped 3:4 real poster + compact story metadata */}
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-end sm:text-left lg:col-span-5 lg:flex-col lg:items-center lg:text-center">
            <div className="relative aspect-[3/4] w-[155px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0E0D14] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] sm:w-[175px] lg:w-[200px]">
              {playableStories.map((story) => {
                const isActive = story.id === activeStory.id;
                return (
                  <div
                    key={`poster-${story.id}`}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <PreloadImage
                      src={story.coverImage}
                      alt={isActive ? story.title : ''}
                      priority={isActive}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-center sm:items-start lg:items-center">
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/85 sm:justify-start lg:justify-center">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: genre?.accentHex ?? '#B892F2' }}
                  aria-hidden="true"
                />
                <span>{genre?.name ?? activeStory.primaryGenre}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/75">{scenario.sceneTitle}</span>
              </div>

              <h2 className="font-display mt-2 max-w-sm text-3xl font-medium leading-[1.06] tracking-[-0.015em] text-white sm:text-[34px]">
                {activeStory.title}
              </h2>

              <p className="mt-2 line-clamp-2 max-w-sm text-[13.5px] leading-relaxed text-white/75">
                {activeStory.shortDescription}
              </p>

              <div className="mt-3">
                <Link
                  to={`/stories/${activeStory.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#C3A2F7]"
                >
                  <span>Explore story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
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
