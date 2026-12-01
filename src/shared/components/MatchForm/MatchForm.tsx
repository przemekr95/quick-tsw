import type { MatchFormResult } from '../../types/domain';
import styles from './MatchForm.module.scss';

interface MatchFormProps {
  /** Np. „Forma rywala”, „Nasza forma”. */
  label: string;
  /** Od najstarszego meczu: W – wygrana, P – porażka, „-” – brak meczu. */
  form: MatchFormResult[];
}

const resultClassName: Record<MatchFormResult, string> = {
  W: styles.win,
  P: styles.loss,
  '-': styles.none,
};

const resultLabel: Record<MatchFormResult, string> = {
  W: 'wygrana',
  P: 'porażka',
  '-': 'brak meczu',
};

/** Kafelki formy drużyny (W / P / –), od najstarszego meczu. */
export function MatchForm({ label, form }: MatchFormProps) {
  return (
    <div className={styles.form}>
      <p className={styles.label}>{label}</p>
      <ul aria-label={label} className={styles.list}>
        {form.map((result, index) => (
          <li
            className={resultClassName[result]}
            key={`${result}-${index}`}
            title={resultLabel[result]}
          >
            {result}
          </li>
        ))}
      </ul>
    </div>
  );
}
