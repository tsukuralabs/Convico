import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, MessageSquare } from 'lucide-react';
import { getFeaturedStories } from '../../data/stories';
import { getGenreBySlug } from '../../data/genres';
import { getDemoScenarioByStoryId } from '../../data/conversations';

interface HeroSectionProps {
  onJumpToDemo: (storyId?: string) => void;
}

/**
 * Section 01 — Featured Story Bento.
 * Wide cinematic hero card on the left + "Enter a story" quick-launch rail on the right,
 * matching the streaming-platform layout rhythm cleanly.
 */
export default function HeroSection({ onJumpToDemo }: HeroSectionProps) {
  const featured = getFeaturedStories();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroPool = featured.slice(0, 5);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroPool.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, heroPool.length]);

  const activeStory = heroPool[activeIndex] ?? heroPool[0];
  const activeGenre = getGenreBySlug(activeStory.primaryGenre);
  const activeScenario = getDemoScenarioByStoryId(activeStory.id);

  // Right-hand rail shows 3 distinct playable stories
  const sideStories = featured
    .filter((s) => s.id !== activeStory.id && s.demoAvailable)
    .slice(0, 3);

  return (
    <section
      id="featured-story"
      className="bg-[#070709] pb-8 pt-22 sm:pt-24"
    >
      <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:px-7 lg:grid-cols-12 lg:gap-7 lg:px-10">
        {/* Left: Wide Rounded Featured Story Card */}
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-[26px] bg-[#111116] ring-1 ring-white/[0.08] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:min-h-[395px] xl:col-span-9"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {heroPool.map((story, idx) => (
            <img
              key={story.id}
              src={story.coverImage}
              alt={story.title}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${idx === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
            />
          ))}

          {/* Subtle dark streaming scrim */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.34) 48%, rgba(7,7,9,0.22) 100%)',
            }}
          />

          {/* Top-left carousel indicator dots */}
          <div className="absolute left-6 top-6 flex items-center gap-2 sm:left-8 sm:top-7">
            {heroPool.map((story, idx) => (
              <button
                key={story.id}
                type="button"
                aria-label={`Show featured story: ${story.title}`}
                onClick={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${idx === activeIndex
                  ? 'w-5 bg-white'
                  : 'w-1.5 bg-white/40 hover:bg-white/75'
                  }`}
              />
            ))}
          </div>

          {/* Bottom content bar: Title + meta on left, large circular play button on right */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8 lg:p-10">
            <div className="min-w-0 max-w-xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: activeGenre?.accentHex ?? '#F0B26A' }}
                />
                <span>{activeGenre?.name ?? activeStory.primaryGenre}</span>
                {activeScenario && (
                  <>
                    <span className="text-white/35">·</span>
                    <span className="text-white/75">
                      Meet {activeScenario.characterName}
                    </span>
                  </>
                )}
              </div>

              <Link to={`/stories/${activeStory.slug}`} className="block">
                <h1 className="font-display mt-2 text-3xl font-bold leading-[1.06] tracking-tight text-white transition-opacity hover:opacity-90 sm:text-4xl lg:text-[46px]">
                  {activeStory.title}
                </h1>
              </Link>

              <p className="mt-2.5 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/78">
                {activeStory.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
                <Link
                  to={`/stories/${activeStory.slug}`}
                  className="rounded-full bg-white px-4 py-2 text-[#070709] transition-colors hover:bg-white/90"
                >
                  Explore Story
                </Link>
                <Link
                  to="/stories"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Browse All Stories →
                </Link>
              </div>
            </div>

            {/* Translucent circular play trigger */}
            <button
              type="button"
              onClick={() => onJumpToDemo(activeStory.id)}
              aria-label={`Enter ${activeStory.title} interactive preview`}
              title={`Start chat preview with ${activeScenario?.characterName ?? 'character'}`}
              className="group flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-black/35 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white hover:bg-white hover:text-[#070709] sm:h-20 sm:w-20"
            >
              <Play className="ml-1 h-7 w-7 stroke-[1.75] transition-transform group-hover:scale-105 sm:h-8 sm:w-8" />
            </button>
          </div>
        </div>

        {/* Right: "Playable now" compact rail (analogous to "Now watching") */}
        <aside className="flex flex-col justify-between lg:col-span-4 xl:col-span-3">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Playable now
            </h2>
            <button
              type="button"
              onClick={() => onJumpToDemo(activeStory.id)}
              className="cursor-pointer text-xs font-medium text-[#8E8E98] transition-colors hover:text-white"
            >
              Try demo
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4">
            {sideStories.map((story) => {
              const genre = getGenreBySlug(story.primaryGenre);
              const scenario = getDemoScenarioByStoryId(story.id);
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onJumpToDemo(story.id)}
                  className="group flex cursor-pointer items-center gap-3.5 rounded-2xl p-1.5 text-left transition-colors hover:bg-[#121217]"
                >
                  <div className="relative h-[78px] w-[124px] shrink-0 overflow-hidden rounded-xl bg-[#15151C] ring-1 ring-white/[0.08]">
                    <img
                      src={story.coverImage}
                      alt={story.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/28 transition-colors group-hover:bg-black/15" />
                    <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/45 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-semibold text-white transition-colors group-hover:text-white">
                      {story.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-white/12 bg-[#16161D] px-2 py-0.5 text-[10px] font-medium text-[#D1D1DA]">
                        {genre?.name ?? story.primaryGenre}
                      </span>
                      {scenario && (
                        <span className="rounded-full border border-white/10 bg-[#121217] px-2 py-0.5 text-[10px] font-medium text-[#8E8E98]">
                          {scenario.characterName}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#8E8E98]">
                      <MessageSquare className="h-3 w-3" />
                      3-turn sample chat
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
