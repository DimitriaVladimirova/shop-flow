import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function Drawer({ open, onClose, title, footer, children }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="my-0 mr-0 ml-auto h-dvh max-h-none w-full sm:max-w-md bg-white p-0 backdrop:bg-dark/50"
    >
      <div className="items-center justify-between border-b border-light-gray-2 px-6 py-5">
        <div className="flex h-full flex-col ">
          <h2 id={titleId} className="text-h4 font-bold text-dark">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-second-text hover:bg-light-gray-1 hover:text-dark"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6">{children}</div>
        {footer && <div className="border-t border-light-gray-1 p-6">{footer}</div>}
      </div>
    </dialog>
  );
}
