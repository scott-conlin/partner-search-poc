import { type FocusArea, type CollaborationType } from '../types/advisor';
import { focusAreas, collaborationTypes } from '../data/mockData';

type SearchSidebarProps = {
  name: string;
  focusArea: FocusArea | '';
  collaborationType: CollaborationType | '';
  onNameChange: (value: string) => void;
  onFocusAreaChange: (value: FocusArea | '') => void;
  onCollaborationTypeChange: (value: CollaborationType | '') => void;
};

export const SearchSidebar = ({
  name,
  focusArea,
  collaborationType,
  onNameChange,
  onFocusAreaChange,
  onCollaborationTypeChange,
}: SearchSidebarProps) => {
  return (
    <aside className="w-1/4 min-w-[300px] p-4">
      <div className="card">
        <div className="border-b border-gray-200 pb-3 mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Search Peers</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="label">
              Search by Name
            </label>
            <input
              id="name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Enter name"
            />
          </div>

          <div>
            <label htmlFor="focusArea" className="label">
              Focus Area
            </label>
            <select
              id="focusArea"
              className="select"
              value={focusArea}
              onChange={(e) => onFocusAreaChange(e.target.value as FocusArea | '')}
            >
              <option value="">Select Focus Area</option>
              {focusAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="collaborationType" className="label">
              Collaboration Type
            </label>
            <select
              id="collaborationType"
              className={`select ${!focusArea ? 'opacity-50 cursor-not-allowed' : ''}`}
              value={collaborationType}
              onChange={(e) => onCollaborationTypeChange(e.target.value as CollaborationType | '')}
              disabled={!focusArea}
            >
              <option value="">Select Collaboration Type</option>
              {collaborationTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
};
