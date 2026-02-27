# Website Customization Guide

This guide shows you exactly how to customize your Innovized Services website to match your company's branding and content.

## Quick Edits (Copy & Paste Ready)

### 1. Change Company Name & Logo

**File:** `components/header.tsx` (Line 26-27)

**Current:**
```tsx
<span className="text-white font-bold text-lg">IN</span>
```

**Change to:**
```tsx
<span className="text-white font-bold text-lg">YC</span>  {/* Your Company initials */}
```

Also update in `components/footer.tsx` (Line 16):
```tsx
<span className="text-white font-bold text-lg">YC</span>
```

### 2. Change Company Full Name

**File:** `components/header.tsx` (Line 29)

**Current:**
```tsx
<span className="font-bold text-primary text-sm md:text-base">Innovized</span>
```

**Change to:**
```tsx
<span className="font-bold text-primary text-sm md:text-base">Your Company</span>
```

**File:** `components/footer.tsx` (Line 17)

```tsx
<p className="font-bold text-sm">Your Company</p>
```

### 3. Change Phone Number

**Files where phone appears:**
- `components/hero.tsx` (Line 39)
- `components/cta.tsx` (Line 31, 56, etc.)
- `components/footer.tsx` (Line 76)

**Find & Replace:**
- Search: `8055404016`
- Replace with: `YOUR_PHONE_NUMBER`

**In VS Code:**
1. Press `Ctrl+H` to open Find and Replace
2. Type the old number in "Find"
3. Type your number in "Replace"
4. Click "Replace All"

### 4. Change Email Address

**Files where email appears:**
- `components/cta.tsx` (Line 15, 70)
- `components/footer.tsx` (Line 79)

**Find & Replace:**
- Search: `contact@innovizedservices.com`
- Replace with: `your.email@yourcompany.com`

### 5. Change Business Address

**File:** `components/footer.tsx` (Line 81)

**Current:**
```tsx
<span>Innovized Services Pvt. Ltd.</span>
```

**Change to:**
```tsx
<span>Your Company Name & Address</span>
```

---

## Content Changes

### Change Hero Section Headline

**File:** `components/hero.tsx` (Line 27)

**Current:**
```tsx
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
  Grow Your Business <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Online</span>
</h1>
```

**Change to:**
```tsx
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
  Your Main Headline <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">With Highlight</span>
</h1>
```

### Change Hero Subheading

**File:** `components/hero.tsx` (Line 33)

**Current:**
```tsx
<p className="text-lg md:text-xl text-muted-foreground max-w-xl">
  We help startups and small businesses generate more leads and sales through professional websites and digital marketing strategies.
</p>
```

**Change to:**
```tsx
<p className="text-lg md:text-xl text-muted-foreground max-w-xl">
  Your compelling description here
</p>
```

### Change Services

**File:** `components/services.tsx` (Lines 6-28)

**Current:**
```tsx
const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Professional, fast-loading websites designed to convert visitors into customers.',
    color: 'from-primary to-primary/60',
  },
  // ... more services
]
```

**Change to:**
```tsx
const services = [
  {
    icon: Globe,
    title: 'Your Service 1',
    description: 'Your service description here',
    color: 'from-primary to-primary/60',
  },
  // ... more services
]
```

**Available Icons:** (from lucide-react)
```
Globe, TrendingUp, Palette, Code, Headphones, Zap, 
Star, Award, Rocket, Target, Lightbulb, Heart, 
Shield, Settings, Cpu, Database, and many more...
```

### Change Process Steps

**File:** `components/process.tsx` (Lines 5-26)

**Current:**
```tsx
const steps = [
  {
    number: '01',
    title: 'Understand Goals',
    description: 'We dive deep into understanding your business, goals, and target audience.',
    icon: Target,
  },
  // ... more steps
]
```

**Change to your process steps**

### Change About Section

**File:** `components/about.tsx` (Lines 10-17)

Update:
- Main heading
- Company description
- Mission and values

---

## Design Customization

### Change Colors

**File:** `app/globals.css` (Lines 6-37)

**Primary Color (Brand Color):**
```css
--primary: oklch(0.52 0.28 262);  /* Blue-Purple - Change this */
```

**Color Format:** `oklch(lightness saturation hue)`

**Easy Color References:**
- Blue: `oklch(0.52 0.28 262)`
- Green: `oklch(0.52 0.28 140)`
- Red: `oklch(0.58 0.25 10)`
- Orange: `oklch(0.65 0.25 16)`
- Purple: `oklch(0.55 0.22 280)`

### Change Typography

**Font is set in `app/layout.tsx`**

To use a different Google Font:

1. Go to https://fonts.google.com
2. Find your font
3. Copy the import code
4. Update `app/layout.tsx`

---

## Adding New Sections

### Add a New Service

**File:** `components/services.tsx`

Add to the `services` array:
```tsx
{
  icon: YourIcon,
  title: 'New Service Name',
  description: 'Description of your new service',
  color: 'from-primary to-secondary',
}
```

### Add Navigation Link

**File:** `components/header.tsx`

Add a new button in the Desktop Menu section:
```tsx
<button 
  onClick={() => scrollToSection('section-id')} 
  className="relative text-foreground hover:text-primary transition-colors text-sm font-medium group"
>
  Link Name
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
</button>
```

---

## Mobile Responsiveness Testing

After making changes, test on mobile:

1. Open your website: http://localhost:3000
2. Right-click → **Inspect** (or press F12)
3. Click the **device toggle icon** (top-left of DevTools)
4. Test on different screen sizes

**Breakpoints:**
- Mobile: `< 640px` (sm:)
- Tablet: `640px - 1024px` (md:)
- Desktop: `> 1024px` (lg:)

---

## Common CSS Classes Used

### Spacing
- `p-4` = padding 1rem
- `py-8` = padding-top and bottom 2rem
- `gap-6` = gap between flex items 1.5rem
- `mb-4` = margin-bottom 1rem

### Colors
- `text-foreground` = main text color
- `text-muted-foreground` = lighter text
- `bg-primary` = brand color background
- `text-white` = white text

### Responsive
- `md:text-2xl` = size 2xl on medium screens+
- `hidden md:flex` = hidden on mobile, flex on tablet+

---

## File Structure Reference

```
your-website/
├── app/
│   ├── page.tsx              ← Main home page
│   ├── layout.tsx            ← Page layout & metadata
│   └── globals.css           ← Global styles & colors
├── components/
│   ├── header.tsx            ← Navigation
│   ├── hero.tsx              ← Hero section
│   ├── services.tsx          ← Services grid
│   ├── process.tsx           ← How we work
│   ├── why-choose-us.tsx     ← Why choose us
│   ├── about.tsx             ← About company
│   ├── cta.tsx               ← Contact section
│   └── footer.tsx            ← Footer
├── package.json              ← Dependencies
└── SETUP_GUIDE.md            ← Setup instructions
```

---

## Pro Tips

1. **Backup files:** Before making major changes, duplicate the file first
2. **Use Find & Replace:** `Ctrl+H` to find and replace across all files
3. **Test changes immediately:** Your browser auto-updates with `pnpm dev`
4. **Use Inspect Tool:** Right-click element → Inspect to see exact styling
5. **Mobile-first:** Always test on mobile devices

---

## Need More Help?

- **Tailwind Classes:** https://tailwindcss.com/docs/utility-first
- **React Docs:** https://react.dev
- **Next.js Docs:** https://nextjs.org/docs
- **Lucide Icons:** https://lucide.dev

Enjoy building your awesome website! 🚀
