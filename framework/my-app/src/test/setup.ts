import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Очищаем DOM и хранилища после каждого теста
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});
