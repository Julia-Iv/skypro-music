import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import Search from './Search';
import ReduxProvider from '@/store/ReduxProvider';
import { usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/music/main'),
}));

describe('Search component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Отрисовка поля поиска', () => {
    render(
      <ReduxProvider>
        <Search />
      </ReduxProvider>,
    );
    const searchInput = screen.getByPlaceholderText('Поиск');
    expect(searchInput).toBeInTheDocument();
  });

  it('Обновляет значение в поле при вводе текста пользователем', () => {
    render(
      <ReduxProvider>
        <Search />
      </ReduxProvider>,
    );

    const searchInput = screen.getByPlaceholderText(
      'Поиск',
    ) as HTMLInputElement;

    fireEvent.change(searchInput, { target: { value: 'Chase' } });

    expect(searchInput.value).toBe('Chase');
  });
  it('Очищает поле поиска при переходе на другую страницу', () => {
    (usePathname as jest.Mock).mockReturnValue('/music/main');

    const { rerender } = render(
      <ReduxProvider>
        <Search />
      </ReduxProvider>,
    );

    const searchInput = screen.getByPlaceholderText(
      'Поиск',
    ) as HTMLInputElement;

    // Вводим текст
    fireEvent.change(searchInput, { target: { value: 'Rock' } });
    expect(searchInput.value).toBe('Rock');

    // Имитируем переход на страницу «Мой плейлист»
    (usePathname as jest.Mock).mockReturnValue('/music/my');
    rerender(
      <ReduxProvider>
        <Search />
      </ReduxProvider>,
    );

    expect(searchInput.value).toBe('');
  });
});
