import styles from './SearchSidebar.module.css';

const focusAreas = [
  'Select Focus Area',
  'Sales Strategy',
  'Account Management',
  'Business Development',
  'Sales Operations',
  'Channel Sales',
  'Inside Sales',
  'Field Sales',
];

const collaborationTypes = [
  'Select Collaboration Type',
  'Mentoring',
  'Project Collaboration',
  'Knowledge Sharing',
  'Peer Review',
  'Workshop Facilitation',
];

type SearchSidebarProps = {
  name: string;
  focusArea: string;
  collaborationType: string;
  onNameChange: (value: string) => void;
  onFocusAreaChange: (value: string) => void;
  onCollaborationTypeChange: (value: string) => void;
}

export const SearchSidebar = ({
  name,
  focusArea,
  collaborationType,
  onNameChange,
  onFocusAreaChange,
  onCollaborationTypeChange,
}: SearchSidebarProps) => (
  <aside className={styles.sidebar}>
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Search Peers</h2>
      </div>
      
      <div className={styles.formElement}>
        <label className={styles.label} htmlFor="name">
          Search by Name
        </label>
        <input
          className="slds-input"
          id="name"
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Enter name"
        />
      </div>

      <div className={styles.formElement}>
        <label className={styles.label} htmlFor="focusArea">
          Focus Area
        </label>
        <select
          className="slds-select"
          id="focusArea"
          value={focusArea}
          onChange={(e) => onFocusAreaChange(e.target.value)}
        >
          {focusAreas.map((area) => (
            <option key={area} value={area === 'Select Focus Area' ? '' : area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      <div className={`${styles.formElement} ${!focusArea ? styles.disabled : ''}`}>
        <label className={styles.label} htmlFor="collaborationType">
          Collaboration Type
        </label>
        <select
          className="slds-select"
          id="collaborationType"
          value={collaborationType}
          onChange={(e) => onCollaborationTypeChange(e.target.value)}
          disabled={!focusArea}
        >
          {collaborationTypes.map((type) => (
            <option key={type} value={type === 'Select Collaboration Type' ? '' : type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  </aside>
);
};
