import HeroSection from '../components/home/HeroSection';
import GenreWorldsSection from '../components/home/GenreWorldsSection';
import FeaturedStoriesSection from '../components/home/FeaturedStoriesSection';
import StoryPreviewSection from '../components/home/StoryPreviewSection';
import MoreStoriesSection from '../components/home/MoreStoriesSection';
import AppConversionSection from '../components/home/AppConversionSection';

interface HomePageProps {
  selectedDemoStoryId: string;
  onSelectDemoStoryId: (storyId: string) => void;
  onJumpToDemo: (storyId?: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function HomePage({
  selectedDemoStoryId,
  onSelectDemoStoryId,
  onJumpToDemo,
  onOpenAppModal,
}: HomePageProps) {
  return (
    <main>
      {/* Section 01 — Featured Story */}
      <HeroSection onJumpToDemo={onJumpToDemo} />
      {/* Section 02 — Explore by Genre */}
      <GenreWorldsSection />
      {/* Section 03 — Stories Worth Discovering */}
      <FeaturedStoriesSection onJumpToDemo={onJumpToDemo} />
      {/* Section 04 — Enter a Story */}
      <StoryPreviewSection
        selectedStoryId={selectedDemoStoryId}
        onSelectStoryId={onSelectDemoStoryId}
        onOpenAppModal={onOpenAppModal}
      />
      {/* Section 05 — More Stories to Explore */}
      <MoreStoriesSection />
      {/* Section 06 — Continue in Convico */}
      <AppConversionSection onOpenAppModal={onOpenAppModal} />
    </main>
  );
}
