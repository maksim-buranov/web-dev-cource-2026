import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('переключается кликом по подписи', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Сохранять сессию" checked={false} onChange={onChange} />);
    await userEvent.click(screen.getByText('Сохранять сессию'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('показывает переданное состояние', () => {
    render(<Checkbox label="Сохранять сессию" checked onChange={vi.fn()} />);
    expect(screen.getByRole('checkbox', { name: 'Сохранять сессию' })).toBeChecked();
  });
});
