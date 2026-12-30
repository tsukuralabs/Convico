import HeroSection from '../components/home/HeroSection';
import GenreWorldsSection from '../components/home/GenreWorldsSection';
import FeaturedStoriesSection from '../components/home/FeaturedStoriesSection';
import VicoStudioSection from '../components/home/VicoStudioSection';
import BecomePartSection from '../components/home/BecomePartSection';
import AppConversionSection from '../components/home/AppConversionSection';

interface HomePageProps {
  selectedDemoStoryId: string;
  onSelectDemoStoryId: (storyId: string) => void;
  onJumpToDemo: (storyId?: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function HomePage({
  onJumpToDemo,
  onOpenAppModal,
}: HomePageProps) {
  return (
    <main className="bg-[#09080C]">
      {/* Band 01 — Hero: Step Inside Every Story */}
      <HeroSection onJumpToDemo={onJumpToDemo} />
      {/* Band 02 — Discover: Endless Content, Zero Agency */}
      <GenreWorldsSection />
      {/* Band 03 — The Innovation: Meet Convico */}
      <FeaturedStoriesSection onJumpToDemo={onJumpToDemo} />
      {/* Band 04 — Vico AI Studio: Anyone Can Create Their Own Story */}
      <VicoStudioSection />
      {/* Band 05 — The Experience: Built for Interactive Storytelling */}
      <BecomePartSection onJumpToDemo={() => onJumpToDemo()} />
      {/* Band 06 — Download Banner: Continue Your Story with Convico */}
      <AppConversionSection onOpenAppModal={onOpenAppModal} />
    </main>
  );
}
