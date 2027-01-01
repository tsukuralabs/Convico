import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { STORIES } from '../data/storiesData';
import type { GenreSlug } from '../types/story.types';

export function useStoryFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = (searchParams.get('q') ?? '').trim();
  const [query, setQuery] = useState(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState<'all' | GenreSlug>('all');
  const [onlyPlayable, setOnlyPlayable] = useState(false);

  useEffect(() => {
    setQuery((searchParams.get('q') ?? '').trim());
  }, [searchParams]);

  const isFiltering =
    selectedGenre !== 'all' || onlyPlayable || query.trim().length > 0;

  const filteredStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (selectedGenre !== 'all' && !story.genres.includes(selectedGenre)) {
        return false;
      }
      if (onlyPlayable && !story.demoAvailable) {
        return false;
      }
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        (story.subtitle?.toLowerCase().includes(q) ?? false) ||
        story.shortDescription.toLowerCase().includes(q) ||
        story.tags.some((t) => t.toLowerCase().includes(q)) ||
        story.genres.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [query, selectedGenre, onlyPlayable]);

  const clearSearchQuery = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
    setQuery('');
    setSelectedGenre('all');
    setOnlyPlayable(false);
  };

  return {
    query,
    setQuery,
    selectedGenre,
    setSelectedGenre,
    onlyPlayable,
    setOnlyPlayable,
    isFiltering,
    filteredStories,
    clearSearchQuery,
    clearFilters,
  };
}
