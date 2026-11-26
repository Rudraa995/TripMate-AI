# TripMate AI - Agent Guidelines

## Project Overview
TripMate AI is a multi-agent travel planning app with a FastAPI backend (LangGraph) and a Next.js frontend. The frontend is being expanded into a full travel SaaS dashboard.

## Tech Stack
- Frontend: Next.js (App Router), React, TypeScript, Tailwind CSS
- Backend: FastAPI (Python) with LangGraph workflow (DO NOT MODIFY backend unless fixing bugs)
- Icons: lucide-react
- Charts: recharts
- Animations: framer-motion

## Development Restrictions (Frontend Phase)
- Frontend only. No backend changes, no database.
- Use mock data and local state. localStorage for demo persistence.
- Keep code structured for future backend integration.
- Every button/link/form must have meaningful frontend behavior.

## Design System
- Primary: #142B50 (Dark Navy)
- Secondary: #2563EB (Royal Blue)
- Accent: #FFB938 (Warm Yellow/Orange)
- Background: #F5F7FC
- Cards: White
- Text: Dark Navy / Muted Gray
- Rounded cards, soft shadows, consistent spacing.

## Project Structure
```
frontend/
  src/
    app/
      (dashboard)/          # route group for app layout
      page.tsx              # Dashboard
      chatbot/page.tsx
      planner/page.tsx
      destinations/page.tsx
      destinations/[id]/page.tsx
      budget/page.tsx
      trips/page.tsx
      trips/[id]/page.tsx
      tools/page.tsx
      profile/page.tsx
    components/
      layout/               # Sidebar, TopNavbar, AppLayout
      dashboard/
      chatbot/
      planner/
      destinations/
      budget/
      trips/
      tools/
      profile/
      common/
    lib/
      mockData.ts
      store.ts              # local state helpers
    types/
      index.ts
```

## Coding Conventions
- Use TypeScript.
- Use Tailwind CSS for styling.
- Use lucide-react for icons.
- Components in PascalCase.
- Keep components small and reusable.
- Use "use client" only when needed.

## Backend Integration
- Backend runs at http://127.0.0.1:8000
- Chatbot uses POST /api/travel with { message, thread_id }
- Do not break existing chatbot integration.

## Testing
- Run `npm run dev` in frontend/.
- Ensure no console errors.
- Test responsive layouts.
