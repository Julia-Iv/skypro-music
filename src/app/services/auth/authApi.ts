import axios from 'axios';
import { BASE_URL } from '../constants';

type authUserProps = {
  email: string;
  password: string;
};

type authUserReturn = {
  email: string;
  username: string;
  _id: number;
};
type registerUserProps = {
  email: string;
  password: string;
  username: string;
};
export const authUser = (data: authUserProps): Promise<authUserReturn> => {
  return axios
    .post(BASE_URL + '/user/login/', data, {
      headers: { 'content-type': 'application/json' },
    })
    .then((res) => res.data);
};
export const registerUser = (
  data: registerUserProps,
): Promise<authUserReturn> => {
  return axios
    .post(BASE_URL + '/user/signup/', data, {
      headers: { 'content-type': 'application/json' },
    })
    .then((res) => res.data);
};
