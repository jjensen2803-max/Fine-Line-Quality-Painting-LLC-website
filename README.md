# Fine Line Quality Painting Website

A modern, full-stack React + Express + tRPC web application for a professional painting services company.

## Quick Start

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+

### Installation & Setup

```bash
# Install dependencies
pnpm install

# Set up environment variables (see Environment Variables section below)
# Copy .env.example to .env.local and fill in required values

# Push database schema
pnpm db:push

# Start development server
pnpm dev
```

The dev server will start at `http://localhost:3000`

## Project Structure

```
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/              # Utilities (tRPC client, helpers)
│   │   ├── _core/hooks/      # Custom React hooks
│   │   ├── App.tsx           # Main app router
│   │   ├── main.tsx          # React entry point
│   │   └── index.css         # Global styles (Tailwind)
│   ├── public/               # Static files (favicon, robots.txt)
│   └── index.html            # HTML template
├── server/                   # Express backend
│   ├── routers.ts            # tRPC procedure definitions
│   ├── db.ts                 # Database query helpers
│   ├── storage.ts            # S3 file storage helpers
│   ├── auth.logout.test.ts   # Example vitest test
│   └── _core/                # Framework internals (auth, OAuth, context)
├── drizzle/                  # Database schema & migrations
│   ├── schema.ts             # Table definitions
│   └── migrations/           # Auto-generated migration files
├── shared/                   # Shared types & constants
├── package.json              # Dependencies & scripts
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite bundler config
└── drizzle.config.ts         # Drizzle ORM config
```

## Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, shadcn/ui
- **Backend**: Express 4, tRPC 11, Node.js
- **Database**: MySQL/TiDB (via Drizzle ORM)
- **Maps**: Leaflet (open-source, no API key required)
- **File Storage**: AWS S3
- **Email**: Resend API
- **Forms**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS with custom theme
- **Testing**: Vitest

## Available Scripts

```bash
# Development
pnpm dev              # Start dev server with hot reload

# Building
pnpm build            # Build for production

# Production
pnpm start            # Run production build

# Database
pnpm db:push          # Generate migrations and push to database

# Code Quality
pnpm check            # TypeScript type checking
pnpm format           # Format code with Prettier
pnpm test             # Run Vitest tests
```

## Environment Variables

Required environment variables (automatically injected by Manus platform):

```
# Database
DATABASE_URL=mysql://user:password@host/dbname

# Authentication & OAuth
JWT_SECRET=your-jwt-secret
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://oauth.manus.ai
VITE_OAUTH_PORTAL_URL=https://login.manus.ai

# Owner Information
OWNER_NAME=Your Name
OWNER_OPEN_ID=your-open-id

# Manus Built-in APIs
BUILT_IN_FORGE_API_URL=https://forge.manus.ai
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.ai
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key

# Email Service
RESEND_API_KEY=your-resend-api-key

# Analytics (optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.ai
VITE_ANALYTICS_WEBSITE_ID=your-website-id

# App Branding
VITE_APP_TITLE=Fine Line Quality Painting
VITE_APP_LOGO=https://cdn.../logo.png
```

## Key Features

### 1. Service Area Map
- Interactive Leaflet map showing 75-mile service radius
- Centered on Preston, ID
- No API key required (open-source)
- Fully functional zoom, pan, and popup interactions

### 2. Contact Form with File Upload
- tRPC-powered form submission
- File upload to S3 storage
- Email notifications via Resend API
- Automatic confirmation emails to customers

### 3. Google Reviews Integration
- Displays 10 customer reviews from Google Business Profile
- 5-star rating showcase
- Responsive carousel with drag-to-scroll

### 4. Responsive Design
- Mobile-first approach
- Tailwind CSS responsive utilities
- Optimized for all screen sizes

### 5. SEO Optimized
- Meta tags for search engines
- Structured data
- Optimized page titles and descriptions

## Development Workflow

### Adding a New Feature

1. **Update Database Schema** (if needed)
   ```bash
   # Edit drizzle/schema.ts
   pnpm db:push
   ```

2. **Add Database Query Helpers**
   ```typescript
   // In server/db.ts
   export async function getMyData() {
     return db.query.myTable.findMany();
   }
   ```

3. **Create tRPC Procedures**
   ```typescript
   // In server/routers.ts
   myFeature: publicProcedure
     .input(z.object({ id: z.string() }))
     .query(async ({ input }) => {
       return getMyData(input.id);
     }),
   ```

4. **Build Frontend UI**
   ```typescript
   // In client/src/pages/MyPage.tsx
   const { data, isLoading } = trpc.myFeature.useQuery({ id: "123" });
   ```

5. **Write Tests**
   ```bash
   # Create server/myfeature.test.ts
   pnpm test
   ```

### File Upload Workflow

1. User selects file in form
2. Frontend converts to base64 and sends via tRPC
3. Backend receives, decodes, and uploads to S3
4. Returns CDN URL for storage in database

## Deployment

This project is optimized for Manus platform deployment:

1. Ensure all environment variables are set
2. Run `pnpm build` to create production bundle
3. Use Manus Management UI to publish

For external hosting (Vercel, Railway, etc.), ensure:
- Node.js 22+ runtime
- Environment variables configured
- Database connection string accessible
- S3 credentials configured

## Common Tasks

### Updating the Service Area Map
Edit `client/src/components/ServiceAreaMap.tsx`:
- Change `centerLat` and `centerLng` for new center point
- Adjust `radiusMiles` for service radius
- Customize popup content

### Adding New Contact Form Fields
1. Update form schema in `client/src/pages/Home.tsx`
2. Add field to tRPC input validation in `server/routers.ts`
3. Update email templates in contact submission handler
4. Add database column if storing permanently

### Customizing Styling
- Global theme: `client/src/index.css`
- Component styles: Tailwind classes in components
- Color palette: CSS variables in `index.css` (dark/light theme)

## Testing

Run tests with:
```bash
pnpm test
```

Example test structure (see `server/auth.logout.test.ts`):
```typescript
import { describe, it, expect } from 'vitest';

describe('My Feature', () => {
  it('should do something', () => {
    expect(true).toBe(true);
  });
});
```

## Troubleshooting

### Map not loading
- Check browser console for errors
- Verify Leaflet CSS is imported
- Ensure map container has height set

### Email not sending
- Verify `RESEND_API_KEY` is set
- Check email address format
- Review Resend dashboard for bounce/block list

### Database connection errors
- Verify `DATABASE_URL` is correct
- Ensure database user has proper permissions
- Check network connectivity to database host

### File upload failures
- Verify S3 credentials in environment
- Check file size (max 5MB)
- Ensure bucket exists and is accessible

## Performance Optimization

- **Code Splitting**: Vite automatically splits chunks
- **Image Optimization**: Use CDN URLs via manus-upload-file
- **Database Queries**: Use Drizzle relations for efficient queries
- **Caching**: tRPC queries cached by React Query

## Security

- **Authentication**: Manus OAuth handles user authentication
- **API Keys**: All secrets in environment variables
- **CORS**: Configured in Express middleware
- **SQL Injection**: Protected by Drizzle ORM parameterized queries
- **File Upload**: Validated file types and size limits

## Support & Documentation

- [Manus Platform Docs](https://docs.manus.ai)
- [tRPC Documentation](https://trpc.io)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)
- [Drizzle ORM](https://orm.drizzle.team)

## License

MIT

## Notes for Arena AI

This project is optimized for seamless handoff to Arena AI:

- All dependencies are pinned in `package.json`
- Environment variables are clearly documented
- Database schema is version-controlled via Drizzle migrations
- Code follows consistent patterns (tRPC procedures, React components)
- Tests are included as examples for new features
- No hardcoded secrets or API keys in source code
- Project uses standard Node.js/React tooling (no custom build scripts)

To continue development:
1. Extract the ZIP file
2. Run `pnpm install`
3. Configure environment variables
4. Run `pnpm db:push` to sync database
5. Run `pnpm dev` to start development

All existing features are production-ready and can be extended following the patterns established in the codebase.
