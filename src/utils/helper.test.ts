import { TrackTypes } from '@/app/sharedTypes/sharedTypes';
import {
  filterAndSortTracks,
  formatTime,
  getTimePanel,
  getUniqueValueByKey,
} from './helper';

const mockTracks: TrackTypes[] = [
  {
    _id: 1,
    name: 'Track One',
    author: 'Author A',
    release_date: '2020-01-01',
    genre: ['Rock', 'Indie'],
    duration_in_seconds: 125,
    album: 'Album 1',
    logo: null,
    track_file: 'https://example.com',
    stared_user: [],
  },
  {
    _id: 2,
    name: 'Track Two',
    author: 'Author B',
    release_date: '2021-01-01',
    genre: ['Rock', 'Pop'],
    duration_in_seconds: 200,
    album: 'Album 2',
    logo: null,
    track_file: 'https://example.com',
    stared_user: [],
  },
  {
    _id: 3,
    name: 'Track Three',
    author: 'Author A',
    release_date: '2022-01-01',
    genre: ['Indie', ''],
    duration_in_seconds: 180,
    album: '',
    logo: null,
    track_file: 'https://example.com',
    stared_user: [],
  },
];
describe('getUniqueValueByKey', () => {
  it('Извлекает уникальные значения для строкового поля без дублей', () => {
    expect(getUniqueValueByKey(mockTracks, 'author')).toEqual([
      'Author A',
      'Author B',
    ]);
  });

  it('Извлекает уникальные значения из поля-массива жанров без дублей', () => {
    expect(getUniqueValueByKey(mockTracks, 'genre')).toEqual([
      'Rock',
      'Indie',
      'Pop',
    ]);
  });

  it('Игнорирует пустые строковые значения', () => {
    expect(getUniqueValueByKey(mockTracks, 'album')).toEqual([
      'Album 1',
      'Album 2',
    ]);
  });

  it('Возвращает пустой массив, если передан пустой массив треков', () => {
    expect(getUniqueValueByKey([], 'author')).toEqual([]);
  });

  it('Игнорирует нестроковые поля (числа, null)', () => {
    expect(getUniqueValueByKey(mockTracks, '_id')).toEqual([]);
    expect(getUniqueValueByKey(mockTracks, 'logo')).toEqual([]);
  });
});

describe('formatTime', () => {
  it('Добавление нуля если секунд < 10', () => {
    expect(formatTime(61)).toBe('1:01');
  });
  it('Форматирует время < 1 минуты', () => {
    expect(formatTime(35)).toBe('0:35');
  });
  it('Обрабатывает 0 секунд', () => {
    expect(formatTime(0)).toBe('0:00');
  });
});

describe('getTimePanel', () => {
  it('Возвращает отформатированное время, если totalTime задано', () => {
    expect(getTimePanel(61, 205)).toBe('1:01 / 3:25');
    expect(getTimePanel(0, 120)).toBe('0:00 / 2:00');
  });

  it('Возвращает undefined, если totalTime равно undefined или 0', () => {
    expect(getTimePanel(0, undefined)).toBeUndefined();
    expect(getTimePanel(35, undefined)).toBeUndefined();
    expect(getTimePanel(0, 0)).toBeUndefined();
  });
});
describe('formatTime', () => {
  it('Добавление нуля если секунд < 10', () => {
    expect(formatTime(61)).toBe('1:01');
  });
  it('Форматирует время < 1 минуты', () => {
    expect(formatTime(35)).toBe('0:35');
  });
  it('Обрабатывает 0 секунд', () => {
    expect(formatTime(0)).toBe('0:00');
  });
});
describe('filterAndSortTracks', () => {
  it('Возвращает исходный порядок при пустом запросе, пустых фильтрах и сортировке "По умолчанию"', () => {
    const result = filterAndSortTracks(mockTracks, '', [], [], 'По умолчанию');
    expect(result).toEqual(mockTracks);
  });

  it('Ищет по названию и автору без учёта регистра и пробелов по краям', () => {
    const byName = filterAndSortTracks(
      mockTracks,
      '  tRaCk tWo  ',
      [],
      [],
      'По умолчанию',
    );
    expect(byName).toEqual([mockTracks[1]]);

    const byAuthor = filterAndSortTracks(
      mockTracks,
      '  author b ',
      [],
      [],
      'По умолчанию',
    );
    expect(byAuthor).toEqual([mockTracks[1]]);
  });

  it('Фильтрует треки по выбранному автору', () => {
    const result = filterAndSortTracks(
      mockTracks,
      '',
      ['Author A'],
      [],
      'По умолчанию',
    );
    expect(result).toEqual([mockTracks[0], mockTracks[2]]);
  });

  it('Фильтрует треки по выбранному жанру', () => {
    const result = filterAndSortTracks(
      mockTracks,
      '',
      [],
      ['Pop'],
      'По умолчанию',
    );
    expect(result).toEqual([mockTracks[1]]);
  });

  it('Фильтрует треки одновременно по автору и жанру', () => {
    const result = filterAndSortTracks(
      mockTracks,
      '',
      ['Author A'],
      ['Rock'],
      'По умолчанию',
    );
    expect(result).toEqual([mockTracks[0]]);
  });

  it('Сортирует треки по дате: "Сначала новые"', () => {
    const result = filterAndSortTracks(mockTracks, '', [], [], 'Сначала новые');
    expect(result.map((t) => t._id)).toEqual([3, 2, 1]);
  });

  it('Сортирует треки по дате: "Сначала старые"', () => {
    const result = filterAndSortTracks(
      mockTracks,
      '',
      [],
      [],
      'Сначала старые',
    );
    expect(result.map((t) => t._id)).toEqual([1, 2, 3]);
  });

  it('Возвращает пустой массив, если ничего не найдено', () => {
    const result = filterAndSortTracks(
      mockTracks,
      'Несуществующий трек',
      ['Author A'],
      ['Pop'],
      'По умолчанию',
    );
    expect(result).toEqual([]);
  });
});
