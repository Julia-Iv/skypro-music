'use client';
import CenterBlock from '@/app/components/CenterBlock/CenterBlock';
import { getTracks } from '@/app/services/tracks/tracksApi';
import { Track } from '@/app/sharedTypes/sharedTypes';
import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getTracks()
      .then((res) => {
        setTracks(res);
        console.log(res);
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
      });
  }, []);
  return <CenterBlock tracks={tracks} error={error} />;
}
