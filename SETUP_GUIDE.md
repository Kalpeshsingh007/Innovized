# Innovized Services Website - Setup & Running Guide

## Quick Start

This is a modern, responsive website built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**. Follow the steps below to run it locally on VS Code.

---

## Prerequisites

Before you start, ensure you have the following installed on your computer:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: Open terminal/command prompt and run `node --version`

2. **npm** (comes with Node.js) or **pnpm** (recommended)
   - For pnpm: `npm install -g pnpm`
   - Verify: `pnpm --version`

3. **Git** (optional but recommended)
   - Download from: https://git-scm.com/

4. **VS Code**
   - Download from: https://code.visualstudio.com/

---

## Step-by-Step Setup Instructions

### Step 1: Download the Project Files

**Option A: Using the Terminal**
```bash
# Navigate to where you want the project
cd Desktop

# Clone or extract the project
git clone <repository-url>
cd innovized-website

# Or if you have a ZIP file, extract it and navigate to the folder
cd innovized-services-website
```

**Option B: Manual Download**
1. Download the ZIP file from v0.app
2. Extract the folder to a convenient location (e.g., Desktop)
3. Note the folder path for the next step

### Step 2: Open Project in VS Code

1. Open **VS Code**
2. Click **File** → **Open Folder**
3. Navigate to and select the project folder
4. Click **Open**

You should now see the project structure in the left sidebar with folders like:
- `app/`
- `components/`
- `public/`
- `package.json`
- etc.

### Step 3: Open Terminal in VS Code

1. Press **Ctrl + `** (backtick) or go to **View → Terminal**
2. A terminal window will open at the bottom of VS Code
3. You should see the project path in the terminal

### Step 4: Install Dependencies

In the terminal, run:

```bash
pnpm install
```

Or if you prefer npm:
```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.). It may take 2-5 minutes depending on your internet speed.

You'll see a message like "added X packages" when complete.

### Step 5: Start the Development Server

In the terminal, run:

```bash
pnpm dev
```

Or with npm:
```bash
npm run dev
```

You should see output like:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 6: View the Website

1. Open your web browser (Chrome, Firefox, Safari, Edge, etc.)
2. Go to: **http://localhost:3000**
3. You should see the Innovized Services website loading!

---

## Development Features

### Hot Reload
When you edit any file in the project, the website automatically updates in your browser without refreshing. This is called **Hot Module Replacement (HMR)**.

### File Structure

```
├── app/
│   ├── layout.tsx          # Main layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles & color theme
├── components/
│   ├── header.tsx          # Navigation header
│   ├── hero.tsx            # Hero section
│   ├── services.tsx        # Services grid
│   ├── process.tsx         # How we work section
│   ├── why-choose-us.tsx   # Why choose us section
│   ├── about.tsx           # About company
│   ├── cta.tsx             # Call to action section
│   └── footer.tsx          # Footer
└── package.json            # Dependencies
```

---

## Customization Guide

### Change Company Information

**File: `components/header.tsx`**
- Line 26-27: Update company name from "Innovized" to your company

**File: `components/hero.tsx`**
- Line 27: Update main headline
- Line 31: Update subheadline
- Line 39: Update phone number (change "8055404016" to your number)

**File: `components/footer.tsx`**
- Update company name, email, phone, and address
- Add your social media links

### Change Colors

**File: `app/globals.css`**
The color system uses OKLCH color space. Key colors to customize:
- `--primary`: Main brand color (currently blue-purple)
- `--secondary`: Secondary color (lighter purple)
- `--accent`: Accent color (orange)

Example color values:
```css
--primary: oklch(0.52 0.28 262);      /* Blue-purple */
--secondary: oklch(0.45 0.25 256);    /* Light purple */
--accent: oklch(0.65 0.25 16);        /* Orange */
```

Change these to match your brand colors.

### Update Services

**File: `components/services.tsx`**
- Update the services array (lines 6-28) with your services
- Change titles, descriptions, and icons

### Update Process Steps

**File: `components/process.tsx`**
- Update the steps array (lines 5-26) with your process steps
- Customize titles and descriptions

---

## Common Issues & Solutions

### Issue: "Port 3000 is already in use"
**Solution**: 
```bash
# Kill the process using port 3000
# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# On Mac/Linux:
kill -9 $(lsof -t -i:3000)
```

Then run `pnpm dev` again.

### Issue: "Module not found" error
**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

### Issue: Website won't load
**Solution**:
1. Check if terminal shows "ready - started server on..."
2. Make sure you're visiting http://localhost:3000 (NOT https://)
3. Try clearing browser cache: Ctrl+Shift+Delete
4. Restart the dev server: Press Ctrl+C in terminal, then run `pnpm dev` again

---

## Building for Production

When you're ready to deploy:

```bash
pnpm build
```

This creates an optimized version of your website in the `.next/` folder.

To test the production build locally:
```bash
pnpm build
pnpm start
```

---

## Deployment Options

### Deploy to Vercel (Recommended)
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "New Project" and import your repository
4. Vercel will automatically deploy your website
5. You get a free URL like `yoursite.vercel.app`

### Deploy to Other Platforms
- Netlify: https://netlify.com
- GitHub Pages: https://pages.github.com
- AWS: https://aws.amazon.com
- Heroku: https://heroku.com

---

## Essential VS Code Extensions (Optional)

These extensions improve development experience:

1. **ES7+ React/Redux/React-Native snippets** by dsznajder.es7-react-js-snippets
2. **Tailwind CSS IntelliSense** by bradlc.vscode-tailwindcss
3. **Thunder Client** or **REST Client** (for API testing)
4. **Prettier** by esbenp.prettier-vscode (code formatting)

---

## Keyboard Shortcuts (VS Code)

- **Ctrl + `** : Open/Close terminal
- **Ctrl + S** : Save file
- **Ctrl + F** : Find in file
- **Ctrl + H** : Find and replace
- **Alt + Up/Down** : Move line up/down
- **Ctrl + /**: Comment/uncomment line

---

## Next Steps

1. ✅ Website is running on http://localhost:3000
2. 📝 Customize company info in components
3. 🎨 Update colors in `globals.css`
4. 📱 Test on mobile devices (right-click → Inspect → Toggle device toolbar)
5. 🚀 Deploy to Vercel or your preferred platform

---

## Need Help?

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vercel Support**: https://vercel.com/help

---

## Features Included

✨ **Modern Design**
- Responsive mobile-first layout
- Smooth animations and transitions
- Professional color scheme with gradients

🚀 **Performance**
- Fast page loads with Next.js optimization
- Automatic image optimization
- CSS-in-JS with Tailwind

📱 **Mobile Optimized**
- Works perfectly on all devices
- Touch-friendly navigation
- Fast load times on mobile

🔧 **Easy to Customize**
- Clean, modular component structure
- Well-organized file structure
- Detailed comments in code

---

Happy coding! 🎉
