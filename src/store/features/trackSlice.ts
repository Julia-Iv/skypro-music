'use client';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Track } from '@/app/sharedTypes/sharedTypes';

type initialStateType = {
  currentTrack: null | Track;
  isPlay: boolean;
  playlist: Track[];
  shuffledPlayList: Track[];
  isShuffle: boolean;
};
const initialState: initialStateType = {
  currentTrack: null,
  isPlay: false,
  playlist: [],
  shuffledPlayList: [],
  isShuffle: false,
};

const trackSlice = createSlice({
  name: 'tracks',
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<Track>) => {
      state.currentTrack = action.payload;
      state.isPlay = true;
    },
    setCurrentPlaylist: (state, action: PayloadAction<Track[]>) => {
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
  },
});
export const {
  setCurrentTrack,
  setIsPlay,
  setCurrentPlaylist,
  toggleShuffle,
  setNextTrack,
  setPrevTrack,
} = trackSlice.actions;
export const trackSliceReducer = trackSlice.reducer;
