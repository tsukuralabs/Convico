import { lazy, Suspense, useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { getHeroFeaturedStory } from '../features/stories/data/storiesData';
import SmoothScrollProvider from '../components/motion/SmoothScrollProvider';
import MainLayout from './layouts/MainLayout';
import AppRoutes from './routes/AppRoutes';

const AppDownloadModal = lazy(
  () => import('../components/shared/AppDownloadModal')
);
const StoryPreviewModal = lazy(
  () => import('../features/story-preview/components/StoryPreviewModal')
);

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
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <MainLayout onOpenAppModal={openAppModal}>
          <AppRoutes onJumpToDemo={jumpToDemo} onOpenAppModal={openAppModal} />

          <Suspense fallback={null}>
            {appModalOpen && (
              <AppDownloadModal
                open={appModalOpen}
                onClose={closeAppModal}
                contextNote={appModalContext}
              />
            )}
            <StoryPreviewModal
              open={demoModalOpen}
              onClose={() => setDemoModalOpen(false)}
              selectedStoryId={selectedDemoStoryId}
              onSelectStoryId={setSelectedDemoStoryId}
              onOpenAppModal={openAppModal}
            />
          </Suspense>
        </MainLayout>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
