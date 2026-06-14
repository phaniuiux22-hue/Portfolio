# Available Commands

## Development

```bash
npm run dev
```
Start the development server at `http://localhost:3000`

## Production

```bash
npm run build
```
Build the project for production

```bash
npm run start
```
Start the production server

## Code Quality

```bash
npm run lint
```
Run ESLint to check code quality

## Deployment

### Vercel
```bash
# Push to GitHub first
git add .
git commit -m "Your message"
git push origin main

# Then deploy via vercel.com website
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=.next
```

## Cleanup

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install
```

## Useful Development Tips

### Kill process on port 3000
```bash
# On macOS/Linux
lsof -ti:3000 | xargs kill -9

# On Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Type checking
```bash
npm run type-check
```

### Format code (if prettier is added)
```bash
npm run format
```

## Git Commands

```bash
# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Add remote repository
git remote add origin YOUR_GITHUB_URL

# Push to GitHub
git push origin main

# Check status
git status

# View logs
git log
```

## Npm Commands

```bash
# Update dependencies
npm update

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# List installed packages
npm list

# Install specific package
npm install package-name

# Uninstall package
npm uninstall package-name
```

---

**Most Common Workflow:**

```bash
# Development
npm run dev

# Before committing
npm run lint

# Deploy to Vercel
git add .
git commit -m "Update content"
git push origin main
```
