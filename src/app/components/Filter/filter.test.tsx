import { data } from '@/data';
import Filter from './Filter';
import { screen, fireEvent, render } from '@testing-library/react';

describe('Filter component', () => {
  const mockOnSelectAuthor = jest.fn();
  const mockOnSelectGenre = jest.fn();
  const mockOnSelectSort = jest.fn();

  const defaultProps = {
    tracks: data,
    selectedAuthors: [],
    onSelectAuthor: mockOnSelectAuthor,
    selectedGenres: [],
    onSelectGenre: mockOnSelectGenre,
    sortOrder: 'По умолчанию',
    onSelectSort: mockOnSelectSort,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('строит список уникальных авторов из tracks и вызывает onSelectAuthor при клике', () => {
    render(<Filter {...defaultProps} />);

    fireEvent.click(screen.getByText('исполнителю'));

    const authorItem = screen.getByText('Alexander Nakarada');
    expect(authorItem).toBeInTheDocument();
    expect(screen.getByText('Kevin Macleod')).toBeInTheDocument();
    fireEvent.click(authorItem);
    expect(mockOnSelectAuthor).toHaveBeenCalledTimes(1);
    expect(mockOnSelectAuthor).toHaveBeenCalledWith('Alexander Nakarada');
  });

  it('строит список уникальных жанров из tracks и вызывает onSelectGenre при клике', () => {
    render(<Filter {...defaultProps} />);

    fireEvent.click(screen.getByText('жанру'));

    const genreItems = screen.getAllByText('Классическая музыка');
    expect(genreItems).toHaveLength(1);

    fireEvent.click(genreItems[0]);
    expect(mockOnSelectGenre).toHaveBeenCalledTimes(1);
    expect(mockOnSelectGenre).toHaveBeenCalledWith('Классическая музыка');
  });

  it('вызывает onSelectSort с нужным значением при выборе сортировки', () => {
    render(<Filter {...defaultProps} />);

    fireEvent.click(screen.getByText('году выпуска'));

    const sortOption = screen.getByText('Сначала новые');
    expect(sortOption).toBeInTheDocument();

    fireEvent.click(sortOption);
    expect(mockOnSelectSort).toHaveBeenCalledTimes(1);
    expect(mockOnSelectSort).toHaveBeenCalledWith('Сначала новые');
  });

  it('подсвечивает выбранные пункты и отображает счётчик выбранных значений', () => {
    render(
      <Filter
        {...defaultProps}
        selectedAuthors={['Alexander Nakarada', 'Kevin Macleod']}
        selectedGenres={['Классическая музыка']}
        sortOrder="Сначала новые"
      />,
    );

    const authorButton = screen.getByText('исполнителю');
    const genreButton = screen.getByText('жанру');
    const yearButton = screen.getByText('году выпуска');

    // Проверяем подсветку активных кнопок фильтра
    expect(authorButton).toHaveClass('active');
    expect(genreButton).toHaveClass('active');
    expect(yearButton).toHaveClass('active');

    // Проверяем счётчики выбранных значений
    const authorBadge = screen.getByText('2');
    const genreBadge = screen.getByText('1');
    expect(authorBadge).toHaveClass('filter__badge');
    expect(genreBadge).toHaveClass('filter__badge');

    // Проверяем подсветку выбранного автора в списке
    fireEvent.click(authorButton);
    expect(screen.getByText('Alexander Nakarada')).toHaveClass('selected');
    expect(screen.getByText('Frank Schroter')).not.toHaveClass('selected');

    // Проверяем подсветку выбранного жанра в списке
    fireEvent.click(genreButton);
    expect(screen.getByText('Классическая музыка')).toHaveClass('selected');

    // Проверяем подсветку выбранной сортировки в списке
    fireEvent.click(yearButton);
    expect(screen.getByText('Сначала новые')).toHaveClass('selected');
    expect(screen.getByText('Сначала старые')).not.toHaveClass('selected');
  });
});
