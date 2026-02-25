# Deploying to Cloudflare Pages

This project is now configured to deploy to Cloudflare Pages with Functions support.

## Project Structure

```
.
├── functions/              # Cloudflare Pages Functions
│   └── city/
│       └── [[slug]].js    # Dynamic city page handler
├── index.html             # Home page (static)
├── about.html             # About page (static)
├── docs.html              # Documentation (static)
├── dynamo.js              # Framework (static)
├── components.js          # Components (static)
├── pages/                 # Page scripts (static)
├── api/                   # API data (static)
├── _routes.json           # Routes configuration
└── wrangler.toml          # Cloudflare config
```

## Deployment Methods

### Method 1: Using Wrangler CLI (Recommended for testing)

1. Install Wrangler:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Deploy:
```bash
wrangler pages deploy . --project-name=dynamo-site
```

### Method 2: Using Git Integration (Recommended for production)

1. Push your code to GitHub/GitLab:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)

3. Navigate to **Pages** → **Create a project**

4. Connect your Git repository

5. Configure build settings:
   - **Build command**: (leave empty)
   - **Build output directory**: `.` (current directory)
   - **Root directory**: (leave empty)

6. Click **Save and Deploy**

### Method 3: Direct Upload via Dashboard

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)

2. Navigate to **Pages** → **Create a project** → **Upload assets**

3. Upload all files (excluding node_modules, .git, server.js)

4. Deploy

## How It Works

### Static Files
All HTML, JS, CSS, and JSON files are served as static assets:
- `/` → `index.html`
- `/about` → `about.html`
- `/docs` → `docs.html`
- `/dynamo.js` → served directly
- `/components.js` → served directly

### Dynamic Routes (Functions)
The `/city/*` routes are handled by Cloudflare Pages Functions:
- `/city/new-york` → `functions/city/[[slug]].js`
- `/city/los-angeles` → `functions/city/[[slug]].js`
- `/city/invalid` → Returns 404 page

### Route Configuration
The `_routes.json` file tells Cloudflare which routes should use Functions:
- **Include**: `/city/*` (dynamic routes)
- **Exclude**: Static assets (HTML, JS, CSS, API files)

## Testing Locally

You can test the Cloudflare Pages setup locally:

```bash
npx wrangler pages dev .
```

This will start a local server that mimics Cloudflare Pages behavior.

## Environment Variables

If you need environment variables:

1. Create `.dev.vars` for local development:
```
MY_VAR=value
```

2. Add to Cloudflare Dashboard:
   - Go to your Pages project
   - Settings → Environment variables
   - Add variables for production/preview

## Custom Domain

After deployment:

1. Go to your Pages project in Cloudflare Dashboard
2. Navigate to **Custom domains**
3. Click **Set up a custom domain**
4. Follow the instructions to add your domain

## Differences from Node.js Server

### What Changed:
- ✅ Dynamic city routes now use Cloudflare Functions
- ✅ Static files served directly by Cloudflare CDN
- ✅ No server.js needed in production
- ✅ Global edge deployment (faster worldwide)

### What Stayed the Same:
- ✅ All frontend code (Dynamo.js, components, pages)
- ✅ City data and logic
- ✅ Styling and functionality
- ✅ User experience

## Performance Benefits

- **Global CDN**: Static assets served from 300+ locations
- **Edge Functions**: Dynamic routes run close to users
- **Zero cold starts**: Functions are always warm
- **Automatic caching**: Static assets cached automatically
- **Free SSL**: HTTPS enabled by default

## Monitoring

View deployment logs and analytics:
1. Go to Cloudflare Dashboard
2. Select your Pages project
3. View **Deployments** and **Analytics** tabs

## Troubleshooting

### Functions not working?
- Check `_routes.json` includes your route
- Verify function file is in `functions/` directory
- Check function syntax (must export `onRequest`)

### Static files not loading?
- Ensure files are in root or proper subdirectories
- Check `_routes.json` excludes static file patterns
- Verify file paths in HTML are correct

### 404 errors?
- Check route patterns in `_routes.json`
- Verify function file naming (use `[[slug]]` for catch-all)
- Test locally with `wrangler pages dev`

## Cost

Cloudflare Pages is free for:
- Unlimited static requests
- 100,000 Function requests/day
- 500 builds/month

Perfect for this project!
