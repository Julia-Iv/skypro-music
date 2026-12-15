'use client';
import { useState } from 'react';
import { AxiosError } from 'axios';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { toggleTrackLike } from '@/store/features/trackSlice';
import { addLike, removeLike } from '@/app/services/tracks/tracksApi';
import { Track } from '@/app/sharedTypes/sharedTypes';

export const useLikeTrack = (track: Track | null) => {
  const dispatch = useAppDispatch();
  const favoriteTracks = useAppSelector((state) => state.tracks.favoriteTracks);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Достаём токен и данные пользователя из localStorage
  const rawAccess =
    typeof window !== 'undefined' ? localStorage.getItem('access') : null;
  const accessToken = rawAccess ? rawAccess.replace(/^"|"$/g, '') : null;

  const userStr =
    typeof window !== 'undefined' ? localStorage.getItem('user') : null;

  let userId: number | null = null;
  if (userStr) {
    try {
      userId = JSON.parse(userStr)._id ?? null;
    } catch {
      userId = null;
    }
  }
  // Проверяем, лайкнут ли трек изначально и сейчас
  const isOriginallyLiked =
    userId !== null && (track?.stared_user?.includes(userId) ?? false);

  const isLiked = track
    ? favoriteTracks.length > 0
      ? favoriteTracks.some((fav) => fav._id === track._id)
      : isOriginallyLiked
    : false;

  // Динамический подсчёт лайков без перезагрузки
  const baseCount = track?.stared_user?.length ?? 0;
  const likesCount = track
    ? baseCount + (isLiked === isOriginallyLiked ? 0 : isLiked ? 1 : -1)
    : 0;

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!track || isLoading) return;

    if (!accessToken || !userId) {
      setErrorMsg('Войдите в аккаунт, чтобы ставить лайки');
      setTimeout(() => setErrorMsg(null), 3000);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    const nextLikedState = !isLiked;

    try {
      if (isLiked) {
        await removeLike(track._id, accessToken);
      } else {
        await addLike(track._id, accessToken);
      }

      dispatch(
        toggleTrackLike({
          track,
          userId,
          isLiked: nextLikedState,
        }),
      );
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      if (error.response?.status === 401) {
        setErrorMsg('Сессия истекла. Авторизуйтесь заново');
      } else {
        setErrorMsg(
          error.response?.data?.message || 'Не удалось обновить лайк',
        );
      }
      setTimeout(() => setErrorMsg(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLiked,
    likesCount,
    isLoading,
    errorMsg,
    isAnimating,
    handleLike,
  };
};
