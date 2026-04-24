import { useEffect, useCallback, useRef } from 'react';
import styles from './ConfirmModal.module.css';

interface Props {
  open: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ open, message, onConfirm, onCancel }: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => cancelRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onCancel();
  }, [onCancel]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.modal}>
        <p className={styles.message} id="modal-title">{message}</p>
        <div className={styles.buttons}>
          <button
            ref={cancelRef}
            className={styles.cancelBtn}
            onClick={onCancel}
            type="button"
          >
            Vazgeç
          </button>
          <button
            className={styles.confirmBtn}
            onClick={onConfirm}
            type="button"
            aria-label="Görevi sil"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
}