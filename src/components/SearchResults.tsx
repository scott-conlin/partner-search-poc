import { type Advisor, type CollaborationType, type FocusArea } from '../types/advisor';

type SearchResultsProps = {
  advisors: Advisor[];
  selectedFocusArea: FocusArea | '';
  selectedCollaborationType: CollaborationType | '';
};

export const SearchResults = ({
  advisors,
  selectedFocusArea,
  selectedCollaborationType,
}: SearchResultsProps) => {
  const filteredAdvisors = advisors.filter(advisor => {
    const matchesFocusArea = selectedFocusArea
      ? advisor.collaborationAreas.some(area => area.focusArea === selectedFocusArea)
      : true;

    const matchesCollaborationType = selectedFocusArea && selectedCollaborationType
      ? advisor.collaborationAreas
          .find(area => area.focusArea === selectedFocusArea)
          ?.collaborationTypes.includes(selectedCollaborationType)
      : true;

    return matchesFocusArea && matchesCollaborationType;
  });

  return (
    <main className="flex-1 p-4">
      <div className="space-y-4">
        {filteredAdvisors.map(advisor => (
          <div key={advisor.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary">{advisor.name}</h3>
                <div className="text-sm text-text-secondary">
                  {advisor.title} | {advisor.practiceName} | {advisor.location}
                </div>
              </div>
              <div className="text-sm text-right text-text-secondary">
                <div>{advisor.email}</div>
                <div>{advisor.phone}</div>
              </div>
            </div>

            {selectedFocusArea && (
              <div className="border-t border-gray-200 pt-4">
                {advisor.collaborationAreas
                  .filter(area => area.focusArea === selectedFocusArea)
                  .map(area => (
                    <div key={area.focusArea}>
                      <div className="text-sm font-semibold mb-2">{area.focusArea}</div>
                      <div className="flex flex-wrap gap-2">
                        {area.collaborationTypes.map(type => (
                          <span
                            key={type}
                            className={`
                              px-2 py-1 text-xs rounded-md
                              ${selectedCollaborationType === type
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-text-secondary'
                              }
                            `}
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};
