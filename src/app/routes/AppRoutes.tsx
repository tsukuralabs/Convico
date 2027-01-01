import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../../features/home/pages/HomePage';

const StoriesPage = lazy(() => import('../../features/stories/pages/StoriesPage'));
const StoriesParamResolver = lazy(() => import('./StoriesParamResolver'));
const AboutPage = lazy(() => import('../../features/company/pages/AboutPage'));
const VisionPage = lazy(() => import('../../features/company/pages/VisionPage'));
const TeamPage = lazy(() => import('../../features/company/pages/TeamPage'));
const InvestorsPage = lazy(() => import('../../features/company/pages/InvestorsPage'));
const ContactPage = lazy(() => import('../../features/contact/pages/ContactPage'));
const LegalPage = lazy(() => import('../../features/legal/pages/LegalPage'));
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
    </Suspense>
  );
}
