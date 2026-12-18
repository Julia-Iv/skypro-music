import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { TrackTypes } from '@/app/sharedTypes/sharedTypes';
import { data } from '@/data';
import Track from './Track';
import ReduxProvider from '@/store/ReduxProvider';

const mockTracs: TrackTypes[] = data;
const mockTrack: TrackTypes = data[0];

describe('Track component', () => {
  it('Отрисовка данных трека', () => {
    render(
      <ReduxProvider>
        <Track track={mockTrack} playlist={mockTracs} />
      </ReduxProvider>,
    );
    expect(screen.getAllByText(mockTrack.name).length).toBeGreaterThan(0);
    expect(screen.getAllByText(mockTrack.author).length).toBeGreaterThan(0);
    expect(screen.getAllByText(mockTrack.album).length).toBeGreaterThan(0);
  });
});
