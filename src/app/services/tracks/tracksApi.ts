import axios from 'axios';
import { BASE_URL } from '../constants';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';
import { withReAuth } from '@/utils/withReAuth';

export interface SelectionData {
  _id: number;
  name: string;
  items: number[] | TrackTypes[];
  owner: number[];
  __v: number;
}
export const getTracks = (): Promise<TrackTypes[]> => {
  return axios.get(BASE_URL + '/catalog/track/all').then((res) => {
    return res.data.data;
  });
};

export const getSelectionById = (id: string): Promise<SelectionData> => {
  return axios.get(BASE_URL + `/catalog/selection/${id}/`).then((res) => {
    return res.data.data;
  });
};
export const getFavoriteTracks = (): Promise<TrackTypes[]> => {
  return withReAuth((accessToken) =>
    axios
      .get(`${BASE_URL}/catalog/track/favorite/all/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => res.data.data),
  );
};
// Поставить лайк треку
export const addLike = (trackId: number) => {
  return withReAuth((accessToken) =>
    axios.post(
      `${BASE_URL}/catalog/track/${trackId}/favorite/`,
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    ),
  );
};

// Убрать лайк с трека
export const removeLike = (trackId: number) => {
  return withReAuth((accessToken) =>
    axios.delete(`${BASE_URL}/catalog/track/${trackId}/favorite/`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }),
  );
};
