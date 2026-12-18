'use client';
import Link from 'next/link';
import classNames from 'classnames';
import styles from './track.module.css';
import { TrackTypes as TrackType } from '@/app/sharedTypes/sharedTypes';
import { formatTime } from '@/utils/helper';
import { useAppDispatch, useAppSelector } from '@/store/store';
import {
  setCurrentPlaylist,
  setCurrentTrack,
} from '@/store/features/trackSlice';
import { useLikeTrack } from '@/hooks/useLikeTrack';

interface TrackProps {
  track: TrackType;
  playlist: TrackType[];
}

export default function Track({ track, playlist }: TrackProps) {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlay } = useAppSelector((state) => state.tracks);
  const { isLiked, isLoading, errorMsg, isAnimating, handleLike } =
    useLikeTrack(track);

  const isCurrentTrack = currentTrack?._id === track._id;

  const onClickTrack = () => {
    dispatch(setCurrentTrack(track));
    dispatch(setCurrentPlaylist(playlist));
  };
  return (
    <div onClick={onClickTrack} className={styles.playlist__item}>
      <div className={styles.playlist__track}>
        <div className={styles.track__title}>
          <div className={styles.track__titleImage}>
            {isCurrentTrack ? (
              <span
                className={classNames(styles.playingDot, {
                  [styles.playingDotActive]: isPlay,
                })}
              />
            ) : (
              <svg className={styles.track__titleSvg}>
                <use xlinkHref="/img/icon/sprite.svg#icon-note"></use>
              </svg>
            )}
          </div>
          <div className="track__title-text">
            <Link
              className={styles.track__titleLink}
              href=""
              onClick={(e) => e.preventDefault()}
            >
              {track.name} <span className={styles.track__titleSpan}></span>
            </Link>
          </div>
        </div>
        <div className={styles.track__author}>
          <Link
            className={styles.track__authorLink}
            href=""
            onClick={(e) => e.preventDefault()}
          >
            {track.author}
          </Link>
        </div>
        <div className={styles.track__album}>
          <Link
            className={styles.track__albumLink}
            href=""
            onClick={(e) => e.preventDefault()}
          >
            {track.album}{' '}
          </Link>
        </div>
        <div className={styles.track__time}>
          <button
            type="button"
            onClick={handleLike}
            disabled={isLoading}
            className={classNames(styles.track__likeBtn, {
              [styles.track__likeBtnActive]: isLiked,
              [styles.track__likeBtnAnimate]: isAnimating,
            })}
            aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
          >
            <svg className={styles.track__timeSvg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-like"></use>
            </svg>
          </button>

          {errorMsg && (
            <span className={styles.track__likeError}>{errorMsg}</span>
          )}

          <span className={styles.track__timeText}>
            {formatTime(track.duration_in_seconds)}
          </span>
        </div>
      </div>
    </div>
  );
}
