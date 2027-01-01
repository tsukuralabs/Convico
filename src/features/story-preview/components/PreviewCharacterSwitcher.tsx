import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { getDemoScenarioByStoryId } from '../data/conversationsData';
import type { Story } from '../../stories/types/story.types';

interface PreviewCharacterSwitcherProps {
  stories: Story[];
  activeStoryId: string;
  onSelectStoryId: (storyId: string) => void;
}

export default function PreviewCharacterSwitcher({
  stories,
  activeStoryId,
  onSelectStoryId,
}: PreviewCharacterSwitcherProps) {
  const [showAllCharacters, setShowAllCharacters] = useState(false);

  const visibleStories = showAllCharacters ? stories : stories.slice(0, 5);
  const hasOverflow = stories.length > 5;

  return (
    <div className="flex items-center justify-end">
      <div
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-end md:overflow-visible md:pb-0"
        role="tablist"
        aria-label="Choose a character"
      >
        {visibleStories.map((story) => {
          const scenario = getDemoScenarioByStoryId(story.id);
          const active = story.id === activeStoryId;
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
              <span>{scenario?.characterName ?? story.title}</span>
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
  );
}
