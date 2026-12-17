import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';
import { CircleAlert } from 'lucide-react';
import { cn } from './cn';

const control =
  'h-12 w-full rounded-ui border bg-surface px-3.5 text-base text-ink placeholder:text-ink-muted/70 ' +
  'focus:outline-2 focus:outline-brand focus:-outline-offset-1 disabled:opacity-60';

interface FieldShellProps {
  id: string;
  label: string;
  optional?: boolean;
  help?: string;
  error?: string;
  children: ReactNode;
}

/** Label above, control, then help or error text below (error replaces help). */
function FieldShell({ id, label, optional, help, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label} {optional && <span className="font-normal text-ink-muted">(اختياري)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className="mt-1 flex items-center gap-1 text-xs text-bad" role="alert">
          <CircleAlert className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : (
        help && <p id={`${id}-msg`} className="mt-1 text-xs text-ink-muted">{help}</p>
      )}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  optional?: boolean;
  help?: string;
  error?: string;
  /** Left-to-right content inside the RTL page: phones, codes, emails. */
  ltr?: boolean;
}

export function Input({ label, optional, help, error, ltr, className, id, ...rest }: InputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell id={fieldId} label={label} optional={optional} help={help} error={error}>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? `${fieldId}-msg` : undefined}
        className={cn(control, error ? 'border-bad' : 'border-line', ltr && 'ltr text-left', className)}
        {...rest}
      />
    </FieldShell>
  );
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  optional?: boolean;
  help?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
}

export function Select({ label, optional, help, error, options, placeholder, className, id, ...rest }: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell id={fieldId} label={label} optional={optional} help={help} error={error}>
      <select
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? `${fieldId}-msg` : undefined}
        className={cn(control, error ? 'border-bad' : 'border-line', className)}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </FieldShell>
  );
}
