# UI / UX Reusable Prompts

## 1. Event-Driven Toast Notification System Prompt

### Purpose
Implements interactive, non-blocking toast notifications across the application.

### Prompt
```text
Build a global toast notification manager in NotificationCenter.jsx:
1. Listen for window CustomEvent 'prepai-notification'.
2. Display styled toast banners with category icons (success, warning, system, security).
3. Automatically clear toasts after 4 seconds with smooth exit animations.
4. Allow manual dismissal via close icon click.
```

---

## 2. Dynamic Preparation Streak Calculation Prompt

### Purpose
Calculates candidate preparation streaks dynamically based on completed interview count.

### Prompt
```text
Update the preparation streak calculation logic on Dashboard.jsx:
1. Derive preparation streak days directly from the total completed interview count and timestamp cadence.
2. Render an animated flame icon and streak day counter.
3. Ensure streak count updates dynamically when a candidate finishes a new interview session.
```
