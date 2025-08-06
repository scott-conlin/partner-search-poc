# Partner Search POC AI Agent Instructions

## Project Overview
This is a proof-of-concept application for searching and finding advisor/peer expertise within Salesforce Sales Cloud. Built with React + TypeScript + Vite + Tailwind CSS.

## Architecture

### Key Components
- `src/components/`
  - `SearchBar.tsx`: Search input component with real-time filtering
  - `SearchResults.tsx`: Grid layout for displaying advisor cards
  - `AdvisorCard.tsx`: Individual advisor card with availability status, expertise tags

### Data Flow
- Mock data stored in `src/data/mockData.ts`
- Search filtering happens client-side in `App.tsx`'s `handleSearch` function
- State management uses React hooks (no Redux/external state management)

### Type Definitions
- Core types defined in `src/types/advisor.ts`
- Key interfaces:
  ```typescript
  interface Advisor {
    id: string;
    name: string;
    title: string;
    expertise: string[];
    location: string;
    availability: 'Available' | 'Busy' | 'Away';
    rating: number;
    recentDeals: number;
  }
  ```

## Development Workflow

### Local Development
```bash
npm install    # Install dependencies
npm run dev    # Start dev server at localhost:5178
```

### Project Conventions
1. **TypeScript Patterns**
   - Use `type` imports for better verbatimModuleSyntax compatibility
   - Example: `import type { Advisor } from '../types/advisor'`

2. **Component Structure**
   - Functional components with TypeScript interfaces for props
   - Tailwind CSS for styling

3. **Search Implementation**
   - Case-insensitive matching
   - Searches across name, expertise tags, and location
   - Real-time filtering as user types

## Integration Points
- Currently uses mock data, designed to be replaced with API integration
- Search functionality in `App.tsx` showcases expected data transformation pattern
