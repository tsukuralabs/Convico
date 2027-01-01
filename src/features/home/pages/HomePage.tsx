import HeroSection from '../components/HeroSection';
import GenreWorldsSection from '../components/GenreWorldsSection';
import InnovationSection from '../components/InnovationSection';
import VicoStudioSection from '../components/VicoStudioSection';
import ExperienceSection from '../components/ExperienceSection';
import AppConversionSection from '../components/AppConversionSection';

interface HomePageProps {
  onJumpToDemo: (storyId?: string) => void;
}

export default function HomePage({ onJumpToDemo }: HomePageProps) {
  return (
    <main className="bg-[#09080C]">
      {/* Band 01 — Hero: Step Inside Every Story */}
      <HeroSection />
      {/* Band 02 — Discover: Endless Content, Zero Agency */}
      <GenreWorldsSection />
      {/* Band 03 — The Innovation: Meet Convico */}
      <InnovationSection onJumpToDemo={onJumpToDemo} />
      {/* Band 04 — Vico AI Studio: Anyone Can Create Their Own Story */}
      <VicoStudioSection />
      {/* Band 05 — The Experience: Built for Interactive Storytelling */}
      <ExperienceSection />
      {/* Band 06 — Download Banner: Continue Your Story with Convico */}
      <AppConversionSection />
    </main>
  );
}
