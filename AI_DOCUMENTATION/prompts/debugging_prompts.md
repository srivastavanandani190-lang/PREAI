# Debugging Reusable Prompts

## 1. Light/Dark Mode High-Contrast UI Fix Prompt

### Purpose
Resolves washed out text or invisible score numbers when switching themes.

### Prompt
```text
Fix contrast issues across Light Mode and Dark Mode:
1. Ensure top navbar logo text 'Prep AI' remains fully legible in both modes by defining a .prep-logo-text helper class (#0f172a in light, #ffffff in dark).
2. Fix washed out score numbers (e.g. score '82' on Dashboard Performance Trend card) by updating container backgrounds to theme-aware classes (bg-white dark:bg-[#12092b]) and applying .metric-hero-number rules.
3. Test using Vite build and visual inspection across both modes.
```

---

## 2. Navbar Router Navigation & Blank Screen Debugging Prompt

### Purpose
Fixes unhandled dropdown state updates leading to blank screen renders.

### Prompt
```text
Investigate and resolve blank page crashes when clicking avatar dropdown links:
1. Inspect router Link navigation targets and dropdown state setters.
2. Ensure event listeners close the dropdown (setIsDropdownOpen(false)) prior to route transitions.
3. Add null-checks for user profile state objects to prevent dereferencing undefined attributes.
```
