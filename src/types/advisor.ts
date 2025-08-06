export type CollaborationType = 
  | 'Mentoring'
  | 'Project Collaboration'
  | 'Knowledge Sharing'
  | 'Peer Review'
  | 'Workshop Facilitation';

export type FocusArea = 
  | 'Sales Strategy'
  | 'Account Management'
  | 'Business Development'
  | 'Sales Operations'
  | 'Channel Sales'
  | 'Inside Sales'
  | 'Field Sales';

export type CollaborationArea = {
  focusArea: FocusArea;
  collaborationTypes: CollaborationType[];
};

export type Availability = 'Available' | 'Busy' | 'Away';

export interface Advisor {
  id: string;
  name: string;
  title: string;
  expertise: string[];
  location: string;
  availability: Availability;
  rating: number;
  recentDeals: number;
}
