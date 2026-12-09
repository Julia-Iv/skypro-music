import axios from 'axios';
import { BASE_URL } from '../constants';
import { Track } from '@/app/sharedTypes/sharedTypes';

export const getTracks = (): Promise<Track[]> => {
  return axios.get(BASE_URL + '/catalog/track/all').then((res) => {
    return res.data.data;
  });
};
