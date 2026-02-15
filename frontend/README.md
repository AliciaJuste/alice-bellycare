# BellyCare Frontend Application

This is the frontend application for BellyCare, built with React, Vite, and styled with Tailwind CSS and Shadcn/ui. It connects to a separate Bun/TypeScript backend.

## 🚀 Getting Started

Follow these instructions to set up and run the frontend application locally.

### 1. Navigate to the Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

Using Bun as the package manager:

```bash
bun install
```

### 3. Configure Environment Variables

The frontend application requires public Supabase environment variables. Create a `.env` file in this `frontend/` directory (if it doesn't exist) and add the following:

```
VITE_NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

**Note:** The variables are prefixed with `VITE_` because this is a Vite project.

You can find these credentials in your Supabase Dashboard under `Settings > API`.

### 4. Run the Development Server

```bash
bun run dev
```

This will start the development server, usually accessible at `http://localhost:5173`.

### 5. Build for Production

```bash
bun run build
```

This command will compile the application for production deployment.

## 📦 Key Technologies

- **Framework:** React
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v3
- **UI Components:** Shadcn/ui
- **Routing:** React Router DOM
- **Backend Integration:** Supabase JavaScript Client
- **Package Manager:** Bun

## 🎨 Design System

For a detailed overview of the color palette, visual style, main layout, and UI components used in this project, please refer to the design system documentation:

- [.context/design-system.md](../.context/design-system.md)

## 📁 Project Structure

```
frontend/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images, icons, etc.
│   ├── components/
│   │   ├── ui/              # Shadcn/ui components (button, card, input, etc.)
│   │   └── layout/          # Layout components (Navbar, Sidebar)
│   ├── lib/                 # Utility functions, Supabase client
│   │   └── supabase/        # Supabase client instance
│   │   └── utils.ts         # Tailwind utility (cn function)
│   ├── pages/               # Main application pages (AuthPage, DashboardPage, etc.)
│   ├── App.tsx              # Main application component, layout integration, routing
│   ├── main.tsx             # Entry point, mounts React app
│   └── index.css            # Global styles, Tailwind directives
├── .context/                # Documentation specific to frontend
│   └── design-system.md
├── index.html               # Main HTML file
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── ...
```
