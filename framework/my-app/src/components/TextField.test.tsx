import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from './TextField';

describe('TextField', () => {
  it('связывает подпись и подсказку с полем', () => {
    render(<TextField label="Email" hint="Например: name@example.com" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('Например: name@example.com');
  });

  it('передаёт ввод в onChange', async () => {
    const onChange = vi.fn();
    render(<TextField label="Email" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Email'), 'a@b');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('без ошибки не помечено как неверное', () => {
    render(<TextField label="Email" />);
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-invalid');
  });

  it('с ошибкой подсвечивается и «дрожит»', () => {
    render(<TextField label="Email" invalid />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveClass('error', 'shake');
  });
});
