import { useParams } from 'react-router-dom';
import { getGenreBySlug } from '../../features/stories/data/genresData';
import { getStoryBySlug } from '../../features/stories/data/storiesData';
import GenreStoriesPage from '../../features/stories/pages/GenreStoriesPage';
import StoryDetailPage from '../../features/stories/pages/StoryDetailPage';
import NotFoundPage from '../../pages/NotFoundPage';

interface StoriesParamResolverProps {
  onJumpToDemo: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function StoriesParamResolver({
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
