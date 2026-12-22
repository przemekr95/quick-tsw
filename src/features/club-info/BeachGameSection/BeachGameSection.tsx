import { BEACH_GAME_URL } from '../../../shared/utils/config';
import { ArrowLink } from '../ArrowLink';
import styles from './BeachGameSection.module.scss';

export function BeachGameSection() {
  return (
    <section aria-labelledby="plazowka-heading" className={styles.section} id="plazowka">
      {/* Ten sam cel co przycisk obok, więc dla klawiatury i czytników zostaje tylko przycisk. */}
      <a
        aria-hidden="true"
        className={styles.preview}
        href={BEACH_GAME_URL}
        rel="noopener noreferrer"
        tabIndex={-1}
        target="_blank"
      >
        <img
          alt=""
          className={styles.image}
          height={864}
          loading="lazy"
          src="/images/game/plazowka.jpg"
          width={1536}
        />
      </a>

      <div className={styles.copy}>
        <h2 className={styles.title} id="plazowka-heading">
          Zagraj online
        </h2>
        <p className={styles.lead}>
          Wciel się w zawodników Białej Gwiazdy i rozegraj własny mecz siatkówki plażowej.
          Skompletuj duet, wybierz poziom trudności i wykorzystaj umiejętności specjalne graczy. Gra
          działa w przeglądarce, na komputerze i telefonie.
        </p>
        <div className={styles.actions}>
          <ArrowLink href={BEACH_GAME_URL} variant="solid">
            Zagraj teraz
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
