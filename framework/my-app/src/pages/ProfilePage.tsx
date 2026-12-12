import { useEffect, useRef, type ReactNode } from 'react';
import { Navigate } from 'react-router';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Message } from '../components/Message';
import { useAuthStore } from '../store/authStore';

export function ProfilePage(): ReactNode {
  const user = useAuthStore((state) => state.user);
  const message = useAuthStore((state) => state.message);
  const logout = useAuthStore((state) => state.logout);
  const logoutRef = useRef<HTMLButtonElement>(null);

  // Фокус на кнопку «Выйти», чтобы клавиатурой было понятно, где мы
  useEffect(() => {
    logoutRef.current?.focus();
  }, []);

  // Не вошли — отправляем на страницу входа
  if (!user) return <Navigate to="/" replace />;

  return (
    <Card title="Личный кабинет" className="welcome">
      <p>
        Вы вошли как <strong>{user.email}</strong>
      </p>
      <Button ref={logoutRef} onClick={logout}>
        Выйти
      </Button>
      <Message text={message} success />
    </Card>
  );
}
