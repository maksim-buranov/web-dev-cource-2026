import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('по умолчанию — обычная кнопка type="button"', () => {
    render(<Button>Нажми</Button>);
    expect(screen.getByRole('button', { name: 'Нажми' })).toHaveAttribute('type', 'button');
  });

  it('вызывает onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Нажми</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('в состоянии загрузки заблокирована и сообщает об этом скринридеру', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Войти
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveClass('loading');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('добавляет класс варианта', () => {
    render(<Button variant="primary">Войти</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn', 'btn--primary');
  });
});
