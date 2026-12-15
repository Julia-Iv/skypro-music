import axios from 'axios';
import { BASE_URL } from '../constants';
import { Track } from '@/app/sharedTypes/sharedTypes';

export interface SelectionData {
  _id: number;
  name: string;
  items: number[] | Track[];
  owner: number[];
  __v: number;
}
export const getTracks = (): Promise<Track[]> => {
  return axios.get(BASE_URL + '/catalog/track/all').then((res) => {
    return res.data.data;
  });
};

export const getSelectionById = (id: string): Promise<SelectionData> => {
  return axios.get(BASE_URL + `/catalog/selection/${id}/`).then((res) => {
    return res.data.data;
  });
};
export const getFavoriteTracks = (accessToken: string): Promise<Track[]> => {
  return axios
    .get(`${BASE_URL}/catalog/track/favorite/all/`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
    .then((res) => res.data.data);
};
// Поставить лайк треку
export const addLike = (trackId: number, accessToken: string) => {
  return axios.post(
    `${BASE_URL}/catalog/track/${trackId}/favorite/`,
    {}, // Пустое тело для POST-запроса в axios
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
};

// Убрать лайк с трека
export const removeLike = (trackId: number, accessToken: string) => {
  return axios.delete(`${BASE_URL}/catalog/track/${trackId}/favorite/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};
