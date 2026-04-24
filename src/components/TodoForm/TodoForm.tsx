import { useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import styles from './TodoForm.module.css';

interface Props {
  onAdd: (title: string) => boolean;
}

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(() => {
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Lütfen geçerli bir başlık girin');
      return;
    }
    if (trimmed.length > 100) {
      setError('Başlık 100 karakterden uzun olamaz');
      return;
    }
    setLoading(true);
    setError(null);
    const ok = onAdd(trimmed);
    if (ok) {
      setTitle('');
      setLoading(false);
    } else {
      setError('Görev eklenemedi');
      setLoading(false);
    }
  }, [title, onAdd]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  }, [handleSubmit]);

  return (
    <div>
      <form className={styles.form} onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
        <input
          type="text"
          className={styles.input}
          placeholder="Yeni görev ekle..."
          value={title}
          onChange={e => { setTitle(e.target.value); setError(null); }}
          onKeyDown={handleKeyDown}
          maxLength={100}
          aria-label="Görev başlığı"
          disabled={loading}
        />
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={loading || !title.trim()}
          aria-label="Görev ekle"
        >
          <Plus size={18} aria-hidden="true" />
          Ekle
        </button>
      </form>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}