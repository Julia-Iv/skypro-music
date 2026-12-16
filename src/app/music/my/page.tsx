'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import CenterBlock from '@/app/components/CenterBlock/CenterBlock';
import { getFavoriteTracks } from '@/app/services/tracks/tracksApi';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { setFavoriteTracks } from '@/store/features/trackSlice';

export default function MyPlaylistPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const favoriteTracks = useAppSelector((state) => state.tracks.favoriteTracks);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    let isMounted = true;

    const access = localStorage.getItem('access');
    const refresh = localStorage.getItem('refresh');

    if (!access && !refresh) {
      router.push('/auth/signin');
      return;
    }

    getFavoriteTracks()
      .then((tracks) => {
        if (isMounted) {
          dispatch(setFavoriteTracks(tracks));
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;

        if (err instanceof AxiosError) {
          if (err.response?.status === 401) {
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            router.push('/auth/signin');
          } else {
            setError(
              err.response?.data?.message ||
                'Не удалось загрузить ваш плейлист',
            );
          }
        } else {
          setError('Произошла неизвестная ошибка');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [dispatch, router]);

  return (
    <CenterBlock
      title="Мои треки"
      tracks={favoriteTracks}
      isLoading={isLoading}
      error={error}
    />
  );
}
