import { Link } from 'react-router-dom';
import { STORIES } from '../../data/stories';
import PosterCarousel from '../common/PosterCarousel';
import StoryCard from '../common/StoryCard';

interface FeaturedStoriesSectionProps {
  onJumpToDemo: (storyId: string) => void;
}

/**
 * Section 03 — Stories Worth Discovering.
 * Clean horizontal streaming poster row with `<` `>` arrows.
 */
export default function FeaturedStoriesSection(_props: FeaturedStoriesSectionProps) {
  const curated = [
    ...STORIES.filter((s) => s.isFeatured),
    ...STORIES.filter((s) => !s.isFeatured).slice(0, 4),
  ];

  return (
    <section id="stories" className="bg-[#070709] py-8 sm:py-10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-7 lg:px-10">
        <PosterCarousel
          title="Stories Worth Discovering"
          action={
            <Link
              to="/stories"
              className="hidden text-xs font-medium text-[#8E8E98] transition-colors hover:text-white sm:inline-block"
            >
              See all
            </Link>
          }
        >
          {curated.map((story) => (
            <StoryCard key={story.id} story={story} poster />
          ))}
        </PosterCarousel>
      </div>
    </section>
  );
}
