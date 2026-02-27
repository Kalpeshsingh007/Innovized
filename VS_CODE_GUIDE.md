# VS Code Complete Guide

Everything you need to know about running and editing your website in VS Code.

---

## Opening Your Project in VS Code

### Method 1: Drag & Drop
1. Open VS Code
2. Drag your project folder into the window
3. Drop it - done!

### Method 2: File Menu
1. Click **File** → **Open Folder**
2. Navigate to your project
3. Click **Select Folder**

### Method 3: Terminal
```bash
cd /path/to/your/project
code .
```

---

## VS Code Interface

```
┌─────────────────────────────────────────┐
│  File  Edit  View  Go  Run  Terminal    │  <- Menu Bar
├────────────────────────────────────────┤
│  [≡] File Explorer    [Search]  [Git]  │  <- Activity Bar
├─────────────────────────────────────────┤
│ 📁 project              │ Editor Area   │
│  ├── app/              │ (your code)   │
│  ├── components/       │               │
│  ├── package.json      │               │
│  └── ...               │               │
├─────────────────────────────────────────┤
│  Terminal (at bottom)                   │
└─────────────────────────────────────────┘
```

### Sidebar Icons
- **Explorer** - Files (top, default open)
- **Search** - Find in files (Ctrl+Shift+F)
- **Source Control** - Git (Ctrl+Shift+G)
- **Run** - Debugging
- **Extensions** - Add-ons

---

## Starting the Development Server

### Step 1: Open Terminal
**Press:** `Ctrl + `backtick`` (or `Ctrl + Shift + ``)

The terminal appears at the bottom of VS Code.

### Step 2: Navigate to Project (if needed)
```bash
cd path/to/your/project
```

### Step 3: Install Dependencies (first time only)
```bash
pnpm install
```

### Step 4: Start Dev Server
```bash
pnpm dev
```

### Expected Output
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 5: Open Browser
1. Copy the URL from terminal
2. Paste into browser address bar
3. Or click the link in terminal (Ctrl+Click)

---

## Essential Keyboard Shortcuts

### File Operations
| Shortcut | Action |
|----------|--------|
| `Ctrl + N` | New file |
| `Ctrl + O` | Open file |
| `Ctrl + S` | Save file |
| `Ctrl + Shift + S` | Save all files |
| `Ctrl + K Ctrl + W` | Close all tabs |

### Editing
| Shortcut | Action |
|----------|--------|
| `Ctrl + X` | Cut line |
| `Ctrl + C` | Copy line |
| `Ctrl + V` | Paste |
| `Ctrl + Z` | Undo |
| `Ctrl + Shift + Z` | Redo |
| `Ctrl + /` | Comment line |
| `Alt + Up/Down` | Move line up/down |

### Navigation
| Shortcut | Action |
|----------|--------|
| `Ctrl + F` | Find |
| `Ctrl + H` | Find & replace |
| `Ctrl + G` | Go to line |
| `Ctrl + P` | Quick file open |
| `Ctrl + ,` | Settings |

### Terminal & Debug
| Shortcut | Action |
|----------|--------|
| `` Ctrl + ` `` | Toggle terminal |
| `Ctrl + Shift + C` | New terminal |
| `F5` | Start debugging |

### View
| Shortcut | Action |
|----------|--------|
| `Ctrl + B` | Toggle sidebar |
| `Ctrl + J` | Toggle terminal |
| `Ctrl + K Z` | Zen mode |
| `F11` | Full screen |

---

## Common Tasks & How to Do Them

### Find & Replace (Most Useful!)

**Open Find & Replace:**
- Press `Ctrl + H`

**Example: Change phone number everywhere**
1. Type old number in **Find:** field
2. Type new number in **Replace:** field
3. Click **Replace All** button
4. Done! All instances updated

### Edit a File

**Option 1: Click in File Explorer**
1. Look at left sidebar
2. Click file name (e.g., `components/header.tsx`)
3. File opens in editor
4. Edit the code
5. Press `Ctrl + S` to save

**Option 2: Quick Open**
1. Press `Ctrl + P`
2. Start typing filename
3. Click result
4. File opens

### View File Structure

**At top of file editor:**
- Click **Breadcrumb** to see file path
- Shows: `app / page.tsx`

**In Explorer (left):**
- Click folder to expand/collapse
- See all files in project

### Jump to a Line

1. Press `Ctrl + G`
2. Type line number
3. Press Enter
4. Cursor jumps to that line

### Format Code (Auto-Fix)

1. Select code (or select all with `Ctrl + A`)
2. Right-click → **Format Document**
3. Or press `Shift + Alt + F`
4. Code is auto-formatted

---

## File Editing Tips

### When You Edit Code

**VS Code Indicators:**
- **Dot on tab** = File has unsaved changes
- **White dot** = Unsaved changes
- **No dot** = File is saved

**Auto-Save (Optional):**
1. Click **File** → **Auto Save**
2. File saves automatically

### Making Changes

**Good practice:**
1. Find the text you want to change
2. Use Find & Replace (Ctrl+H)
3. Review changes before replacing
4. Save file (Ctrl+S)

**Why Find & Replace?**
- Faster than manual editing
- Catches all instances
- Less error-prone

---

## Debugging Your Code

### Using Console.log

**Add to any file:**
```tsx
console.log("[v0] Testing message");
```

**View output:**
1. Open browser (http://localhost:3000)
2. Right-click → Inspect
3. Go to **Console** tab
4. You'll see your message

### Check for Errors

**In Terminal:**
- Look for red text = error
- Look for yellow text = warning
- Green text = success

**In Browser:**
- Right-click → Inspect
- Go to **Console** tab
- Red = errors
- Yellow = warnings

### Browser DevTools

**Open DevTools:**
- Press `F12` or `Ctrl+Shift+I`

**Sections:**
- **Console** - See logs and errors
- **Elements** - Inspect HTML
- **Network** - See requests
- **Mobile** - Test responsive design

---

## File Structure Explanation

### What Each Folder Does

```
project/
├── app/                   <- Pages & main code
│   ├── page.tsx          <- Home page (/)
│   ├── layout.tsx        <- Main layout wrapper
│   └── globals.css       <- Global styles & colors
│
├── components/           <- Reusable UI components
│   ├── header.tsx        <- Navigation bar
│   ├── hero.tsx          <- Hero section
│   ├── services.tsx      <- Services grid
│   ├── process.tsx       <- Process timeline
│   ├── why-choose-us.tsx <- Reasons section
│   ├── about.tsx         <- About section
│   ├── cta.tsx           <- Contact section
│   └── footer.tsx        <- Footer
│
├── public/               <- Static files
│   └── (images, fonts, etc.)
│
├── node_modules/         <- Installed packages (don't edit!)
│
├── package.json          <- Project config & dependencies
├── next.config.mjs       <- Next.js config
├── tsconfig.json         <- TypeScript config
│
└── Documentation (read these!)
    ├── README.md
    ├── SETUP_GUIDE.md
    ├── QUICK_START.md
    ├── CUSTOMIZATION.md
    ├── ENHANCEMENTS.md
    └── VS_CODE_GUIDE.md  <- You are here!
```

---

## Common Errors & Solutions

### "Port 3000 already in use"

**Solution:**
```bash
# Kill process using port 3000
# Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Mac/Linux:
kill -9 $(lsof -t -i:3000)

# Then restart:
pnpm dev
```

### "Module not found" error

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

### Website won't load

**Checklist:**
- [ ] Terminal shows "ready - started server on..."
- [ ] You're visiting `http://localhost:3000` (not https://)
- [ ] Browser is not cached (Ctrl+Shift+Delete to clear)
- [ ] Restart dev server (Ctrl+C, then `pnpm dev`)

### Changes not showing up

**Solution:**
1. Save file (Ctrl+S)
2. Refresh browser (F5 or Ctrl+R)
3. Wait for terminal to show "compiled successfully"
4. Check browser console for errors (F12)

---

## Useful VS Code Extensions

### Recommended Free Extensions

1. **ES7+ React/Redux/React-Native snippets**
   - Makes coding React faster
   - Install: Search in Extensions tab

2. **Tailwind CSS IntelliSense**
   - Shows Tailwind class suggestions
   - Auto-complete for CSS classes

3. **Thunder Client** or **REST Client**
   - Test API calls
   - Useful for debugging

4. **Prettier**
   - Auto-format code
   - Makes code look neat

5. **GitLens**
   - See git history
   - Shows who changed what

### How to Install Extensions

1. Click Extensions icon (left sidebar, looks like blocks)
2. Search for extension name
3. Click **Install**
4. VS Code may ask to reload - click **Reload**

---

## Pro Tips & Tricks

### Multi-Cursor Editing

**Select same word and edit all at once:**
1. Select a word
2. Press `Ctrl+D` repeatedly
3. Edit all selected text together

### Column Selection

**Edit multiple lines at same indentation:**
1. Hold `Shift + Alt`
2. Click and drag to select column
3. Type to edit all selected lines

### Move Lines

**Move entire line up/down:**
1. Position cursor on line
2. Press `Alt + Up` (move up) or `Alt + Down` (move down)

### Duplicate Line

**Duplicate current line:**
1. Press `Ctrl + Shift + D`
2. Entire line is duplicated below

### Go to Definition

**Jump to where something is defined:**
1. Right-click on component name
2. Select **Go to Definition**
3. Or press `Ctrl + Click`

---

## Git in VS Code

### Check Git Status

1. Click **Source Control** icon (left sidebar)
2. See all changed files
3. Click file to see changes

### Make a Commit

1. Click **Source Control**
2. Type message in **Message** box
3. Click **Commit** button (✓ icon)
4. Changes are saved to git

### Undo Changes

1. Click **Source Control**
2. Right-click file
3. Click **Discard Changes**
4. File reverts to last commit

---

## Terminal Tips

### Common Commands

```bash
# Navigate folders
cd folder-name        # Enter folder
cd ..                 # Go up one level
pwd                   # Show current path

# View files
ls                    # List files (Mac/Linux)
dir                   # List files (Windows)

# Clear screen
clear                 # Clear terminal

# Stop running server
Ctrl + C              # Press to stop

# Run npm commands
pnpm install          # Install dependencies
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Run production build
```

---

## Settings & Customization

### VS Code Settings

1. Press `Ctrl + ,` (comma)
2. Search for settings
3. Adjust as needed

**Useful settings:**
- `Editor: Format On Save` - Auto-format when saving
- `Editor: Tab Size` - Set indentation
- `Editor: Font Size` - Increase/decrease text size
- `Theme` - Change color scheme

---

## Debugging Browser Issues

### Check Browser Console

1. Open website
2. Press `F12` (or right-click → Inspect)
3. Go to **Console** tab
4. Look for red error messages
5. Fix the error in VS Code

### Check Network Requests

1. Press `F12`
2. Go to **Network** tab
3. Refresh page (F5)
4. See all requests
5. Look for red errors

---

## Backing Up Your Work

### With Git

```bash
# Save to local git
git add .
git commit -m "Your message"

# Push to GitHub (if connected)
git push
```

### Manual Backup

1. Right-click project folder
2. Select **Copy**
3. Paste to another location
4. You have a backup!

---

## Performance Tips

### VS Code Gets Slow?

**Try these:**
1. Close unused tabs
2. Disable unused extensions
3. Restart VS Code (Ctrl+Shift+P → Reload)
4. Check terminal for many running processes

### Large Project?

**VS Code settings to speed up:**
1. `Ctrl + ,`
2. Search "exclude"
3. Add `node_modules` to exclude list
4. Search "intellisense"
5. Disable if not needed

---

## Useful Links

- **VS Code Docs:** https://code.visualstudio.com/docs
- **VS Code Shortcuts:** https://code.visualstudio.com/docs/getstarted/keybindings
- **Keyboard Cheat Sheet:** https://aka.ms/vscodekeybindings

---

## Quick Checklist

When starting work:

- [ ] Open project in VS Code
- [ ] Open terminal (Ctrl + `)
- [ ] Run `pnpm dev`
- [ ] Visit `http://localhost:3000`
- [ ] Edit files and see changes
- [ ] Save files (Ctrl+S)
- [ ] When done, close terminal with `Ctrl+C`

---

## Need Help?

**VS Code Built-in Help:**
- Press `F1` or `Ctrl+Shift+P`
- Type what you want to do
- VS Code shows you how

**VS Code Website:**
- https://code.visualstudio.com/docs

**VS Code Community:**
- https://github.com/microsoft/vscode/discussions

---

**You're ready to edit! Happy coding!** 🚀
