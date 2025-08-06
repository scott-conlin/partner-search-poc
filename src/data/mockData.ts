import { Advisor, CollaborationType, FocusArea } from '../types/advisor';

export const mockAdvisors: Advisor[] = [
  {
    id: '1',
    name: 'Jennifer Martinez',
    title: 'Senior Financial Advisor',
    practiceName: 'Martinez Wealth Strategies',
    location: 'Austin, TX',
    email: 'jennifer.m@example.com',
    phone: '(512) 555-0123',
    collaborationAreas: [
      {
        focusArea: 'Sales Operations',
        collaborationTypes: ['Mentoring', 'Knowledge Sharing', 'Workshop Facilitation']
      },
      {
        focusArea: 'Business Development',
        collaborationTypes: ['Project Collaboration']
      }
    ]
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Managing Director',
    practiceName: 'Chen Financial Group',
    location: 'San Francisco, CA',
    email: 'mchen@example.com',
    phone: '(415) 555-0456',
    collaborationAreas: [
      {
        focusArea: 'Sales Operations',
        collaborationTypes: ['Project Collaboration', 'Peer Review']
      },
      {
        focusArea: 'Sales Strategy',
        collaborationTypes: ['Mentoring']
      }
    ]
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    title: 'Practice Manager',
    practiceName: 'Johnson Advisory Services',
    location: 'Chicago, IL',
    email: 'sjohnson@example.com',
    phone: '(312) 555-0789',
    collaborationAreas: [
      {
        focusArea: 'Sales Operations',
        collaborationTypes: ['Workshop Facilitation', 'Knowledge Sharing']
      }
    ]
  }
] as const;

export const focusAreas: FocusArea[] = [
  'Sales Strategy',
  'Account Management',
  'Business Development',
  'Sales Operations',
  'Channel Sales',
  'Inside Sales',
  'Field Sales'
];

export const collaborationTypes: CollaborationType[] = [
  'Mentoring',
  'Project Collaboration',
  'Knowledge Sharing',
  'Peer Review',
  'Workshop Facilitation'
];
