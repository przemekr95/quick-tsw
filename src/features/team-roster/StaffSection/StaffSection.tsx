import type { StaffMember, StaffRole } from '../../../shared/types/domain';
import styles from './StaffSection.module.scss';

interface StaffSectionProps {
  staff: StaffMember[];
}

const roleGenitiveForm: Record<StaffRole, string> = {
  Trener: 'trenera',
  Statystyk: 'statystyka',
};

export function StaffSection({ staff }: StaffSectionProps) {
  return (
    <section aria-labelledby="sztab-heading" className={styles.section} id="sztab">
      <div className={styles.heading}>
        <h2 className={styles.title} id="sztab-heading">
          Sztab szkoleniowy
        </h2>
      </div>

      <ul className={styles.grid}>
        {staff.map((member) => (
          <li
            className={member.hoverPhotoSrc ? `${styles.card} ${styles.cardSwap}` : styles.card}
            key={`${member.role}-${member.lastName}`}
          >
            <img
              alt={`Zdjęcie ${roleGenitiveForm[member.role]} ${member.firstName} ${member.lastName}`}
              className={styles.image}
              loading="lazy"
              src={member.photoSrc}
            />
            {member.hoverPhotoSrc && (
              <img alt="" className={styles.hoverImage} loading="lazy" src={member.hoverPhotoSrc} />
            )}
            <div className={styles.meta}>
              <p className={styles.role}>{member.role}</p>
              <p className={styles.name}>
                {member.firstName} {member.lastName}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
