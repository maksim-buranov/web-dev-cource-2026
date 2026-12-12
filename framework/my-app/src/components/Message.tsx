import type { ReactNode } from 'react';

interface MessageProps {
  text: string;
  success?: boolean;
}

/** Сообщение пользователю. Скринридер зачитает его сам благодаря role="status" */
export function Message({ text, success = false }: MessageProps): ReactNode {
  return (
    <p className={success ? 'message success' : 'message'} role="status" aria-live="polite">
      {text}
    </p>
  );
}
