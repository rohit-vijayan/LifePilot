# Personal Life Organizer - Design Guidelines

## Design Approach

**Selected Approach:** Design System - Drawing inspiration from Linear, Notion, and Todoist

**Justification:** This productivity-focused application requires clarity, efficiency, and learnability. Users will interact with it daily for task management, journaling, and memory tracking. The design must prioritize usability, clear information hierarchy, and consistent patterns across all modules while maintaining visual appeal.

**Key Design Principles:**
- Clarity over decoration: Every visual element serves a functional purpose
- Consistent patterns: Similar actions look and behave the same across modules
- Breathing room: Generous spacing prevents cognitive overload
- Purposeful color: Use color to communicate status and priority, not decoration
- Mobile-first responsive: Touch targets and layouts optimized for mobile PWA use

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 90% 56% (vibrant blue for CTAs and active states)
- Background: 0 0% 100% (pure white for main canvas)
- Surface: 220 13% 97% (light gray for cards and elevated surfaces)
- Border: 220 13% 91% (subtle borders for separation)
- Text Primary: 220 9% 16% (near-black for body text)
- Text Secondary: 220 9% 46% (muted gray for supporting text)
- Success: 142 76% 36% (green for completed tasks)
- Warning: 38 92% 50% (amber for due soon)
- Danger: 0 84% 60% (red for overdue/delete actions)
- Accent: 280 85% 60% (purple for journals/mood tracking)

**Dark Mode:**
- Primary: 220 90% 60% (slightly brighter blue for CTAs)
- Background: 222 47% 11% (deep blue-black for main canvas)
- Surface: 217 33% 17% (elevated dark gray for cards)
- Border: 217 20% 25% (subtle borders)
- Text Primary: 210 17% 98% (near-white for body text)
- Text Secondary: 215 20% 65% (muted blue-gray for supporting text)
- Success: 142 71% 45% (brighter green for visibility)
- Warning: 38 92% 55% (brighter amber)
- Danger: 0 84% 65% (brighter red)
- Accent: 280 80% 65% (brighter purple)

### B. Typography

**Font Families:**
- Primary (UI): Inter (via Google Fonts) - clean, highly legible for UI elements
- Secondary (Content): System font stack for journal/memory text - optimal reading comfort

**Type Scale:**
- Display (36px / 2.25rem): font-bold, for dashboard headers
- Heading 1 (30px / 1.875rem): font-bold, for page titles
- Heading 2 (24px / 1.5rem): font-semibold, for section headers
- Heading 3 (20px / 1.25rem): font-semibold, for card titles
- Body Large (18px / 1.125rem): font-normal, for prominent text
- Body (16px / 1rem): font-normal, for standard content
- Body Small (14px / 0.875rem): font-normal, for metadata/timestamps
- Caption (12px / 0.75rem): font-medium, for labels/badges

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Layout Patterns:**
- Container max-width: max-w-7xl (1280px) centered with horizontal padding
- Section padding: py-8 md:py-12 lg:py-16 for vertical rhythm
- Card spacing: p-6 for standard cards, p-8 for feature cards
- Grid gaps: gap-4 for dense lists, gap-6 for card grids, gap-8 for feature sections
- Component spacing: space-y-2 for tight lists, space-y-4 for standard stacks

**Responsive Breakpoints:**
- Mobile: base (< 640px) - single column, full-width cards
- Tablet: md (768px) - two-column grids, sidebar navigation
- Desktop: lg (1024px+) - three-column grids, persistent sidebar

### D. Component Library

**Navigation:**
- Persistent sidebar (desktop): w-64 with icon + label navigation items, collapsible on tablet
- Bottom navigation (mobile): Fixed bottom bar with 5 primary destinations (Dashboard, Tasks, Journal, Memories, More)
- Top app bar: User profile, search, notifications icon, theme toggle

**Cards:**
- Task cards: Compact rows with checkbox, title, due date, priority indicator (colored left border: h-full w-1), tag chips
- Journal entry cards: Date header, mood emoji (large, prominent), excerpt preview, expand button
- Memory cards: Thumbnail image (aspect-ratio-square or 4:3), title overlay on hover, date badge
- Dashboard stat cards: Large number display, label, trend indicator (up/down arrow with percentage), subtle gradient background

**Forms:**
- Input fields: Rounded-lg borders, focus ring (ring-2 ring-primary), clear error states (border-danger + error text below)
- Textareas: Minimum height h-32, auto-expand for journal entries
- Selectors: Custom styled dropdowns with chevron icon, tag multi-select with removable chips
- Date/time pickers: Calendar overlay with today highlight, time selection dropdowns
- File upload: Drag-and-drop zone with dashed border, image preview thumbnails, progress indicators

**Buttons:**
- Primary: bg-primary text-white rounded-lg px-6 py-3, subtle shadow
- Secondary: bg-surface border border-border rounded-lg px-6 py-3
- Outline: variant="outline" with backdrop-blur-sm when over images
- Icon buttons: Rounded-full p-2 hover:bg-surface
- FAB (mobile): Fixed bottom-right rounded-full shadow-lg for primary actions

**Data Display:**
- Lists: Alternating row backgrounds for readability, hover states
- Tags: Small rounded-full pills with colored backgrounds (opacity-20) and colored text
- Progress bars: Thin (h-2) rounded-full with gradient fills
- Charts: Minimalist styling with grid lines (opacity-10), tooltips on hover, legend placement below
- Empty states: Centered icon (96px), heading, description, primary CTA

**Feedback:**
- Toast notifications: Fixed top-right, slide-in animation, 4-second auto-dismiss
- Loading states: Skeleton screens with shimmer animation for cards/lists
- Success confirmations: Checkmark animation with green pulse
- Modal overlays: Backdrop blur, centered card with shadow-2xl, slide-up animation

**Overlays:**
- Modals: max-w-lg centered, rounded-xl, overlay with backdrop-blur-sm bg-black/50
- Drawers (mobile): Slide from bottom, rounded-t-2xl, drag handle indicator
- Dropdown menus: Subtle shadow-lg, rounded-lg, max-h-64 with scroll

### E. Animations

**Interaction Animations (minimal, purposeful):**
- Button press: scale-95 on active state (transform duration-100)
- Card hover: translate-y-[-2px] shadow-md (duration-200)
- Checkbox toggle: Checkmark draw animation (duration-300)
- Modal open: opacity + scale animation (duration-200)
- Page transitions: fade between routes (duration-150)
- Toast notifications: slide-in from top (duration-300)

---

## Module-Specific Design

### Dashboard
- Hero stats: 4-column grid (mobile: 2-column) with large numbers, icons, and trend arrows
- Charts section: 2-column layout (mobile: stacked) - line chart (mood trend) + bar chart (task completion)
- Quick actions: Floating card with 3-4 icon buttons for common tasks
- Recent activity feed: Timeline-style list with icons, timestamps, and action descriptions

### Daily Tasks
- Top section: Date selector with today highlight, completion progress ring
- Task list: Grouped by category with collapsible headers, drag handles for reordering
- Inline editing: Click to edit task title, due date picker appears on date click
- Add task: Bottom-anchored input field (desktop) or FAB (mobile)

### To-Do List
- Filter bar: Tabs for All/Active/Completed, sort dropdown, tag filter multi-select
- Task cards: Priority color-coded left border (high: red, medium: amber, low: gray)
- Kanban view option: Toggle to column layout (To Do, In Progress, Done)
- Bulk actions: Select mode with floating action bar for mark complete/delete

### Reminders
- List view: Time-sorted with notification bell icons, upcoming highlighted
- Create reminder: Modal with time picker, repeat options (daily/weekly toggles), notification sound preview
- Notification badge: Red dot on app icon, bell icon in top bar

### Journal
- Calendar view: Month grid with mood emoji indicators on entry days
- Entry editor: Full-screen mode option, mood selector (emoji row at top), markdown support indicators
- Mood tracker: Dedicated chart showing mood trends over selected period (week/month/year)

### Memories
- Masonry grid: Staggered image gallery with fade-in on scroll
- Memory detail: Full-screen modal with large image, swipe navigation between memories
- Upload flow: Drag-and-drop zone with image compression notification (optimized for <5MB)

### Search & Export
- Global search: Overlay with search input, tabbed results (Tasks/Journals/Memories)
- Export panel: Checkbox selection for data types, format selector (JSON/CSV), download button

---

## Images

**Hero Image (Dashboard):**
- Warm, inspiring workspace photo (desk with journal, coffee, soft natural light)
- Placement: Top section with gradient overlay (bottom-to-top from background color to transparent)
- Dimensions: Full-width, aspect-ratio-[21/9] on desktop, aspect-ratio-[16/9] on mobile
- Treatment: Slightly desaturated with 0.85 opacity to maintain readability of overlaid welcome text

**Memory Module Images:**
- User-uploaded photos displayed in masonry grid
- Thumbnail size: aspect-ratio-square with object-cover
- Detail view: max-h-screen with object-contain to preserve aspect ratio
- Placeholder: Subtle gradient background with camera icon for empty states

**Journal Entry Images (optional user additions):**
- Inline images within journal text
- Max-width: full container width with rounded-lg corners
- Lazy loading with blur-up placeholder effect

**Empty State Illustrations:**
- Custom SVG illustrations (using icon libraries) for empty task lists, journals, memories
- Muted accent colors matching the module (purple for journal, blue for tasks)
- Centered with 120px size, positioned above empty state text