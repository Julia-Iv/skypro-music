'use client';

import { useParams } from 'next/navigation';

import CenterBlock from '@/app/components/CenterBlock/CenterBlock';
import { data } from '@/data';

const CATEGORIES: Record<string, { title: string; tracks: typeof data }> = {
  '1': {
    title: 'Плейлист дня',
    tracks: data.slice(0, 6),
  },
  '2': {
    title: '100 танцевальных хитов',
    tracks: data.filter((track) => track.genre.includes('Электроника')),
  },
  '3': {
    title: 'Инди-заряд',
    tracks: data.filter((track) => track.genre.includes('Рок')),
  },
};

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const currentCategory = CATEGORIES[params.id] || {
    title: 'Подборка треков',
    tracks: data,
  };

  return (
    <CenterBlock
      title={currentCategory.title}
      tracks={currentCategory.tracks}
    />
  );
}
