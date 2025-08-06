import type { Advisor } from '../types/advisor';

interface AdvisorCardProps {
  advisor: Advisor;
}

export const AdvisorCard = ({ advisor }: AdvisorCardProps) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{advisor.name}</h3>
          <p className="text-gray-600">{advisor.title}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-sm ${
          advisor.availability === 'Available' ? 'bg-green-100 text-green-800' :
          advisor.availability === 'Busy' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {advisor.availability}
        </span>
      </div>
      
      <div className="mt-3">
        <p className="text-gray-600">{advisor.location}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {advisor.expertise.map((skill, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
        <div>Rating: {advisor.rating}/5.0</div>
        <div>{advisor.recentDeals} recent deals</div>
      </div>
    </div>
  );
};
