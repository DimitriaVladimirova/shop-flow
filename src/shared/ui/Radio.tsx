import type { ComponentProps } from 'react';

type RadioProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string;
};

export function Radio({ label, className = '', ...rest }: RadioProps) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 text-paragraph text-dark ${className}`}
    >
      <input className="size-4 cursor-pointer accent-primary" {...rest} type="radio" />
      {label}
    </label>
  );
}
