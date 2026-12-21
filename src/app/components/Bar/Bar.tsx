'use client';
import { ChangeEvent, useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './bar.module.css';
import classNames from 'classnames';
import { useAppDispatch, useAppSelector } from '@/store/store';
import {
  setIsPlay,
  setNextTrack,
  setPrevTrack,
  toggleShuffle,
} from '@/store/features/trackSlice';
import { getTimePanel } from '@/utils/helper';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';
import ProgressBar from '../ProgressBar/ProgressBar';
import { useLikeTrack } from '@/hooks/useLikeTrack';

export default function Bar() {
  const { currentTrack } = useAppSelector((state) => state.tracks);

  if (!currentTrack) return null;

  return <BarPlayer currentTrack={currentTrack} />;
}
function BarPlayer({ currentTrack }: { currentTrack: TrackTypes }) {
  const dispatch = useAppDispatch();
  const { isPlay, isShuffle } = useAppSelector((state) => state.tracks);
  const { isLiked, isLoading, errorMsg, isAnimating, handleLike } =
    useLikeTrack(currentTrack);

  const [isLoop, setIsLoop] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isLoadedTrack, setIsLoadedTrack] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number | undefined>(undefined);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.play().catch(() => {
      dispatch(setIsPlay(false));
    });
  }, [currentTrack._id, dispatch]);

  const onLoadStart = () => {
    setIsLoadedTrack(false);
    setCurrentTime(0);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlay) {
      audio.pause();
    } else {
      audio.play().catch(() => dispatch(setIsPlay(false)));
    }
  };

  const onToggleLoop = () => {
    setIsLoop((prev) => !prev);
  };
  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio) {
      setCurrentTime(audio.currentTime);
      if (!Number.isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    }
  };
  const onLoadedMetaData = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      if (!Number.isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
      setIsLoadedTrack(true);
    }
  };
  const onChangeProgress = (e: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (audio) {
      const inputTime = Number(e.target.value);
      audio.currentTime = inputTime;
      setCurrentTime(inputTime);
    }
  };
  const onPrevTrack = () => {
    dispatch(setPrevTrack());
  };

  const onNextTrack = () => {
    dispatch(setNextTrack());
  };
  const onToggleShuffle = () => {
    dispatch(toggleShuffle());
  };
  return (
    <div className={styles.bar}>
      <audio
        ref={audioRef}
        src={currentTrack.track_file}
        loop={isLoop}
        onLoadStart={onLoadStart}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetaData}
        onPlay={() => dispatch(setIsPlay(true))}
        onPause={() => dispatch(setIsPlay(false))}
        onEnded={onNextTrack}
      />

      <div className={styles.bar__content}>
        <div className={styles.bar__timeBlock}>
          {getTimePanel(currentTime, duration)}
        </div>
        <ProgressBar
          max={duration || 0}
          step={0.1}
          readOnly={!isLoadedTrack}
          value={currentTime}
          onChange={onChangeProgress}
        />
        <div className={styles.bar__playerBlock}>
          <div className={styles.bar__player}>
            <div className={styles.player__controls}>
              <div
                onClick={onPrevTrack}
                className={classNames(styles.player__btnPrev, styles.btn)}
              >
                <svg className={styles.player__btnPrevSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-prev"></use>
                </svg>
              </div>
              <div
                className={classNames(styles.player__btnPlay, styles.btn)}
                onClick={togglePlay}
              >
                <svg className={styles.player__btnPlaySvg}>
                  <use
                    xlinkHref={`/img/icon/sprite.svg#icon-${isPlay ? 'pause' : 'play'}`}
                  ></use>
                </svg>
              </div>
              <div
                onClick={onNextTrack}
                className={classNames(styles.player__btnNext, styles.btn)}
              >
                {' '}
                <svg className={styles.player__btnNextSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-next"></use>
                </svg>
              </div>
              <div
                onClick={onToggleLoop}
                className={classNames(
                  styles.player__btnRepeat,
                  styles.btnIcon,
                  { [styles.player__btnRepeatActive]: isLoop },
                )}
              >
                <svg className={styles.player__btnRepeatSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-repeat"></use>
                </svg>
              </div>
              <div
                onClick={onToggleShuffle}
                className={classNames(
                  styles.player__btnShuffle,
                  styles.btnIcon,
                  { [styles.player__btnShuffleActive]: isShuffle },
                )}
              >
                <svg className={styles.player__btnShuffleSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-shuffle"></use>
                </svg>
              </div>
            </div>

            <div className={styles.player__trackPlay}>
              <div className={styles.trackPlay__contain}>
                <div className={styles.trackPlay__image}>
                  <svg className={styles.trackPlay__svg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-note"></use>
                  </svg>
                </div>
                <div className={styles.trackPlay__author}>
                  <Link className={styles.trackPlay__authorLink} href="">
                    {currentTrack.name}
                  </Link>
                </div>
                <div className={styles.trackPlay__album}>
                  <Link className={styles.trackPlay__albumLink} href="">
                    {currentTrack.author}
                  </Link>
                </div>
              </div>

              <div className={styles.trackPlay__likeDis}>
                <button
                  type="button"
                  onClick={handleLike}
                  disabled={isLoading}
                  className={classNames(
                    styles.trackPlay__like,
                    styles.btnIcon,
                    {
                      [styles.trackPlay__likeActive]: isLiked,
                      [styles.trackPlay__likeAnimate]: isAnimating,
                    },
                  )}
                  aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
                >
                  <svg className={styles.trackPlay__likeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-like"></use>
                  </svg>
                </button>

                {errorMsg && (
                  <div className={styles.trackPlay__likeError}>{errorMsg}</div>
                )}
              </div>
            </div>
          </div>
          <div className={styles.bar__volumeBlock}>
            <div className={styles.volume__content}>
              <div className={styles.volume__image}>
                <svg className={styles.volume__svg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-volume"></use>
                </svg>
              </div>
              <div className={classNames(styles.volume__progress, styles.btn)}>
                <input
                  className={classNames(
                    styles.volume__progressLine,
                    styles.btn,
                  )}
                  type="range"
                  name="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => {
                    const newVolume = Number(e.target.value);
                    setVolume(newVolume);
                    if (audioRef.current) audioRef.current.volume = newVolume;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
