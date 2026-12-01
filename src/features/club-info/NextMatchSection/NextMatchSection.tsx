import { useMatchCountdown } from '../../../shared/hooks';
import { MatchForm } from '../../../shared/components/MatchForm';
import type { MatchFormResult, UpcomingMatch } from '../../../shared/types/domain';
import {
  formatCompetitionLabel,
  formatKickoffLabel,
  MATCH_LOCATION_LABEL,
  toKickoffIso,
} from '../../../shared/utils/matchSchedule';
import styles from './NextMatchSection.module.scss';

interface NextMatchSectionProps {
  match: UpcomingMatch;
  form: MatchFormResult[];
}

export function NextMatchSection({ match, form }: NextMatchSectionProps) {
  const countdown = useMatchCountdown(toKickoffIso(match));

  return (
    <section
      aria-labelledby="najblizszy-mecz-heading"
      className={styles.section}
      id="najblizszy-mecz"
    >
      <div className={styles.copy}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{formatCompetitionLabel(match)}</p>
          <h2 className={styles.title} id="najblizszy-mecz-heading">
            <span className={styles.titlePrefix}>{'Najbliższy mecz: '}</span>
            {match.opponent}
          </h2>
        </div>
        <p className={styles.meta}>
          {formatKickoffLabel(match)} · {match.venue ?? MATCH_LOCATION_LABEL[match.location]}
        </p>
      </div>

      <div className={styles.details}>
        {countdown ? (
          <ul className={styles.countdown}>
            {countdown.map((item) => (
              <li key={item.label}>
                <p className={styles.countdownValue}>{item.value}</p>
                <span className={styles.countdownLabel}>{item.label}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.countdownPending}>Godzina meczu zostanie ogłoszona wkrótce.</p>
        )}

        <MatchForm form={form} label="Forma rywala" />
      </div>
    </section>
  );
}
