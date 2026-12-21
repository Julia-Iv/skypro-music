'use client';

import { useState, useMemo } from 'react';
import styles from './centerblock.module.css';
import classNames from 'classnames';
import Search from '../Search/Search';
import Filter from '../Filter/Filter';
import Track from '../Track/Track';
import { TrackTypes as TrackType } from '@/app/sharedTypes/sharedTypes';
import { useAppSelector } from '@/store/store';
import { filterAndSortTracks } from '@/utils/helper';

interface CenterBlockProps {
  title?: string;
  tracks?: TrackType[];
  error?: string;
  isLoading?: boolean;
}

export default function CenterBlock({
  title = 'Треки',
  tracks = [],
  error,
  isLoading = false,
}: CenterBlockProps) {
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<string>('По умолчанию');
  const searchQuery = useAppSelector((state) => state.tracks.searchQuery);

  const handleSelectAuthor = (author: string) => {
    setSelectedAuthors((prev) =>
      prev.includes(author)
        ? prev.filter((item) => item !== author)
        : [...prev, author],
    );
  };

  const handleSelectGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre)
        ? prev.filter((item) => item !== genre)
        : [...prev, genre],
    );
  };
  const filteredTracks = useMemo(
    () =>
      filterAndSortTracks(
        tracks,
        searchQuery,
        selectedAuthors,
        selectedGenres,
        sortOrder,
      ),
    [tracks, searchQuery, selectedAuthors, selectedGenres, sortOrder],
  );

  return (
    <div className={styles.centerblock}>
      <Search />
      <h2 className={styles.centerblock__h2}>{title}</h2>
      <Filter
        tracks={tracks}
        selectedAuthors={selectedAuthors}
        onSelectAuthor={handleSelectAuthor}
        selectedGenres={selectedGenres}
        onSelectGenre={handleSelectGenre}
        sortOrder={sortOrder}
        onSelectSort={setSortOrder}
      />
      <div className={styles.centerblock__content}>
        <div className={styles.content__title}>
          <div className={classNames(styles.playlistTitle__col, styles.col01)}>
            Трек
          </div>
          <div className={classNames(styles.playlistTitle__col, styles.col02)}>
            Исполнитель
          </div>
          <div className={classNames(styles.playlistTitle__col, styles.col03)}>
            Альбом
          </div>
          <div className={classNames(styles.playlistTitle__col, styles.col04)}>
            <svg className={styles.playlistTitle__svg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch"></use>
            </svg>
          </div>
        </div>
        <div className={styles.content__playlist}>
          {error ? (
            <div style={{ color: '#ff6b6b', padding: '20px 0' }}>{error}</div>
          ) : isLoading ? (
            <div style={{ color: '#fff', padding: '20px 0' }}>
              Загрузка треков...
            </div>
          ) : filteredTracks.length === 0 ? (
            <div style={{ color: '#696969', padding: '20px 0' }}>
              Нет подходящих треков
            </div>
          ) : (
            filteredTracks.map((track) => (
              <Track key={track._id} track={track} playlist={filteredTracks} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
