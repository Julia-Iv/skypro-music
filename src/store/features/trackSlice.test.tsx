import {
  trackSliceReducer,
  setCurrentTrack,
  setIsPlay,
  setCurrentPlaylist,
  setNextTrack,
  setPrevTrack,
  setFavoriteTracks,
  toggleTrackLike,
  setSearchQuery,
  toggleShuffle,
} from './trackSlice';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';

const mockTracks: TrackTypes[] = [
  {
    _id: 1,
    name: 'Track 1',
    author: 'Author 1',
    release_date: '2020-01-01',
    genre: ['Rock'],
    duration_in_seconds: 180,
    album: 'Album 1',
    logo: null,
    track_file: 'track1.mp3',
    stared_user: [],
  },
  {
    _id: 2,
    name: 'Track 2',
    author: 'Author 2',
    release_date: '2021-01-01',
    genre: ['Pop'],
    duration_in_seconds: 200,
    album: 'Album 2',
    logo: null,
    track_file: 'track2.mp3',
    stared_user: [],
  },
];

describe('trackSliceReducer', () => {
  it('должен возвращать начальное состояние при неизвестном экшене', () => {
    const state = trackSliceReducer(undefined, { type: 'unknown' });
    expect(state.currentTrack).toBeNull();
    expect(state.isPlay).toBe(false);
    expect(state.playlist).toEqual([]);
  });

  it('setCurrentTrack устанавливает текущий трек и запускает воспроизведение', () => {
    const state = trackSliceReducer(undefined, setCurrentTrack(mockTracks[0]));
    expect(state.currentTrack).toEqual(mockTracks[0]);
    expect(state.isPlay).toBe(true);
  });

  it('setIsPlay меняет статус воспроизведения', () => {
    const state = trackSliceReducer(undefined, setIsPlay(true));
    expect(state.isPlay).toBe(true);
  });
  it('setCurrentPlaylist сохраняет плейлист и создает перемешанную копию', () => {
    const state = trackSliceReducer(undefined, setCurrentPlaylist(mockTracks));
    expect(state.playlist).toEqual(mockTracks);
    expect(state.shuffledPlayList).toHaveLength(mockTracks.length);
  });

  it('toggleShuffle включает и выключает режим перемешивания', () => {
    let state = trackSliceReducer(undefined, setCurrentPlaylist(mockTracks));
    expect(state.isShuffle).toBe(false);

    // Включаем перемешивание (строки 58–61)
    state = trackSliceReducer(state, toggleShuffle());
    expect(state.isShuffle).toBe(true);
    expect(state.shuffledPlayList).toHaveLength(mockTracks.length);
    expect(state.shuffledPlayList.map((t) => t._id).sort()).toEqual([1, 2]);

    // Выключаем перемешивание
    state = trackSliceReducer(state, toggleShuffle());
    expect(state.isShuffle).toBe(false);
  });

  it('setNextTrack переключает на следующий трек и останавливает плеер в конце списка', () => {
    let state = trackSliceReducer(undefined, setCurrentPlaylist(mockTracks));
    state = trackSliceReducer(state, setCurrentTrack(mockTracks[0]));

    // Переключаем на 2-й трек
    state = trackSliceReducer(state, setNextTrack());
    expect(state.currentTrack?._id).toBe(2);
    expect(state.isPlay).toBe(true);

    // Пытаемся переключить дальше 2-го (конец списка)
    state = trackSliceReducer(state, setNextTrack());
    expect(state.isPlay).toBe(false);
  });
  it('setPrevTrack переключает на предыдущий трек', () => {
    let state = trackSliceReducer(undefined, setCurrentPlaylist(mockTracks));
    state = trackSliceReducer(state, setCurrentTrack(mockTracks[1]));

    state = trackSliceReducer(state, setPrevTrack());
    expect(state.currentTrack?._id).toBe(1);
  });
  it('setFavoriteTracks устанавливает список избранных треков', () => {
    const state = trackSliceReducer(undefined, setFavoriteTracks(mockTracks));
    expect(state.favoriteTracks).toEqual(mockTracks);
    expect(state.favoriteTracks).toHaveLength(2);
  });
  it('toggleTrackLike добавляет и удаляет лайк во всех списках', () => {
    let state = trackSliceReducer(undefined, setCurrentPlaylist(mockTracks));
    state = trackSliceReducer(state, setCurrentTrack(mockTracks[0]));

    // Ставим лайк от пользователя с id: 10
    state = trackSliceReducer(
      state,
      toggleTrackLike({ track: mockTracks[0], userId: 10, isLiked: true }),
    );
    expect(state.favoriteTracks).toHaveLength(1);
    expect(state.currentTrack?.stared_user).toContain(10);
    expect(state.playlist[0].stared_user).toContain(10);

    // Повторно ставим лайк, когда он уже есть в списке
    const likedTrack = state.favoriteTracks[0];
    state = trackSliceReducer(
      state,
      toggleTrackLike({ track: likedTrack, userId: 10, isLiked: true }),
    );
    expect(state.favoriteTracks).toHaveLength(1);
    expect(state.favoriteTracks[0].stared_user).toEqual([10]);

    // Снимаем лайк
    state = trackSliceReducer(
      state,
      toggleTrackLike({ track: likedTrack, userId: 10, isLiked: false }),
    );

    expect(state.favoriteTracks).toHaveLength(0);
    expect(state.currentTrack?.stared_user).not.toContain(10);
  });

  it('setSearchQuery обновляет поисковый запрос', () => {
    const state = trackSliceReducer(undefined, setSearchQuery('Rock'));
    expect(state.searchQuery).toBe('Rock');
  });
});
