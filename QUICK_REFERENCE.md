# 🚀 Quick Reference Guide

## Start Here
1. Read `README.md` (5 mins)
2. Review `PROJECT_COMPLETION_SUMMARY.md` (10 mins)
3. Set up Supabase (15 mins)
4. Install & run locally (5 mins)
5. Test features (5 mins)

**Total: 40 minutes to working MVP**

## File Structure Quick Map

```
olympiad-app/              Main project directory
├── src/
│   ├── main.tsx           ← Start here (entry point)
│   ├── app.tsx            ← Routes definition
│   ├── config/
│   │   └── supabase.ts    ← All backend calls
│   ├── context/           ← Global state (auth, dashboard)
│   ├── hooks/             ← Data fetching custom hooks
│   ├── components/        ← All React components
│   ├── types/             ← TypeScript interfaces
│   ├── utils/             ← Helper functions
│   └── styles/            ← CSS
├── index.html             ← HTML template
├── package.json           ← Dependencies
├── vite.config.ts         ← Build config
└── IMPLEMENTATION_GUIDE.md ← Detailed setup guide
```

## The 3 Most Important Files

### 1. `src/config/supabase.ts`
All database queries and mutations. Every `queryHelpers.*` function = one database operation.

### 2. `src/types/database.ts`
TypeScript interfaces. Must match Supabase schema exactly.

### 3. `src/components/dashboard/DashboardPage.tsx`
Main dashboard. Shows how to use hooks and display data.

## Common Tasks

### Add a new study session
```typescript
const { create, isSubmitting } = useCreateStudySession()
await create({
  subject_id: '...',
  date: '2024-06-28',
  duration_minutes: 60,
  notes: '...'
})
```

### Fetch study sessions
```typescript
const { data, loading, error, refetch } = useStudySessions(
  '2024-06-01',
  '2024-06-28'
)
```

### Display with loading state
```typescript
if (loading) return <Loading />
if (error) return <Error message={error} />
return <SessionList sessions={data} />
```

### Add a new page
1. Create component in `src/components/new-page/`
2. Add route in `src/app.tsx`
3. Add nav link in `src/components/AppShell.tsx`

## Environment Setup

### .env.local
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxx...
```

Get these from Supabase → Settings → API

## NPM Commands

```bash
npm run dev       # Start dev server (port 5173)
npm run build     # Build for production
npm run preview   # Preview production build
npm install       # Install dependencies
```

## Database Schema Essentials

All tables are user-owned (have user_id):
- `users` (parent)
- `study_sessions` (user_id, date, duration_minutes)
- `goals` (user_id, title, target_minutes, status)
- `tests` (user_id, name, score)
- `subjects` (user_id, name, color)
- `streaks` (user_id, 1:1 relationship)

## Component Pattern

Every page component follows this:
```typescript
const Page = () => {
  const { data, loading, error, refetch } = useDataHook()
  
  if (loading) return <Loading />
  if (error) return <Error message={error} />
  
  return (
    <div>
      <h1>Title</h1>
      {data.map(item => <Item key={item.id} {...item} />)}
      <Modal onSubmit={handleCreate} />
    </div>
  )
}
```

## Styling Cheat Sheet

### Colors
- `bg-slate-950` (darkest bg)
- `bg-blue-600` (primary button)
- `text-red-500` (error)
- `text-green-500` (success)

### Common Classes
- `p-6` (padding)
- `rounded-lg` (border radius)
- `border border-slate-800` (border)
- `hover:bg-slate-700` (hover)
- `transition-colors` (smooth change)

### Responsive
- `md:grid-cols-2` (2 columns on tablet+)
- `hidden md:block` (hidden on mobile)
- `text-sm md:text-base` (smaller on mobile)

## Debugging

### Check Supabase
1. Go to Supabase Dashboard
2. Table Editor → see data
3. SQL Editor → run test queries
4. Authentication → see users

### Check Errors
1. Browser console (F12)
2. Network tab (API calls)
3. Supabase logs (Logs section)

### Common Errors
- "Not authenticated" → Check auth.uid() in RLS
- "CORS error" → Use Supabase anon key
- "No data" → Check RLS allows SELECT
- "Blank dashboard" → Check database exists

## Git Commands (if using version control)

```bash
git init
git add .
git commit -m "Initial commit: Olympiad MVP"
git branch -M main
git remote add origin https://github.com/user/repo
git push -u origin main
```

## Deployment Preview

### Vercel (Easiest)
```bash
vercel link
vercel deploy --prod
```

### Netlify
```bash
npm run build
# Upload dist/ folder via web UI
```

### GitHub Pages
```bash
npm run build
# Enable Pages in repo settings
# Point to gh-pages branch or dist folder
```

## Key Dependencies

- **react@18**: UI framework
- **@supabase/supabase-js@2**: Backend client
- **tailwindcss@3**: Styling
- **typescript@5**: Type safety
- **vite@5**: Build tool

No additional state management, no UI library (building from scratch).

## Performance Tips

1. Use `useMemo` for expensive computations
2. Lazy load components with React.lazy()
3. Cache queries with useAsync caching
4. Avoid refetch on component mount
5. Use date range filters to limit data

## Security Checklist

- ✅ RLS policies enabled
- ✅ Anon key only (read + RLS)
- ✅ No passwords in code
- ✅ User data isolated by auth.uid()
- ✅ HTTPS enforced

## Next Level

### After MVP:
1. Add real-time with Supabase Realtime
2. Add storage for attachments
3. Add cron jobs for streak updates
4. Add Edge Functions for complex logic
5. Add Analytics

### Tools to try:
- Playwright (E2E testing)
- Vitest (Unit testing)
- Storybook (Component docs)
- Prettier (Code formatting)
- ESLint (Code quality)

## Time Estimates

| Task | Time |
|------|------|
| Setup Supabase | 15 mins |
| Setup local project | 5 mins |
| Test features | 5 mins |
| Implement Sessions page | 2 hours |
| Implement Goals page | 2 hours |
| Implement Tests page | 2 hours |
| Styling/polish | 1 hour |
| Deploy | 1 hour |
| **MVP Total** | **13 hours** |

## Contact & Help

### For Supabase questions
- [Supabase Docs](https://supabase.com/docs)
- [Discord Community](https://discord.supabase.com)

### For React questions
- [React Docs](https://react.dev)
- [React Discord](https://discord.gg/react)

### For this project
- Check IMPLEMENTATION_GUIDE.md
- Review code comments
- Check component JSDoc

---

**You've got this! Start with the setup, then implement the 3 pages. Each follows the same pattern.** 🚀
