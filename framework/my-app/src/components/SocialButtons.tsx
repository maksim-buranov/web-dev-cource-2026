import { useId, type ReactNode } from 'react';
import type { SocialProvider } from '../lib/types';
import { Button } from './Button';

const PROVIDERS: { id: SocialProvider; name: string; icon: string }[] = [
  { id: 'google', name: 'Google', icon: 'G' },
  { id: 'yandex', name: 'Яндекс', icon: 'Я' },
];

interface SocialButtonsProps {
  onSelect: (provider: SocialProvider, name: string) => void;
}

export function SocialButtons({ onSelect }: SocialButtonsProps): ReactNode {
  const titleId = useId();

  return (
    <>
      <h2 id={titleId}>Войти с помощью соцсетей</h2>
      <div className="social" role="group" aria-labelledby={titleId}>
        {PROVIDERS.map((provider) => (
          <Button
            key={provider.id}
            variant="social"
            data-provider={provider.id}
            onClick={() => {
              onSelect(provider.id, provider.name);
            }}
          >
            <span aria-hidden="true">{provider.icon}</span> Войти через {provider.name}
          </Button>
        ))}
      </div>
    </>
  );
}
