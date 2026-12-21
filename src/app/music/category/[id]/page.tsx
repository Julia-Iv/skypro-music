'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { AxiosError } from 'axios';

import CenterBlock from '@/app/components/CenterBlock/CenterBlock';
import { getSelectionById, getTracks } from '@/app/services/tracks/tracksApi';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';

const CATEGORY_TITLES: Record<string, string> = {
  '2': 'Плейлист дня',
  '3': '100 танцевальных хитов',
  '4': 'Инди-заряд',
};

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [tracks, setTracks] = useState<TrackTypes[]>([]);
  const [title, setTitle] = useState<string>(
    CATEGORY_TITLES[id] || 'Подборка треков',
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (!id) return;

    const loadCategory = async () => {
      setIsLoading(true);
      setError(undefined);

      try {
        const selection = await getSelectionById(id);
        setTitle(selection.name || CATEGORY_TITLES[id] || 'Подборка треков');

        if (
          selection.items.length > 0 &&
          typeof selection.items[0] === 'number'
        ) {
          const allTracks = await getTracks();
          const itemIds = selection.items as number[];
          setTracks(allTracks.filter((track) => itemIds.includes(track._id)));
        } else {
          setTracks(selection.items as TrackTypes[]);
        }
      } catch (err) {
        if (err instanceof AxiosError) {
          setError(err.response?.data?.message || err.message);
        } else {
          setError('Ошибка при загрузке подборки');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadCategory();
  }, [id]);

  return (
    <CenterBlock
      title={title}
      tracks={tracks}
      isLoading={isLoading}
      error={error}
    />
  );
}
