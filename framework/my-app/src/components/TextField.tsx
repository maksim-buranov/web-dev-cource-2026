import {
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  hint?: string;
  /** Поле с ошибкой: красная рамка и aria-invalid */
  invalid?: boolean;
  /** Меняется при каждой новой ошибке — запускает «дрожание» заново */
  shakeKey?: number;
  ref?: Ref<HTMLInputElement>;
}

export function TextField({
  label,
  hint,
  invalid = false,
  shakeKey = 0,
  ref,
  className = '',
  ...rest
}: TextFieldProps): ReactNode {
  const id = useId();
  const hintId = `${id}-hint`;
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Перезапускаем анимацию «дрожания», даже если поле уже было с ошибкой
  useEffect(() => {
    const input = inputRef.current;
    if (!input || !invalid) return;
    input.classList.remove('shake');
    input.getBoundingClientRect(); // заставляем браузер пересчитать стили
    input.classList.add('shake');
  }, [invalid, shakeKey]);

  const setRefs = (element: HTMLInputElement | null): void => {
    inputRef.current = element;
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        {...rest}
        ref={setRefs}
        id={id}
        className={[className, invalid && 'error'].filter(Boolean).join(' ')}
        aria-invalid={invalid || undefined}
        aria-describedby={hint ? hintId : undefined}
      />
      {hint && (
        <small id={hintId} className="hint">
          {hint}
        </small>
      )}
    </>
  );
}
