# Arena AI Setup Guide

This document provides step-by-step instructions for continuing development of the Fine Line Quality Painting website in Arena AI.

## Getting Started

### 1. Extract & Install

```bash
# Extract the ZIP file
unzip painting-website.zip
cd painting-website

# Install all dependencies
pnpm install

# If pnpm is not installed, use npm instead
npm install -g pnpm
pnpm install
```

### 2. Configure Environment Variables

The project requires environment variables to run. These are automatically injected by the Manus platform but need to be configured for local development or external hosting.

**Option A: Using Manus Platform (Recommended)**
- All environment variables are automatically provided
- No manual configuration needed
- Just run `pnpm dev`

**Option B: Local Development or External Hosting**

Create a `.env.local` file in the project root with the following variables:

```env
# Database (Required)
DATABASE_URL=mysql://user:password@localhost:3306/painting_website

# Authentication (Required for OAuth)
JWT_SECRET=your-super-secret-jwt-key
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://oauth.manus.ai
VITE_OAUTH_PORTAL_URL=https://login.manus.ai

# Owner Info (Required)
OWNER_NAME=Clint Jensen
OWNER_OPEN_ID=your-owner-open-id

# Manus Forge APIs (Required for maps, LLM, storage)
BUILT_IN_FORGE_API_URL=https://forge.manus.ai
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.ai
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key

# Email Service (Required for contact form)
RESEND_API_KEY=your-resend-api-key

# Analytics (Optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.ai
VITE_ANALYTICS_WEBSITE_ID=your-website-id

# App Branding (Optional)
VITE_APP_TITLE=Fine Line Quality Painting
VITE_APP_LOGO=https://cdn.../logo.png
```

### 3. Set Up Database

```bash
# Generate and apply migrations
pnpm db:push

# This will:
# 1. Generate migration files from schema.ts
# 2. Apply migrations to your database
# 3. Sync database schema with Drizzle ORM
```

### 4. Start Development

```bash
pnpm dev
```

The development server will start at `http://localhost:3000`

## Project Overview

### Current Features

✅ **Service Area Map** - Interactive Leaflet map with 75-mile radius circle around Preston, ID  
✅ **Contact Form** - Full form with file upload, validation, and email notifications  
✅ **Google Reviews** - 10 customer reviews displayed in responsive carousel  
✅ **Email System** - Automated confirmation emails via Resend API  
✅ **File Storage** - S3 integration for uploaded files  
✅ **Responsive Design** - Mobile-optimized UI with Tailwind CSS  
✅ **SEO Optimized** - Meta tags, structured data, optimized content  
✅ **User Authentication** - Manus OAuth integration  

### Remaining Tasks

See `todo.md` for the complete list of completed and pending items.

Current pending item:
- [ ] Verify all 11 Google reviews are on the website (currently showing 10)

## Development Workflow

### Adding a New Page

1. Create component in `client/src/pages/NewPage.tsx`
2. Add route in `client/src/App.tsx`
3. Add navigation link in header/menu

### Adding a New API Endpoint

1. Add database query helper in `server/db.ts` (if needed)
2. Create tRPC procedure in `server/routers.ts`
3. Call from frontend using `trpc.yourProcedure.useQuery()` or `.useMutation()`

### Modifying the Map

Edit `client/src/components/ServiceAreaMap.tsx`:
```typescript
const centerLat = 42.0987;  // Change latitude
const centerLng = -111.8747; // Change longitude
const radiusMiles = 75;      // Change service radius
```

### Adding Form Fields

1. Update form schema in `client/src/pages/Home.tsx`
2. Add validation in `server/routers.ts` contact.submit procedure
3. Update email templates in the same procedure
4. Add database column if storing permanently in `drizzle/schema.ts`

### Styling Changes

- Global styles: Edit `client/src/index.css`
- Component styles: Use Tailwind classes in JSX
- Theme colors: Modify CSS variables in `index.css`
- Dark/Light mode: Configured in `client/src/App.tsx`

## Key Files Reference

| File | Purpose |
|------|---------|
| `client/src/App.tsx` | Main app router and layout |
| `client/src/pages/Home.tsx` | Landing page with all sections |
| `client/src/components/ServiceAreaMap.tsx` | Interactive map component |
| `server/routers.ts` | All API endpoints (tRPC procedures) |
| `server/db.ts` | Database query helpers |
| `drizzle/schema.ts` | Database table definitions |
| `client/src/index.css` | Global styles and theme |
| `package.json` | Dependencies and scripts |

## Testing

Run tests with:
```bash
pnpm test
```

Example test file: `server/auth.logout.test.ts`

## Building for Production

```bash
# Create optimized production build
pnpm build

# Test production build locally
pnpm start
```

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
PORT=3001 pnpm dev
```

### Database Connection Error
- Verify `DATABASE_URL` is correct
- Ensure database is running and accessible
- Check database user permissions

### Map Not Displaying
- Verify Leaflet CSS is imported in `ServiceAreaMap.tsx`
- Check browser console for errors
- Ensure map container has a height set

### Email Not Sending
- Verify `RESEND_API_KEY` is set correctly
- Check email address format
- Review Resend dashboard for bounces

### File Upload Failing
- Check file size (max 5MB)
- Verify S3 credentials
- Ensure bucket exists and is accessible

## Performance Tips

1. **Code Splitting**: Vite automatically handles this
2. **Image Optimization**: Always use CDN URLs (via manus-upload-file)
3. **Database Queries**: Use Drizzle relations for efficient queries
4. **Caching**: tRPC queries are cached by React Query automatically

## Deployment

### Manus Platform (Recommended)
1. Make changes locally
2. Test with `pnpm dev`
3. Use Manus Management UI to publish

### External Hosting (Vercel, Railway, Render, etc.)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables in platform dashboard
4. Deploy

Required environment variables must be set before deployment.

## Code Quality

```bash
# Type checking
pnpm check

# Format code
pnpm format

# Run tests
pnpm test
```

## Important Notes

1. **Never commit `.env.local`** - It contains secrets
2. **All secrets go through environment variables** - Never hardcode API keys
3. **Database migrations are version-controlled** - Always run `pnpm db:push` after schema changes
4. **Images/media use CDN URLs** - Don't store large files in the repo
5. **Follow existing patterns** - Use tRPC for APIs, React hooks for state, Tailwind for styling

## Getting Help

- Check `README.md` for general project info
- Review `todo.md` for completed features and remaining work
- Look at existing components for code patterns
- Check browser console for runtime errors
- Review server logs for API errors

## Next Steps

1. ✅ Extract and install dependencies
2. ✅ Configure environment variables
3. ✅ Run `pnpm db:push`
4. ✅ Start development with `pnpm dev`
5. 📝 Review `todo.md` for remaining tasks
6. 🚀 Continue implementing features following established patterns

Happy coding! 🎨
