import { useEffect, useRef, type MouseEvent as ReactMouseEvent } from 'react';

type Props = {
  html: string | null;
  label: string;
  onClose: () => void;
};

/** Case files and the full work history, kept as the HTML they were written in. */
export function Sheet({ html, label, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (html && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      dialog.scrollTo({ top: 0 });
    }
    if (!html && dialog.open) dialog.close();
  }, [html]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, [onClose]);

  const onClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('.sheet-close')) {
      onClose();
      return;
    }
    const tab = target.closest<HTMLButtonElement>('[role="tab"]');
    if (tab) {
      const list = tab.closest('.tabs');
      if (!list) return;
      const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = !selected;
      });
    }
  };

  return (
    <dialog ref={dialogRef} className="sheet" aria-label={label}>
      <div className="sheet-panel">
        <div className="sheet-body" onClick={onClick} dangerouslySetInnerHTML={{ __html: html ?? '' }} />
      </div>
    </dialog>
  );
}
