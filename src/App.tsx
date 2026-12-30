import { useCallback, useState } from 'react';
import { Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { getGenreBySlug } from './data/genres';
import { getHeroFeaturedStory, getStoryBySlug } from './data/stories';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import AppDownloadModal from './components/common/AppDownloadModal';
import HomePage from './pages/HomePage';
import StoriesPage from './pages/StoriesPage';
import GenreStoriesPage from './pages/GenreStoriesPage';
import StoryDetailPage from './pages/StoryDetailPage';
import CharactersPage from './pages/CharactersPage';
import CharacterDetailPage from './pages/CharacterDetailPage';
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

/**
 * Resolves `/stories/:param` between genre collections (e.g. `/stories/fantasy`)
 * and individual story pages (e.g. `/stories/nh-44-dhabe-ka-raaz`).
 */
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
  const navigate = useNavigate();
  const [selectedDemoStoryId, setSelectedDemoStoryId] = useState(
    () => getHeroFeaturedStory().id
  );
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [appModalContext, setAppModalContext] = useState<string | undefined>(undefined);

  const openAppModal = useCallback((contextNote?: string) => {
    setAppModalContext(contextNote);
    setAppModalOpen(true);
  }, []);

  const closeAppModal = useCallback(() => {
    setAppModalOpen(false);
    setAppModalContext(undefined);
  }, []);

  const jumpToDemo = useCallback(
    (storyId?: string) => {
      if (storyId) {
        setSelectedDemoStoryId(storyId);
      }
      navigate('/#enter-story');
      window.setTimeout(() => {
        const el = document.getElementById('enter-story');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    },
    [navigate]
  );

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F5F5F7]">
      <ScrollToTop />
      <Navbar onOpenAppModal={openAppModal} />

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
        <Route path="/stories" element={<StoriesPage />} />
        <Route
          path="/stories/:param"
          element={
            <StoriesParamResolver
              onJumpToDemo={jumpToDemo}
              onOpenAppModal={openAppModal}
            />
          }
        />
        <Route
          path="/characters"
          element={<CharactersPage onJumpToDemo={jumpToDemo} />}
        />
        <Route
          path="/characters/:slug"
          element={
            <CharacterDetailPage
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
        <Route path="/terms" element={<LegalPage mode="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer onOpenAppModal={openAppModal} />
      <AppDownloadModal
        open={appModalOpen}
        onClose={closeAppModal}
        contextNote={appModalContext}
      />
    </div>
  );
}
