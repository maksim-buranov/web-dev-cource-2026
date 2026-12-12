import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SocialButtons } from './SocialButtons';

describe('SocialButtons', () => {
  it('показывает кнопки в группе с заголовком', () => {
    render(<SocialButtons onSelect={vi.fn()} />);
    const group = screen.getByRole('group', { name: 'Войти с помощью соцсетей' });
    expect(group).toContainElement(screen.getByRole('button', { name: /Google/ }));
    expect(group).toContainElement(screen.getByRole('button', { name: /Яндекс/ }));
  });

  it('сообщает, какой провайдер выбран', async () => {
    const onSelect = vi.fn();
    render(<SocialButtons onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: /Яндекс/ }));
    expect(onSelect).toHaveBeenCalledWith('yandex', 'Яндекс');
  });
});
