import { Link } from 'react-router-dom';
import {
  COLLECTION_LABELS,
  getStoriesByCollection,
} from '../../data/stories';
import type { StoryCollection } from '../../types/story';
import PosterCarousel from '../common/PosterCarousel';
import StoryCard from '../common/StoryCard';

const FEATURED_SHELVES: StoryCollection[] = [
  'new-discoveries',
  'fantasy-worlds',
  'dark-mysteries',
  'romantic-stories',
  'adventure-beyond',
];

/**
 * Section 06 — More Stories to Explore.
 * Clean stacked streaming poster carousels (matching the "Trending" / "New" cadence).
 */
export default function MoreStoriesSection() {
  return (
    <section id="collections" className="bg-[#09080C] py-6 sm:py-8">
      <div className="mx-auto max-w-[1360px] space-y-10 px-5 sm:px-8 lg:px-12">
        {FEATURED_SHELVES.map((key) => {
          const meta = COLLECTION_LABELS[key];
          const stories = getStoriesByCollection(key);
          if (stories.length === 0) return null;

          return (
            <PosterCarousel
              key={key}
              id={`collection-${key}`}
              title={meta.title}
              subtitle={meta.subtitle}
              action={
                <Link
                  to="/stories"
                  className="hidden text-xs font-medium text-[#8E8E98] transition-colors hover:text-white sm:inline-block"
                >
                  Browse all
                </Link>
              }
            >
              {stories.map((story) => (
                <StoryCard key={`${key}-${story.id}`} story={story} poster />
              ))}
            </PosterCarousel>
          );
        })}
      </div>
    </section>
  );
}
