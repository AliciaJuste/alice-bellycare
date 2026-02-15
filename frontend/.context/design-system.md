# Frontend Design System - BellyCare

## Overview

This document details the design decisions and the implementation of the core Design System for the BellyCare frontend application. It covers color palette, visual style, main layout, and the chosen UI component strategy.

## 1. Design Preferences

### Color Palette: Modern Green (Vibrant Turquoise)

- **Primary (Turquoise Vibrante):** `hsl(175 65% 40%)` - `#23b49c`
  - _Purpose:_ Key elements, primary action buttons, highlights. Evokes health and vitality.
- **Secondary (Verde Suave):** `hsl(140 10% 95%)` - `#F0F4F2`
  - _Purpose:_ Secondary backgrounds, passive navigation, visual rest.
- **Accent (Coral Cálido):** `hsl(18 90% 60%)` - `#F06C3E`
  - _Purpose:_ Important calls to action, notifications, strong highlights.
- **Background (Blanco Puro):** `hsl(0 0% 100%)` - `#FFFFFF`
  - _Purpose:_ Clean main application background.
- **Foreground (Gris Oscuro):** `hsl(222.2 84% 4.9%)` - `#0D0F12`
  - _Purpose:_ Main text for high contrast and readability.
- **Muted (Gris Claro):** `hsl(210 40% 96.1%)` - `#F0F4F8`
  - _Purpose:_ Secondary text, subtle borders, discreet component backgrounds.
- **Card (Blanco Puro):** `hsl(0 0% 100%)` - `#FFFFFF`
  - _Purpose:_ Background for cards and elevated surfaces.
- **Border (Gris Medio):** `hsl(214.3 31.8% 91.4%)` - `#E0E3E7`
  - _Purpose:_ Borders for inputs, separators.
- **Radius:** `0.5rem` (Slightly rounded corners)

### Visual Style: Moderno/Bold

- **Characteristics:**
  - **Spacing:** Generous, for a clean and readable interface.
  - **Borders:** Slightly rounded, for a modern and friendly feel.
  - **Shadows:** Subtle to moderate, for depth and highlighting without overwhelming.
  - **Typography:** Modern sans-serif, clear for excellent on-screen readability.

### Main Layout: Sidebar Collapsible

- **Structure:**
  - **Navigation:** Collapsible sidebar on the left.
  - **Header:** Top navigation bar with essential elements (logo, title, user profile).
  - **Content Area:** Main content area next to the sidebar and below the header.
- **Rationale:** Ideal for applications with multiple main sections, offering flexibility and modern UX.

### Priority UI Components

All identified categories are critical for the MVP:

- Buttons & CTAs
- Cards & Containers
- Forms & Inputs
- Modals & Dialogs

## 2. UI Component Strategy: shadcn/ui

- **Rationale:** Chosen for its efficiency, quality, integrated accessibility, and customizability, significantly accelerating development time.

### Installed Components:

- `button`
- `card`
- `input`
- `label`
- `form`
- `dialog`
- `avatar`
- `dropdown-menu`
- `tabs`
- `select`
- `separator`

## 3. Frontend Project Setup

- **Framework:** React (with Vite)
- **Package Manager:** bun
- **Project Location:** `frontend/` subdirectory
- **Global Styles:** Configured in `frontend/src/index.css` with custom CSS variables (HSL values) and Tailwind directives.
- **Tailwind CSS:** Configured `frontend/tailwind.config.ts` with custom theme colors and content paths.
- **TypeScript:** `tsconfig.json` consolidated for `shadcn/ui` compatibility.
- **Utilities:** `frontend/src/lib/utils.ts` for `cn()` utility.
- **Routing:** `react-router-dom` integrated for client-side routing.

## 4. Layout Components

- **Navbar:** `frontend/src/components/layout/navbar.tsx`
  - Responsive, with logo, navigation links (Dashboard, History), and user dropdown menu.
  - Uses `Button`, `Avatar`, `DropdownMenu` from `shadcn/ui`.
- **Sidebar:** `frontend/src/components/layout/sidebar.tsx`
  - Collapsible, responsive, with logo, navigation links (Dashboard, History, Profile), and collapse button.
  - Uses `lucide-react` for icons.
- **Main Layout:** Integrated in `frontend/src/App.tsx`, combining Navbar and Sidebar, managing sidebar collapse state.

## 5. Demo Pages

- **AuthPage (`/login`):** `frontend/src/pages/AuthPage.tsx`
  - Functional login/signup forms with Supabase Auth integration.
  - Uses `Card`, `Label`, `Input`, `Button`, `Tabs` from `shadcn/ui`.
  - Displays demo credentials.
- **DashboardPage (`/dashboard`):** `frontend/src/pages/DashboardPage.tsx`
  - Placeholder content demonstrating `Card` and `Button` components.
- **HistoryPage (`/history`):`** `frontend/src/pages/HistoryPage.tsx`
  - Placeholder content demonstrating `Card`, `Button`, `Input`, `Select`, `Separator` components.
- **ProfilePage (`/profile`):** `frontend/src/pages/ProfilePage.tsx`
  - Placeholder content demonstrating `Card`, `Label`, `Input`, `Button` components.

## 6. Next Steps

The core Design System and frontend scaffolding are complete. The application is ready to be run locally to verify the visual integration.
The next step would be to implement the actual data fetching and business logic for the demo pages, connecting them fully to the Supabase backend.
