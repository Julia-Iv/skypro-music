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
