# Fixing Build Cache Error

Your website has an icon import error that's being cached by the Next.js development server. The source code is actually correct, but the build cache needs to be cleared.

## Solution: Clear the Build Cache

### Option 1: Delete .next folder (Recommended - Fastest)

1. Stop the dev server (press `Ctrl+C` in terminal)
2. Open File Explorer
3. Navigate to your project folder
4. Look for a hidden folder named `.next` (it starts with a dot)
5. Delete the `.next` folder entirely
6. Run: `pnpm dev` again

### Option 2: Clean restart with new terminal

1. Close the current terminal/command prompt completely
2. Open a fresh terminal
3. Navigate to your project folder
4. Run: `pnpm dev`

### Option 3: Full clean install (Nuclear option)

If the above doesn't work:

1. Stop the dev server (Ctrl+C)
2. Delete the `.next` folder
3. Delete `node_modules` folder
4. Run: `pnpm install`
5. Run: `pnpm dev`

## Why This Happens

The Next.js dev server caches build artifacts. When files are edited rapidly or from multiple sources, the cache can get out of sync with the actual source files. The source code has the correct imports (`TrendingUp` and `Headphones`), but the cache still references the old incorrect names.

## Expected Result After Clearing Cache

Once the cache is cleared, your website will:
- Load without any icon import errors
- Display all services correctly
- Show no errors in the browser console
- Work perfectly on both desktop and mobile

---

**Try Option 1 first** - it's the fastest and cleanest solution!
