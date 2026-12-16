import type { ReactNode } from 'react';

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ icon, title, description, action, className = '' }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center gap-4 py-12 text-center ${className}`}>
      {icon && (
        <div className="flex size-16 items-center justify-center rounded-full bg-light-gray-1 text-second-text">
          {icon}
        </div>
      )}
      <h3 className="text-h4 font-bold text-dark">{title}</h3>
      {description && <p className="text-paragraph text-second-text">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
