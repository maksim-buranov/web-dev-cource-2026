import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Card } from '../components/Card';

export function NotFoundPage(): ReactNode {
  return (
    <Card title="Страница не найдена" className="welcome">
      <p>Такой страницы нет.</p>
      <Link to="/" className="btn">
        На страницу входа
      </Link>
    </Card>
  );
}
