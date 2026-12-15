import axios, { AxiosError } from 'axios';
import { BASE_URL } from '@/app/services/constants'; // укажите ваш путь к BASE_URL

// Убираем лишние кавычки, если токен сохранялся через JSON.stringify
const cleanToken = (token: string | null): string =>
  token ? token.replace(/^"|"$/g, '') : '';

// Запрос на обновление access-токена по refresh-токену
export const refreshToken = async (): Promise<string> => {
  const rawRefresh =
    typeof window !== 'undefined' ? localStorage.getItem('refresh') : null;
  const refresh = cleanToken(rawRefresh);

  if (!refresh) {
    throw new Error('Refresh token не найден. Авторизуйтесь заново.');
  }

  const response = await axios.post(`${BASE_URL}/user/token/refresh/`, {
    refresh,
  });

  const newAccess: string = response.data.access;
  localStorage.setItem('access', newAccess);
  return newAccess;
};

// Универсальная обёртка для запросов с авторизацией
export const withReAuth = async <T>(
  apiFunction: (accessToken: string) => Promise<T>,
): Promise<T> => {
  const rawAccess =
    typeof window !== 'undefined' ? localStorage.getItem('access') : null;
  const access = cleanToken(rawAccess);

  try {
    // 1. Пробуем выполнить исходный запрос с текущим токеном
    return await apiFunction(access);
  } catch (error) {
    const axiosError = error as AxiosError;

    // 2. Если сервер вернул 401 — обновляем токен и повторяем запрос
    if (axiosError.response?.status === 401) {
      const newAccess = await refreshToken();
      return await apiFunction(newAccess);
    }

    // 3. Любую другую ошибку пробрасываем дальше
    throw error;
  }
};
