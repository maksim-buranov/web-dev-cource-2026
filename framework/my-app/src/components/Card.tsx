import { useId, type ReactNode } from 'react';

interface CardProps {
  title: string;
  className?: string;
  children: ReactNode;
}

export function Card({ title, className = '', children }: CardProps): ReactNode {
  const titleId = useId();

  return (
    <section className={`card ${className}`.trim()} aria-labelledby={titleId}>
      <h1 id={titleId}>{title}</h1>
      {children}
    </section>
  );
}
