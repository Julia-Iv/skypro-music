import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import ProgressBar from './ProgressBar';

describe('ProgressBar component', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('Корректно отрисовывает ползунок с переданными пропсами', () => {
    render(
      <ProgressBar
        max={180}
        value={45}
        step={0.01}
        onChange={mockOnChange}
        readOnly={false}
      />,
    );

    const slider = screen.getByRole('slider') as HTMLInputElement;

    expect(slider).toBeInTheDocument();
    expect(slider.type).toBe('range');
    expect(slider.min).toBe('0');
    expect(slider.max).toBe('180');
    expect(slider.value).toBe('45');
    expect(slider.step).toBe('0.01');
    expect(slider).not.toHaveAttribute('readonly');
  });

  it('Вызывает обработчик onChange при перетаскивании ползунка (перемотке)', () => {
    render(
      <ProgressBar
        max={180}
        value={45}
        step={0.01}
        onChange={mockOnChange}
        readOnly={false}
      />,
    );

    const slider = screen.getByRole('slider');

    fireEvent.change(slider, { target: { value: '90' } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });
  it('Устанавливает атрибут readonly при передаче readOnly={true}', () => {
    render(
      <ProgressBar
        max={180}
        value={0}
        step={0.01}
        onChange={mockOnChange}
        readOnly={true}
      />,
    );

    const slider = screen.getByRole('slider') as HTMLInputElement;

    expect(slider).toHaveAttribute('readonly');
  });
});
