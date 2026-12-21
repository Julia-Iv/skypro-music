import { TrackTypes } from '@/app/sharedTypes/sharedTypes';

export function getUniqueValueByKey(
  arr: TrackTypes[],
  key: keyof TrackTypes,
): string[] {
  const uniqueValues = new Set<string>();
  arr.forEach((item) => {
    const value = item[key];
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (typeof v === 'string' && v) {
          uniqueValues.add(v);
        }
      });
    } else if (typeof value === 'string' && value) {
      uniqueValues.add(value);
    }
  });
  return Array.from(uniqueValues);
}

export function formatTime(time: number) {
  const minutes = Math.floor(time / 60);
  const inputSeconds = Math.floor(time % 60);
  const outputSeconds = inputSeconds < 10 ? `0${inputSeconds}` : inputSeconds;
  return `${minutes}:${outputSeconds}`;
}

export const getTimePanel = (
  currentTime: number,
  totalTime: number | undefined,
) => {
  if (totalTime) {
    return `${formatTime(currentTime)} / ${formatTime(totalTime)}`;
  }
};
export function filterAndSortTracks(
  tracks: TrackTypes[],
  searchQuery: string,
  selectedAuthors: string[],
  selectedGenres: string[],
  sortOrder: string,
): TrackTypes[] {
  let result = [...tracks];
  const query = searchQuery.trim().toLowerCase();

  if (query) {
    result = result.filter(
      (track) =>
        track.name.toLowerCase().includes(query) ||
        track.author.toLowerCase().includes(query),
    );
  }

  if (selectedAuthors.length > 0) {
    result = result.filter((track) => selectedAuthors.includes(track.author));
  }

  if (selectedGenres.length > 0) {
    result = result.filter((track) =>
      track.genre.some((g) => selectedGenres.includes(g)),
    );
  }

  if (sortOrder === 'Сначала новые') {
    result.sort(
      (a, b) =>
        new Date(b.release_date).getTime() - new Date(a.release_date).getTime(),
    );
  } else if (sortOrder === 'Сначала старые') {
    result.sort(
      (a, b) =>
        new Date(a.release_date).getTime() - new Date(b.release_date).getTime(),
    );
  }

  return result;
}
