'use client';
import CenterBlock from '@/app/components/CenterBlock/CenterBlock';
import { getTracks } from '@/app/services/tracks/tracksApi';
import { Track } from '@/app/sharedTypes/sharedTypes';
import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getTracks()
      .then((res) => {
        setTracks(res);
      })
      .catch((error) => {
        if (error instanceof AxiosError) {
          if (error.response) {
            setError(
              error.response.data.message || 'Ошибка при загрузке треков',
            );
          } else if (error.request) {
            setError(' Что-то с интернетом');
          } else {
            setError('Неизвестная ошиибка');
          }
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);
  return <CenterBlock tracks={tracks} error={error} isLoading={isLoading} />;
}
