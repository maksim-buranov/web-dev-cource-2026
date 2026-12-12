import type { ReactNode } from 'react';
import { Link, Outlet } from 'react-router';
import { Snow } from './Snow';

/** Общий каркас всех страниц: шапка, контент, подвал, снег */
export function Layout(): ReactNode {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <header className="site-header">
        <Link to="/" className="logo">
          dodopizza
        </Link>
      </header>
      <main className="main" id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>© 2026, г. Пермь</p>
      </footer>
      <Snow />
    </>
  );
}
