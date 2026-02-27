# Quick Start - 5 Minutes to Running Website

## 🚀 Get Your Site Running (Copy & Paste)

### Step 1: Open Terminal in VS Code
Press **Ctrl + `** (backtick key)

### Step 2: Install & Run
Copy-paste one line:
```bash
pnpm install && pnpm dev
```

### Step 3: Open Browser
Visit: **http://localhost:3000**

✅ **Done!** Your website is live!

---

## 🎨 Make It Your Own (5 Key Changes)

### 1. Company Name
**File:** `components/header.tsx` - Line 29
```tsx
<span className="font-bold text-primary text-sm md:text-base">Your Company Name</span>
```

### 2. Phone Number
**Find & Replace** (Ctrl+H):
- Find: `8055404016`
- Replace: `YOUR_PHONE`

### 3. Email
**Find & Replace** (Ctrl+H):
- Find: `contact@innovizedservices.com`
- Replace: `your@email.com`

### 4. Colors
**File:** `app/globals.css` - Line 16
```css
--primary: oklch(0.52 0.28 262);  /* Change this number */
```

Quick colors to copy:
- Blue: `oklch(0.52 0.28 262)`
- Green: `oklch(0.52 0.28 140)`
- Red: `oklch(0.58 0.25 10)`
- Orange: `oklch(0.65 0.25 16)`

### 5. Main Headline
**File:** `components/hero.tsx` - Line 27
```tsx
<h1>Your Amazing Headline Here <span>With Highlight</span></h1>
```

---

## 🛠️ Useful Keyboard Shortcuts

| Shortcut | What it does |
|----------|------------|
| `Ctrl + `backtick`` | Open/close terminal |
| `Ctrl + H` | Find & replace (change text everywhere) |
| `Ctrl + S` | Save file |
| `Ctrl + F` | Find text |
| `F12` | Open browser inspector (mobile view) |
| `Ctrl + C` | Stop dev server (then `pnpm dev` to restart) |

---

## 📱 Test Mobile View

1. Right-click website → **Inspect** (or F12)
2. Click **device toggle** icon (top-left)
3. Test on iPhone, iPad, etc.

---

## 🎯 Common Tasks

### Add a Service
**File:** `components/services.tsx` - Find `const services = [`
Add this block:
```tsx
{
  icon: TrendingUp,
  title: 'Your Service Name',
  description: 'What you offer here',
  color: 'from-primary to-secondary',
}
```

### Add a Contact Link
**File:** `components/footer.tsx` - Find social links section
```tsx
<a href="https://your-link.com" target="_blank">Your Link</a>
```

### Deploy to Internet
1. Go to https://vercel.com
2. Click "New Project"
3. Connect your GitHub repo
4. Deploy (automatic!)

---

## ❌ If Something Breaks

### Website Won't Load?
```bash
# Stop the server: Ctrl+C
# Then restart:
pnpm dev
```

### Module Error?
```bash
# Delete node_modules and reinstall:
rm -rf node_modules
pnpm install
pnpm dev
```

### Port 3000 Already in Use?
```bash
# Kill the process:
# Windows: Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
# Mac/Linux: kill -9 $(lsof -t -i:3000)

pnpm dev
```

---

## 📚 Full Guides
- **Setup:** See `SETUP_GUIDE.md`
- **Advanced Customization:** See `CUSTOMIZATION.md`

---

## 🆘 Help Resources
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind: https://tailwindcss.com/docs
- Icons: https://lucide.dev

---

## 💡 Pro Tips

✨ **Save time:** Use Find & Replace (Ctrl+H) instead of manual editing
✨ **Test changes:** Browser auto-updates - no refresh needed!
✨ **Mobile test:** Always test on mobile before sharing
✨ **Backup:** Duplicate files before major changes
✨ **Deploy:** Vercel makes free deployment easy!

---

**You've got this! 🎉**

Questions? Check the docs or visit your favorite dev forum!
