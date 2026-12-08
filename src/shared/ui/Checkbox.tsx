import type { ComponentProps } from 'react';

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string;
};

export function Checkbox({ label, className = '', ...rest }: CheckboxProps) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 text-paragraph text-dark ${className}`}
    >
      <input className="size-4 cursor-pointer accent-primary" {...rest} type="checkbox" />
      {label}
    </label>
  );
}
