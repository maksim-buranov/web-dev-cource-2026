import type { ComponentProps, ReactNode } from 'react';

type ButtonVariant = 'default' | 'primary' | 'social';

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  /** Показывает спиннер и блокирует кнопку */
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'default',
  loading = false,
  type = 'button',
  className = '',
  disabled,
  children,
  ...rest
}: ButtonProps): ReactNode {
  const classes = [
    'btn',
    variant !== 'default' && `btn--${variant}`,
    loading && 'loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      disabled={disabled === true || loading}
      aria-busy={loading}
    >
      {children}
    </button>
  );
}
