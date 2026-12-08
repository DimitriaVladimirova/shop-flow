import { Apple, Check, Croissant, Headphones } from 'lucide-react';
import type { ReactNode } from 'react';

const BENEFITS = [
  'Fresh food and everyday products',
  'Free standard delivery',
  'Live order tracking',
];

type AuthLayoutProps = {
  promoTitle: string;
  promoText: string;
  children: ReactNode;
};

export function AuthLayout({ promoTitle, promoText, children }: AuthLayoutProps) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-primary bg-white md:grid-cols-2">
      <div className="hidden flex-col gap-6 bg-primary p-12 text-white md:flex">
        <div className="flex gap-4 rounded-2xl bg-white p-6" aria-hidden="true">
          <div className="flex aspect-square flex-1 items-center justify-center rounded-lg bg-danger-faded">
            <Apple className="size-12 text-danger" />
          </div>
          <div className="flex aspect-square flex-1 items-center justify-center rounded-lg bg-danger-faded">
            <Croissant className="size-12 text-alert" />
          </div>
          <div className="flex aspect-square flex-1 items-center justify-center rounded-lg bg-light-gray-2">
            <Headphones className="size-12 text-dark" />
          </div>
        </div>
        <h2 className="font-bold text-h3">{promoTitle}</h2>
        <p className="text-paragraph">{promoText}</p>
        <ul className="flex flex-col gap-6">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3 text-h6 font-bold">
              <span className="flex size-6 items-center justify-center rounded-full bg-success">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-6 md:p-10">{children}</div>
    </div>
  );
}
