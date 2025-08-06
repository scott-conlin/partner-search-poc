import type { Advisor } from '../../data/mockData';
import styles from './SearchResults.module.css';

type SearchResultsProps = {
  advisors: Advisor[];
  selectedFocusArea: string;
};

export const SearchResults = ({ advisors, selectedFocusArea }: SearchResultsProps) => {
  const filteredAdvisors = selectedFocusArea
    ? advisors.filter(advisor =>
        advisor.collaborationAreas.some(area => area.focusArea === selectedFocusArea)
      )
    : advisors;

  return (
    <div className={styles.searchResults}>
      {filteredAdvisors.map(advisor => (
        <div key={advisor.id} className={styles.card}>
          <div className={styles.cardBody}>
            <div className={styles.advisorHeader}>
              <div className={styles.advisorInfo}>
                <h3>{advisor.name}</h3>
                <div className={styles.advisorMeta}>
                  {advisor.title} | {advisor.practiceName} | {advisor.location}
                </div>
              </div>
              <div className={styles.contactInfo}>
                <div>{advisor.email}</div>
                <div>{advisor.phone}</div>
              </div>
            </div>

            <div className={styles.collaborationSection}>
              {selectedFocusArea && (
                advisor.collaborationAreas
                  .filter(area => area.focusArea === selectedFocusArea)
                  .map(area => (
                    <div key={area.focusArea}>
                      <div className={styles.focusArea}>{area.focusArea}</div>
                      <div className={styles.collaborationTypes}>
                        {area.collaborationTypes.map(type => (
                          <span key={type} className={styles.collaborationType}>
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
