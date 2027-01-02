import { useMemo, useState } from 'react';
import { STORIES } from '../data/storiesData';
import type { GenreSlug } from '../types/story.types';

export function useStoryFilters() {
  const [selectedGenre, setSelectedGenre] = useState<'all' | GenreSlug>('all');

  const isFiltering = selectedGenre !== 'all';

  const filteredStories = useMemo(() => {
    if (selectedGenre === 'all') return STORIES;
    return STORIES.filter((story) => story.genres.includes(selectedGenre));
  }, [selectedGenre]);

  const clearFilters = () => {
    setSelectedGenre('all');
  };

  return {
    selectedGenre,
    setSelectedGenre,
    isFiltering,
    filteredStories,
    clearFilters,
  };
}
