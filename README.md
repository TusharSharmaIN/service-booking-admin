# Service Booking Admin

A modern, high-performance administration panel for managing service bookings, built with React 19, Vite 8, and Tailwind CSS 4.

## 🚀 Quick Start

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Start Dev Server:**

   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

## 🛠️ Tech Stack

- **Core:** [React 19](https://react.dev/), [Vite 8](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Routing:** [React Router 7](https://reactrouter.com/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Data Fetching:** [TanStack Query v5](https://tanstack.com/query/latest)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/), [Radix UI](https://www.radix-ui.com/)
- **Type Safety:** [TypeScript](https://www.typescriptlang.org/)

## 📁 Project Structure

- `src/api`: API client and services.
- `src/components`: Shared components and UI primitives.
- `src/hooks`: Custom React hooks, including TanStack Query logic.
- `src/pages`: Main application views.
- `src/store`: Global state management with Zustand.
- `src/types`: Centralized TypeScript interfaces and types.
- `src/lib`: Helper functions and shared utilities.

## ⚡ Performance & Optimization

- **React Compiler (React Forget):** The codebase is optimized for the upcoming React Compiler. All form logic has been migrated to `useWatch` and other compiler-compatible APIs to ensure safe auto-memoization.
- **Strict Linting:** Enforced through ESLint and TypeScript to maintain code quality.
