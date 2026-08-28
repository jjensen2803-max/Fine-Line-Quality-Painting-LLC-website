# Step-by-Step: Import Painting Website into Arena AI

Follow these exact steps to import the Fine Line Quality Painting website into Arena AI.

---

## STEP 1: Download the Project ZIP File

**From Manus Platform:**

1. Go to your Manus project dashboard
2. Click the **"More"** menu (three dots) in the top-right corner
3. Select **"Download as ZIP"**
4. Wait for the download to complete (usually 30-60 seconds)
5. Save the file to your computer (e.g., `Downloads/painting-website.zip`)

**File size:** ~50-100 MB (includes node_modules lock file, not actual packages)

---

## STEP 2: Extract the ZIP File

**On your computer:**

1. Navigate to where you downloaded `painting-website.zip`
2. Right-click the file and select **"Extract All"** (Windows) or double-click (Mac)
3. Choose a location to extract (e.g., `~/projects/painting-website`)
4. Wait for extraction to complete

**Result:** You should now have a folder named `painting-website` with all project files.

---

## STEP 3: Open Arena AI

1. Go to [Arena AI website](https://arena.ai) (or your Arena AI instance)
2. Log in with your credentials
3. Click **"New Project"** or **"Import Project"**
4. Select **"Import from Local Files"** or **"Upload Folder"**

---

## STEP 4: Upload Project to Arena AI

**Option A: Drag & Drop (Easiest)**

1. In Arena AI, find the file upload area
2. Drag the extracted `painting-website` folder into the upload area
3. Wait for upload to complete

**Option B: Browse & Select**

1. Click **"Browse"** or **"Select Folder"**
2. Navigate to your extracted `painting-website` folder
3. Click **"Open"** or **"Select"**
4. Wait for upload to complete

**What Arena AI will do:**
- Upload all project files
- Detect it's a Node.js/React project
- Prepare the environment

---

## STEP 5: Install Dependencies

Once the project is imported into Arena AI:

1. Open the **Terminal** in Arena AI
2. Run this command:
   ```bash
   pnpm install
   ```
3. Wait for all dependencies to install (this may take 5-10 minutes)
4. You should see: `Done in X.XXs`

**If you get an error:**
- Make sure you're in the project root directory
- Try: `npm install -g pnpm` first, then `pnpm install`

---

## STEP 6: Configure Environment Variables

The project needs environment variables to run. These are automatically provided by Manus but need to be set for Arena AI.

**Option A: Using Manus Secrets (Recommended)**

If Arena AI is integrated with Manus:
1. The secrets should be auto-loaded
2. Skip to Step 7

**Option B: Manual Configuration**

1. In Arena AI, create a `.env.local` file in the project root
2. Copy this template and fill in the values:

```env
# Database (Required)
DATABASE_URL=mysql://user:password@localhost:3306/painting_website

# Authentication (Required)
JWT_SECRET=your-super-secret-jwt-key
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://oauth.manus.ai
VITE_OAUTH_PORTAL_URL=https://login.manus.ai

# Owner Info (Required)
OWNER_NAME=Clint Jensen
OWNER_OPEN_ID=your-owner-open-id

# Manus Forge APIs (Required)
BUILT_IN_FORGE_API_URL=https://forge.manus.ai
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.ai
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key

# Email Service (Required)
RESEND_API_KEY=your-resend-api-key

# Analytics (Optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.ai
VITE_ANALYTICS_WEBSITE_ID=your-website-id

# App Branding (Optional)
VITE_APP_TITLE=Fine Line Quality Painting
VITE_APP_LOGO=https://cdn.../logo.png
```

**Where to get these values:**
- **DATABASE_URL**: From your database provider
- **JWT_SECRET**: Generate a random string (e.g., `openssl rand -base64 32`)
- **VITE_APP_ID**: From Manus OAuth settings
- **OAUTH_SERVER_URL**: Usually `https://oauth.manus.ai`
- **VITE_OAUTH_PORTAL_URL**: Usually `https://login.manus.ai`
- **OWNER_NAME**: Your name
- **OWNER_OPEN_ID**: From Manus account settings
- **BUILT_IN_FORGE_API_KEY**: From Manus Forge settings
- **RESEND_API_KEY**: From Resend email service

3. Save the `.env.local` file

---

## STEP 7: Set Up Database

The project uses a MySQL database that needs to be initialized.

**In Arena AI Terminal:**

1. Run:
   ```bash
   pnpm db:push
   ```

2. This will:
   - Generate database migrations
   - Apply migrations to your database
   - Create all tables

3. You should see output like:
   ```
   ✓ Generated migration
   ✓ Applied migration
   ```

**If you get a database connection error:**
- Verify `DATABASE_URL` is correct
- Ensure your database is running and accessible
- Check database user permissions

---

## STEP 8: Start Development Server

Now you're ready to run the website!

**In Arena AI Terminal:**

1. Run:
   ```bash
   pnpm dev
   ```

2. Wait for the server to start (usually 10-30 seconds)

3. You should see output like:
   ```
   ➜  Local:   http://localhost:3000
   ➜  press h to show help
   ```

4. The development server is now running!

---

## STEP 9: View the Website

**In Arena AI:**

1. Look for the **Preview** panel or **Open in Browser** button
2. Click to open the website
3. You should see the Fine Line Quality Painting homepage

**Or manually:**

1. Open your browser
2. Go to `http://localhost:3000`
3. You should see the website

---

## STEP 10: Verify Everything Works

Test these features to ensure the project is working correctly:

**✓ Homepage loads**
- [ ] Hero section displays
- [ ] Navigation menu works
- [ ] Logo appears

**✓ Service area map**
- [ ] Scroll down to "Serving Northern Utah & Idaho"
- [ ] Interactive map displays
- [ ] Can zoom and pan
- [ ] Marker shows service hub

**✓ Contact form**
- [ ] Scroll to contact form
- [ ] Fill in test data
- [ ] Upload a test file (optional)
- [ ] Submit form
- [ ] See success message

**✓ Reviews section**
- [ ] Scroll to "Neighbors are Saying"
- [ ] See 10 Google reviews
- [ ] Can scroll/drag through reviews

**✓ Navigation**
- [ ] Click "Services" - scrolls to services section
- [ ] Click "Packages" - scrolls to packages section
- [ ] Click "Reviews" - scrolls to reviews section
- [ ] Click "About" - scrolls to about section
- [ ] Click "CALL US" - shows phone number

---

## STEP 11: Continue Development

Now you can make changes and continue development!

**Making changes:**

1. Edit files in Arena AI editor
2. Changes auto-save
3. Browser automatically refreshes (hot reload)
4. See changes in real-time

**Common tasks:**

- **Add a new page**: Create file in `client/src/pages/`
- **Add an API endpoint**: Add procedure in `server/routers.ts`
- **Change styling**: Edit `client/src/index.css` or component classes
- **Modify the map**: Edit `client/src/components/ServiceAreaMap.tsx`
- **Update database**: Edit `drizzle/schema.ts`, then run `pnpm db:push`

---

## STEP 12: Build for Production

When you're ready to deploy:

1. **In Arena AI Terminal:**
   ```bash
   pnpm build
   ```

2. This creates an optimized production build

3. Output will be in the `dist/` folder

4. You can then deploy to your hosting platform

---

## Troubleshooting

### Problem: "Cannot find module" error

**Solution:**
```bash
pnpm install
```

### Problem: "Database connection failed"

**Solution:**
- Check `DATABASE_URL` in `.env.local`
- Ensure database is running
- Verify database user has permissions

### Problem: "Port 3000 already in use"

**Solution:**
```bash
PORT=3001 pnpm dev
```

### Problem: "Map not displaying"

**Solution:**
- Check browser console for errors
- Refresh the page
- Clear browser cache

### Problem: "Email not sending"

**Solution:**
- Verify `RESEND_API_KEY` is set
- Check email address format
- Review Resend dashboard

### Problem: "File upload fails"

**Solution:**
- Check file size (max 5MB)
- Verify S3 credentials
- Check file format

---

## Quick Reference Commands

| Command | Purpose |
|---------|---------|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm db:push` | Apply database migrations |
| `pnpm check` | Check TypeScript errors |
| `pnpm format` | Format code |
| `pnpm test` | Run tests |

---

## File Structure Reference

```
painting-website/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # UI components
│   │   ├── App.tsx           # Main router
│   │   └── main.tsx          # Entry point
│   └── index.html            # HTML template
├── server/                   # Express backend
│   ├── routers.ts            # API endpoints
│   ├── db.ts                 # Database queries
│   └── _core/                # Framework code
├── drizzle/                  # Database schema
├── package.json              # Dependencies
├── README.md                 # Project overview
├── ARENA_AI_SETUP.md         # Setup guide
├── DEVELOPMENT_NOTES.md      # Technical docs
└── todo.md                   # Feature checklist
```

---

## Next Steps After Import

1. ✅ Project is imported and running
2. 📖 Read `DEVELOPMENT_NOTES.md` for technical details
3. 📝 Check `todo.md` for remaining features
4. 🚀 Start making changes and improvements
5. 🧪 Test thoroughly before deploying
6. 📤 Deploy to production when ready

---

## Support Resources

- **Project README**: `README.md` - Overview and quick start
- **Setup Guide**: `ARENA_AI_SETUP.md` - Detailed setup instructions
- **Technical Docs**: `DEVELOPMENT_NOTES.md` - Architecture and code patterns
- **Feature List**: `todo.md` - What's done and what's left
- **This Guide**: `ARENA_AI_IMPORT_STEPS.md` - Step-by-step import (you are here)

---

## Success Checklist

- [x] Downloaded ZIP file from Manus
- [x] Extracted folder to computer
- [x] Uploaded to Arena AI
- [x] Ran `pnpm install`
- [x] Configured environment variables
- [x] Ran `pnpm db:push`
- [x] Started dev server with `pnpm dev`
- [x] Viewed website at `http://localhost:3000`
- [x] Tested homepage, map, form, reviews
- [x] Ready to continue development

---

**Congratulations! Your painting website is now running in Arena AI.** 🎉

You can now make changes, add features, and continue development following the patterns established in the codebase. Refer to `DEVELOPMENT_NOTES.md` for technical guidance and `todo.md` for remaining features.

Happy coding! 🎨
