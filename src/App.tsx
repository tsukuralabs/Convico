import { useCallback, useState } from 'react';
import { Route, Routes, useParams } from 'react-router-dom';
import { getGenreBySlug } from './data/genres';
import { getHeroFeaturedStory, getStoryBySlug } from './data/stories';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import Preloader from './components/common/Preloader';
import AppDownloadModal from './components/common/AppDownloadModal';
import StoryPreviewModal from './components/common/StoryPreviewModal';
import HomePage from './pages/HomePage';
import StoriesPage from './pages/StoriesPage';
import GenreStoriesPage from './pages/GenreStoriesPage';
import StoryDetailPage from './pages/StoryDetailPage';
import AboutPage from './pages/AboutPage';
import VisionPage from './pages/VisionPage';
import TeamPage from './pages/TeamPage';
import InvestorsPage from './pages/InvestorsPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

interface StoriesParamResolverProps {
  onJumpToDemo: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

function StoriesParamResolver({
  onJumpToDemo,
  onOpenAppModal,
}: StoriesParamResolverProps) {
  const { param } = useParams<{ param: string }>();
  if (!param) return <NotFoundPage />;

  const genre = getGenreBySlug(param);
  if (genre) {
    return <GenreStoriesPage genre={genre} />;
  }

  const story = getStoryBySlug(param);
  if (story) {
    return (
      <StoryDetailPage
        story={story}
        onJumpToDemo={onJumpToDemo}
        onOpenAppModal={onOpenAppModal}
      />
    );
  }

  return <NotFoundPage />;
}

export default function App() {
  const [selectedDemoStoryId, setSelectedDemoStoryId] = useState(
    () => getHeroFeaturedStory().id
  );
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [appModalContext, setAppModalContext] = useState<string | undefined>(undefined);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const openAppModal = useCallback((contextNote?: string) => {
    setAppModalContext(contextNote);
    setAppModalOpen(true);
  }, []);

  const closeAppModal = useCallback(() => {
    setAppModalOpen(false);
    setAppModalContext(undefined);
  }, []);

  const jumpToDemo = useCallback((storyId?: string) => {
    if (storyId) {
      setSelectedDemoStoryId(storyId);
    }
    setDemoModalOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09080C] text-[#F4F2F8]">
      <Preloader />
      <ScrollToTop />
      <Navbar onOpenAppModal={openAppModal} onOpenDemo={() => jumpToDemo()} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              selectedDemoStoryId={selectedDemoStoryId}
              onSelectDemoStoryId={setSelectedDemoStoryId}
              onJumpToDemo={jumpToDemo}
              onOpenAppModal={openAppModal}
            />
          }
        />
        <Route path="/stories" element={<StoriesPage onJumpToDemo={jumpToDemo} />} />
        <Route
          path="/stories/:param"
          element={
            <StoriesParamResolver
              onJumpToDemo={jumpToDemo}
              onOpenAppModal={openAppModal}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/investors" element={<InvestorsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<LegalPage mode="privacy" />} />
        <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
        <Route path="/terms" element={<LegalPage mode="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer onOpenAppModal={openAppModal} />
      <AppDownloadModal
        open={appModalOpen}
        onClose={closeAppModal}
        contextNote={appModalContext}
      />
      <StoryPreviewModal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        selectedStoryId={selectedDemoStoryId}
        onSelectStoryId={setSelectedDemoStoryId}
        onOpenAppModal={openAppModal}
      />
    </div>
  );
}
