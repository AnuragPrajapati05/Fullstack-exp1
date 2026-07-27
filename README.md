# 📱 Social Media Post Composer

> **A production-quality React.js application for composing and previewing social media posts across multiple platforms — built with Vite, JavaScript, and plain CSS.**

---

## 🎯 Project Overview

**Social Media Post Composer** is a dynamic, fully responsive front-end application that allows users to craft a single post and validate it for publishing across five major social media platforms simultaneously. The app enforces platform-specific rules (character limits, hashtag caps), provides live statistics, and offers a rich composer experience with emoji support, media upload, dark mode, and draft management.

---

## 🏫 Experiments

### Experiment 1.1.1 — Social Media Post Composer (Base)

Design and develop a dynamic post composer interface supporting multiple social media platforms with platform-specific validation, live preview, and rich UX features using React.js.

### Experiment 1.1.2 — Draft Management System ✨ NEW

Extend the Social Media Post Composer with a complete Draft Management System featuring CRUD operations, persistent localStorage storage, 20-second auto-save, mock API simulation, memoized selectors, and a beautiful 3-column responsive layout.

---

## 📋 Objectives

### Experiment 1.1.1
1. Implement a modular, component-based React architecture.
2. Apply platform-specific character limits and hashtag validation rules in real time.
3. Provide a live post preview with highlighted hashtags and mentions.
4. Build an accessible drag-and-drop media upload feature.
5. Compute and display detailed post statistics live.
6. Implement a custom toast notification system without any third-party library.
7. Support dark mode with persistence via `localStorage`.
8. Auto-save drafts using `localStorage` and restore them on page refresh.
9. Deliver a fully responsive layout.

### Experiment 1.1.2
1. Implement complete frontend draft management (Create, Read, Update, Delete, Duplicate, Rename).
2. Persist drafts using `localStorage` — survive page refresh.
3. 20-second auto-save with visual indicator.
4. Mock API service simulating async backend with 800ms delays.
5. Memoized selectors using `useMemo`, `useCallback`, and `React.memo`.
6. React Context to eliminate prop drilling.
7. Loading states (spinner, skeleton), success/error toasts.
8. Search, filter by platform, sort (newest/oldest/alphabetical/recently-edited).
9. Draft analytics dashboard (total, today, auto-saved, published, storage).
10. Responsive 3-column layout (desktop) → 2-column (tablet) → single (mobile).

---

## ✨ Features

### Experiment 1.1.1 Features

| Feature | Details |
|---|---|
| 🖊️ **Post Composer** | Large textarea with placeholder, emoji picker, auto-resize |
| 🌐 **Platform Cards** | Checkbox cards for X, LinkedIn, Facebook, Instagram, Threads |
| 📏 **Character Counter** | Live progress bar + SVG circle with green/orange/red states |
| ✅ **Smart Validation** | Smallest-limit enforcement, hashtag cap per platform, status pill |
| 🖼️ **Media Upload** | Drag-and-drop + browse, image preview, remove button |
| 👁️ **Live Preview** | Hashtag & mention highlighting, platform badges, image preview |
| 📊 **Post Statistics** | Words, lines, chars, reading time, hashtags, mentions, emojis |
| 🌙 **Dark Mode** | Full dark palette, persisted across sessions |
| 🔔 **Toast Notifications** | Custom toast system (success / warning / error / info) |
| 🎨 **Emoji Picker** | 32-emoji quick-picker with cursor-aware insertion |

### Experiment 1.1.2 Features (Draft Management System)

| Feature | Details |
|---|---|
| 💾 **Save Draft** | Save post text, platforms, image, hashtags, mentions, timestamp |
| ✏️ **Update Draft** | Re-clicking Save Draft on a loaded draft updates it (no duplicates) |
| 📂 **Load Draft** | Restores textarea, platforms, character counter, validation, preview |
| 📋 **Duplicate Draft** | One-click copy of any draft |
| 🗑️ **Delete Draft** | Trash icon + confirmation modal |
| ✏️ **Rename Draft** | Inline rename via modal |
| 🔍 **Search Drafts** | Live search by title, content, or platform |
| 🗂️ **Filter by Platform** | Filter buttons: All, LinkedIn, X, Instagram, Facebook, Threads |
| ↕️ **Sort Drafts** | Newest First / Oldest First / Alphabetical / Recently Edited |
| ⚡ **Auto-Save** | Every 20 seconds if changes exist — shows auto-save timestamp |
| 🏷️ **Status Badges** | Draft / Edited / Auto Saved / Ready / Published |
| 📊 **Analytics** | Total drafts, today's count, auto-saved, published, storage used |
| 🔄 **Mock API** | Simulated async backend with 800ms delay using Promises |
| ⏳ **Loading States** | Spinner on save/delete, skeleton cards while loading |
| 💬 **Rich Toasts** | Draft Saved / Updated / Deleted / Loaded / Auto Saved / Error |
| 🧠 **Memoization** | useMemo, useCallback, React.memo for performance |
| 🔁 **Context API** | DraftContext eliminates prop drilling |

---

## 📁 Folder Structure

```
FS 1.1 5thsem/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx                        # React entry point
    ├── App.jsx                         # Root component & state orchestration (1.1.1 + 1.1.2)
    ├── App.css                         # Layout, header, cards, buttons (3-column grid)
    ├── index.css                       # CSS variables, reset, dark mode, typography
    │
    ├── context/
    │   └── DraftContext.jsx            # [NEW 1.1.2] React Context + Provider
    │
    ├── hooks/
    │   └── useDrafts.js                # [NEW 1.1.2] CRUD, auto-save, memoized selectors
    │
    ├── services/
    │   ├── mockApi.js                  # [NEW 1.1.2] Simulated async API (800ms delay)
    │   └── storage.js                  # [NEW 1.1.2] localStorage abstraction layer
    │
    └── components/
        ├── PostComposer.jsx            # Textarea + emoji picker + draft badge
        ├── PostComposer.css
        ├── PlatformSelector.jsx        # Checkbox card grid, getEffectiveLimit helper
        ├── PlatformSelector.css
        ├── CharacterCounter.jsx        # Progress bar + SVG circle progress
        ├── CharacterCounter.css
        ├── ValidationMessage.jsx       # Status pill + animated warning/error list
        ├── ValidationMessage.css
        ├── MediaUpload.jsx             # Drag-and-drop file upload with preview
        ├── MediaUpload.css
        ├── Preview.jsx                 # Live post preview with highlights
        ├── Preview.css
        ├── PostStatistics.jsx          # Live word/line/emoji/hashtag stats grid
        ├── Toast.jsx                   # useToast hook + ToastContainer component
        ├── LoadingSpinner.jsx          # [NEW 1.1.2] Reusable SVG spinner
        └── draft/
            ├── DraftPanel.jsx          # [NEW 1.1.2] Main sidebar panel
            ├── DraftCard.jsx           # [NEW 1.1.2] Individual draft card
            ├── DraftToolbar.jsx        # [NEW 1.1.2] Sort dropdown + Clear All
            ├── DraftSearch.jsx         # [NEW 1.1.2] Live search input
            ├── DraftFilters.jsx        # [NEW 1.1.2] Platform filter buttons
            ├── DraftStats.jsx          # [NEW 1.1.2] Analytics cards
            ├── DraftModal.jsx          # [NEW 1.1.2] Delete/Rename modal
            └── DraftPanel.css          # [NEW 1.1.2] All draft component styles
```

---

## 🔧 Draft Management Workflow

```
User types post
      │
      ├──[20s interval]──→ Auto-Save ──→ mockApi.autoSaveDraft() ──→ localStorage ──→ status: 'auto-saved'
      │
      └──[Click Save Draft]──→ mockApi.saveDraft() OR mockApi.updateDraft()
                                     │
                                     └──→ storageService.saveDrafts() ──→ localStorage
                                               │
                                               └──→ UI Update (toast + draft card)

User clicks a Draft Card
      │
      └──[Load]──→ mockApi.loadDraft() ──→ Restores: text, platforms, char count, validation, preview

User publishes
      │
      └──→ mockApi.markPublished(activeDraftId) ──→ status: 'published' in draft list
```

---

## ⚡ Performance Optimizations (Experiment 1.1.2)

| Technique | Applied To |
|---|---|
| `React.memo` | DraftCard, DraftPanel, DraftStats, DraftSearch, DraftFilters, DraftToolbar |
| `useMemo` | filteredByPlatform, searchedDrafts, sortedDrafts, draftStats, platformCounts |
| `useCallback` | All event handlers in useDrafts, App.jsx, and draft components |
| Context API | DraftContext prevents prop drilling 3+ levels deep |
| localStorage abstraction | storageService.js centralizes all storage reads/writes |
| Skeleton loaders | DraftListSkeleton shows during async list loads |
| Spinner | LoadingSpinner shows during save/delete/load operations |

---

## 🎭 State Management (Experiment 1.1.2)

```
App.jsx (root)
├── text, selectedPlatforms, media  ──── composer state
├── useDrafts(text, platforms, media, stats)  ──── draft hook
│     ├── drafts[]                ← localStorage via storageService
│     ├── activeDraftId           ← currently loaded draft
│     ├── loadingOp               ← 'saving' | 'deleting' | 'loading' | null
│     ├── sortedDrafts            ← useMemo: filtered + searched + sorted
│     ├── draftStats              ← useMemo: counts + storage
│     └── platformCounts          ← useMemo: per-platform totals
└── DraftProvider (DraftContext)   ──── distributes hook output to all children
      └── DraftPanel
            ├── DraftStats        ← reads draftStats
            ├── DraftSearch       ← reads/writes searchQuery
            ├── DraftFilters      ← reads/writes filterPlatform
            ├── DraftToolbar      ← reads/writes sortOrder
            └── DraftCard[]       ← reads sortedDrafts, calls CRUD
```

---

## 🔌 Mock API Reference (Experiment 1.1.2)

All methods in `services/mockApi.js` return `Promise<{ success: boolean, draft?: Object }>`.

| Method | Delay | Description |
|---|---|---|
| `mockApi.saveDraft(data)` | 800ms | Create new draft |
| `mockApi.loadDraft(id)` | 400ms | Fetch single draft |
| `mockApi.updateDraft(id, data)` | 800ms | Update existing draft |
| `mockApi.deleteDraft(id)` | 800ms | Delete draft |
| `mockApi.duplicateDraft(id)` | 600ms | Clone a draft |
| `mockApi.autoSaveDraft(id, data)` | 300ms | Upsert for auto-save |
| `mockApi.markPublished(id)` | 400ms | Set status to 'published' |
| `mockApi.clearAllDrafts()` | 500ms | Delete all drafts |

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### Steps

```bash
# 1. Clone or download the project
git clone <your-repo-url>
cd "FS 1.1 5thsem"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will open at **http://localhost:5173**

---

## 🖥️ How to Run

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Build for production (outputs to `/dist`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **React 19** | UI component library |
| **Vite 8** | Build tool and dev server |
| **JavaScript (ES2022+)** | Application logic |
| **Plain CSS** | All styling — variables, grid, flexbox, animations |
| **localStorage API** | Draft persistence and theme preference |
| **File API / URL.createObjectURL** | Client-side image previewing |
| **React Hooks** | `useState`, `useEffect`, `useRef`, `useCallback`, `useMemo` |
| **React Context API** | Draft state distribution without prop drilling |
| **Promise / async-await** | Mock API asynchronous operations |

---

## 📚 Learning Outcomes

### Experiment 1.1.1
1. Design modular React applications with clear separation of concerns.
2. Use React Hooks effectively — `useState`, `useEffect`, `useRef`, `useCallback`.
3. Apply CSS custom properties for consistent theming and dark mode.
4. Build responsive layouts using CSS Grid and Flexbox.
5. Handle browser APIs like `localStorage`, `File`, `URL.createObjectURL`.

### Experiment 1.1.2
1. **Implement full CRUD** for client-side data management.
2. **Create custom hooks** (`useDrafts`) encapsulating complex state logic.
3. **Use React Context API** to share state without prop drilling.
4. **Apply memoization** with `useMemo`, `useCallback`, and `React.memo`.
5. **Simulate async APIs** using Promises and async/await patterns.
6. **Design loading UX** with spinners and skeleton loaders.
7. **Build multi-criteria filtering** with search, platform filter, and sort.
8. **Implement auto-save** patterns with interval-based background tasks.

---

## 🔮 Future Scope

- [ ] **Backend Integration** – Connect to real social media APIs
- [ ] **Scheduling** – Schedule posts for a specific date and time
- [ ] **AI Content Suggestions** – AI-powered hashtag and copy suggestions
- [ ] **Team Collaboration** – Multi-user editing and approval workflow
- [ ] **Rich Text Editor** – Bold, italic, link formatting
- [ ] **Draft Export** – Export drafts as JSON / CSV
- [ ] **Draft Tags** – Custom tags and categories for drafts
- [ ] **Virtual Scrolling** – React Window for 100+ drafts

---

## 👨‍💻 Author

> **Anurag Prajapati** — Full Stack Web Development, 5th Semester Lab Experiments (1.1.1 & 1.1.2)

---

## 📄 License

This project is for educational purposes. Feel free to fork and extend.


---

## 🏫 Aim

Design and develop a dynamic post composer interface supporting multiple social media platforms with platform-specific validation, live preview, and rich UX features using React.js.

---

## 📋 Objectives

1. Implement a modular, component-based React architecture.
2. Apply platform-specific character limits and hashtag validation rules in real time.
3. Provide a live post preview with highlighted hashtags and mentions.
4. Build an accessible drag-and-drop media upload feature.
5. Compute and display detailed post statistics live.
6. Implement a custom toast notification system without any third-party library.
7. Support dark mode with persistence via `localStorage`.
8. Auto-save drafts using `localStorage` and restore them on page refresh.
9. Deliver a fully responsive two-column layout (desktop) / single-column (mobile).

---

## ✨ Features

| Feature | Details |
|---|---|
| 🖊️ **Post Composer** | Large textarea with placeholder, emoji picker, auto-resize |
| 🌐 **Platform Cards** | Checkbox cards for X, LinkedIn, Facebook, Instagram, Threads |
| 📏 **Character Counter** | Live progress bar + SVG circle with green/orange/red states |
| ✅ **Smart Validation** | Smallest-limit enforcement, hashtag cap per platform, status pill |
| 🖼️ **Media Upload** | Drag-and-drop + browse, image preview, remove button |
| 👁️ **Live Preview** | Hashtag & mention highlighting, platform badges, image preview |
| 📊 **Post Statistics** | Words, lines, chars, reading time, hashtags, mentions, emojis |
| 🌙 **Dark Mode** | Full dark palette, persisted across sessions |
| 💾 **Auto-Save Draft** | Debounced 1 s save to `localStorage`, restored on refresh |
| 🔔 **Toast Notifications** | Custom toast system (success / warning / error / info) |
| 🎨 **Emoji Picker** | 32-emoji quick-picker with cursor-aware insertion |

---

## 📁 Folder Structure

```
FS 1.1 5thsem/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root component & state orchestration
    ├── App.css                   # Layout, header, cards, buttons, toast
    ├── index.css                 # CSS variables, reset, dark mode, typography
    └── components/
        ├── PostComposer.jsx      # Textarea + emoji picker + draft badge
        ├── PostComposer.css
        ├── PlatformSelector.jsx  # Checkbox card grid, getEffectiveLimit helper
        ├── PlatformSelector.css
        ├── CharacterCounter.jsx  # Progress bar + SVG circle progress
        ├── CharacterCounter.css
        ├── ValidationMessage.jsx # Status pill + animated warning/error list
        ├── ValidationMessage.css
        ├── MediaUpload.jsx       # Drag-and-drop file upload with preview
        ├── MediaUpload.css
        ├── Preview.jsx           # Live post preview with highlights
        ├── Preview.css
        ├── PostStatistics.jsx    # Live word/line/emoji/hashtag stats grid
        └── Toast.jsx             # useToast hook + ToastContainer component
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### Steps

```bash
# 1. Clone or download the project
git clone <your-repo-url>
cd "FS 1.1 5thsem"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will open at **http://localhost:5173**

---

## 🖥️ How to Run

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Build for production (outputs to `/dist`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

## 📸 Screenshots

> _Add screenshots of your running app here._

| Light Mode | Dark Mode |
|---|---|
| _(screenshot)_ | _(screenshot)_ |

| Post Composer | Platform Selection |
|---|---|
| _(screenshot)_ | _(screenshot)_ |

---

## 🔮 Future Scope

- [ ] **Backend Integration** – Connect to real social media APIs (Twitter/X API, LinkedIn API, etc.)
- [ ] **Scheduling** – Schedule posts for a specific date and time
- [ ] **Analytics Dashboard** – Track engagement metrics post-publish
- [ ] **Multiple Draft Slots** – Save and manage multiple drafts simultaneously
- [ ] **AI Content Suggestions** – Use AI to suggest hashtags and improve post copy
- [ ] **Team Collaboration** – Multi-user editing and approval workflow
- [ ] **Rich Text Editor** – Bold, italic, link formatting in the composer
- [ ] **Post Templates** – Save and reuse post templates

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **React 19** | UI component library |
| **Vite 8** | Build tool and dev server |
| **JavaScript (ES2022+)** | Application logic |
| **Plain CSS** | All styling — variables, grid, flexbox, animations |
| **localStorage API** | Draft persistence and theme preference |
| **File API / URL.createObjectURL** | Client-side image previewing |
| **React Hooks** | `useState`, `useEffect`, `useRef`, `useCallback` |

---

## 📚 Learning Outcomes

Upon completing this project, students will be able to:

1. **Design modular React applications** with clear separation of concerns and reusable components.
2. **Use React Hooks effectively** — `useState` for state management, `useEffect` for side-effects, `useRef` for DOM access.
3. **Implement custom hooks** (e.g., `useToast`) to encapsulate reusable logic.
4. **Apply CSS custom properties** (variables) for consistent theming and dark mode support.
5. **Build responsive layouts** using CSS Grid and Flexbox with mobile-first media queries.
6. **Handle browser APIs** like `localStorage`, `File`, `URL.createObjectURL`, and `DragEvent`.
7. **Write accessible HTML** with ARIA labels, roles, and keyboard-navigable interactive elements.
8. **Implement real-time validation** with dynamic UI feedback tied to computed state.

---

## 👨‍💻 Author

> **Anurag Prajapati** — Full Stack Web Development, 5th Semester Lab Experiment

---

## 📄 License

This project is for educational purposes. Feel free to fork and extend.
#   F u l l s t a c k - e x p 1  
 