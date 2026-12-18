'use client';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';

type initialStateType = {
  currentTrack: null | TrackTypes;
  isPlay: boolean;
  playlist: TrackTypes[];
  shuffledPlayList: TrackTypes[];
  isShuffle: boolean;
  favoriteTracks: TrackTypes[];
  searchQuery: string;
};
const initialState: initialStateType = {
  currentTrack: null,
  isPlay: false,
  playlist: [],
  shuffledPlayList: [],
  isShuffle: false,
  favoriteTracks: [],
  searchQuery: '',
};
const updateTrackLikes = (
  track: TrackTypes,
  userId: number,
  isLiked: boolean,
): TrackTypes => {
  const currentStared = track.stared_user || [];
  const updatedStared = isLiked
    ? currentStared.includes(userId)
      ? currentStared
      : [...currentStared, userId]
    : currentStared.filter((id) => id !== userId);

  return {
    ...track,
    stared_user: updatedStared,
  };
};
const trackSlice = createSlice({
  name: 'tracks',
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<TrackTypes>) => {
      state.currentTrack = action.payload;
      state.isPlay = true;
    },
    setCurrentPlaylist: (state, action: PayloadAction<TrackTypes[]>) => {
      state.playlist = action.payload;
      state.shuffledPlayList = [...action.payload].sort(
        () => Math.random() - 0.5,
      );
    },
    setIsPlay: (state, action: PayloadAction<boolean>) => {
      state.isPlay = action.payload;
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
      if (state.isShuffle) {
        state.shuffledPlayList = [...state.playlist].sort(
          () => Math.random() - 0.5,
        );
      }
    },
    setNextTrack: (state) => {
      const activePlaylist = state.isShuffle
        ? state.shuffledPlayList
        : state.playlist;
      if (!state.currentTrack || activePlaylist.length === 0) return;
      const curIndex = state.playlist.findIndex(
        (el) => el._id === state.currentTrack?._id,
      );
      if (curIndex === -1 || curIndex + 1 >= activePlaylist.length) {
        state.isPlay = false;
        return;
      }

      state.currentTrack = activePlaylist[curIndex + 1];
    },
    setPrevTrack: (state) => {
      const activePlaylist = state.isShuffle
        ? state.shuffledPlayList
        : state.playlist;

      if (!state.currentTrack || activePlaylist.length === 0) return;

      const curIndex = activePlaylist.findIndex(
        (el) => el._id === state.currentTrack?._id,
      );

      if (curIndex <= 0) return;

      state.currentTrack = activePlaylist[curIndex - 1];
    },
    // Загрузка избранных треков при старте/авторизации
    setFavoriteTracks: (state, action: PayloadAction<TrackTypes[]>) => {
      state.favoriteTracks = action.payload;
    },
    // Синхронное обновление лайка и счётчика во всех списках и в плеере
    toggleTrackLike: (
      state,
      action: PayloadAction<{
        track: TrackTypes;
        userId: number;
        isLiked: boolean;
      }>,
    ) => {
      const { track, userId, isLiked } = action.payload;
      const updatedTrack = updateTrackLikes(track, userId, isLiked);

      //  Обновляем список favoriteTracks
      if (isLiked) {
        const exists = state.favoriteTracks.some((t) => t._id === track._id);
        if (!exists) {
          state.favoriteTracks.push(updatedTrack);
        }
      } else {
        state.favoriteTracks = state.favoriteTracks.filter(
          (t) => t._id !== track._id,
        );
      }
      // Обновляем трек в основном плейлисте (чтобы обновился счётчик в списке)
      state.playlist = state.playlist.map((t) =>
        t._id === track._id ? updateTrackLikes(t, userId, isLiked) : t,
      );

      // Обновляем трек в перемешанном плейлисте
      state.shuffledPlayList = state.shuffledPlayList.map((t) =>
        t._id === track._id ? updateTrackLikes(t, userId, isLiked) : t,
      );

      // Обновляем currentTrack (чтобы обновился лайк и счётчик в прогресс-баре)
      if (state.currentTrack?._id === track._id) {
        state.currentTrack = updatedTrack;
      }
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});
export const {
  setCurrentTrack,
  setIsPlay,
  setCurrentPlaylist,
  toggleShuffle,
  setNextTrack,
  setPrevTrack,
  setFavoriteTracks,
  toggleTrackLike,
  setSearchQuery,
} = trackSlice.actions;
export const trackSliceReducer = trackSlice.reducer;
