import { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import HomePage from '../../features/home/pages/HomePage';

const StoriesPage = lazy(() => import('../../features/stories/pages/StoriesPage'));
const StoriesParamResolver = lazy(() => import('./StoriesParamResolver'));
const AboutPage = lazy(() => import('../../features/company/pages/AboutPage'));
const VisionPage = lazy(() => import('../../features/company/pages/VisionPage'));
const TeamPage = lazy(() => import('../../features/company/pages/TeamPage'));
const InvestorsPage = lazy(() => import('../../features/company/pages/InvestorsPage'));
const ContactPage = lazy(() => import('../../features/contact/pages/ContactPage'));
const LegalPage = lazy(() => import('../../features/legal/pages/LegalPage'));
const DeleteAccountPage = lazy(() => import('../../features/legal/pages/DeleteAccountPage'));
const CharactersPage = lazy(() => import('../../features/characters/pages/CharactersPage'));
const CharacterDetailPage = lazy(() => import('../../features/characters/pages/CharacterDetailPage'));
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'));

interface AppRoutesProps {
  onJumpToDemo: (storyId?: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

function RouteFallback() {
  return (
    <div
      className="min-h-screen bg-[#09080C]"
      role="status"
      aria-label="Loading page"
    />
  );
}

export default function AppRoutes({
  onJumpToDemo,
  onOpenAppModal,
}: AppRoutesProps) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<HomePage onJumpToDemo={onJumpToDemo} />} />
        <Route path="/stories" element={<StoriesPage onJumpToDemo={onJumpToDemo} />} />
        <Route
          path="/stories/:param"
          element={
            <StoriesParamResolver
              onJumpToDemo={onJumpToDemo}
              onOpenAppModal={onOpenAppModal}
            />
          }
        />
        <Route
          path="/characters"
          element={<CharactersPage onJumpToDemo={onJumpToDemo} />}
        />
        <Route
          path="/characters/:slug"
          element={
            <CharacterDetailPage
              onJumpToDemo={onJumpToDemo}
              onOpenAppModal={onOpenAppModal}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/investors" element={<InvestorsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/help" element={<Navigate to="/contact" replace />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
        <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />
        <Route path="/terms-of-service" element={<LegalPage mode="terms" />} />
        <Route path="/refund" element={<Navigate to="/refund-policy" replace />} />
        <Route path="/refund-policy" element={<LegalPage mode="refund" />} />
        <Route path="/delete-account" element={<DeleteAccountPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
