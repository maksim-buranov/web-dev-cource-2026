import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { Card } from '../components/Card';
import { LoginForm } from '../components/LoginForm';
import { Message } from '../components/Message';
import { SocialButtons } from '../components/SocialButtons';
import { useAuthStore } from '../store/authStore';

export function LoginPage(): ReactNode {
  const user = useAuthStore((state) => state.user);
  const message = useAuthStore((state) => state.message);
  const status = useAuthStore((state) => state.status);
  const showInfo = useAuthStore((state) => state.showInfo);

  // Уже вошли — сразу в личный кабинет
  if (user) return <Navigate to="/profile" replace />;

  return (
    <Card title="Вход в аккаунт">
      <SocialButtons
        onSelect={(_, name) => {
          showInfo(`Вход через ${name} пока не подключён`);
        }}
      />
      <LoginForm />
      <Message text={message} success={status === 'success'} />
    </Card>
  );
}
