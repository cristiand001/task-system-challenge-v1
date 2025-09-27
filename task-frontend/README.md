# Task Management Frontend

React + TypeScript frontend for the Task Management System.

## 🚀 Features

- ✅ Create, read, update, and delete tasks
- 📊 View task estimates (pending, in progress, total)
- 🌳 Manage subtasks with unlimited nesting
- 🔍 Filter by status and priority
- 🎨 Clean, modern UI with Tailwind CSS
- ⚡ Fast and responsive with React Query

## 📋 Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:3000`

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage

### Development

1. Make sure the backend is running on port 3000
2. Start the frontend:
   ```bash
   npm run dev
   ```
3. Open http://localhost:5173

### Features

**Main View:**

- View all tasks in a list
- Filter by status and priority
- Click on a task to see details
- Create new tasks with the "+ Create Task" button

**Task Details:**

- View complete task information
- See all subtasks (nested)
- View calculated estimates
- Edit task properties
- Delete task
- Add subtasks

**Task Form:**

- Title (required)
- Description
- Priority (Low, Medium, High, Urgent)
- Status (Backlog, Unstarted, Started, Completed, Canceled)
- Estimate (hours)

## 🏗️ Project Structure

```
src/
├── components/
│   ├── TaskList.tsx       # List of tasks
│   ├── TaskForm.tsx       # Create task form
│   └── TaskDetail.tsx     # Task detail modal
├── services/
│   └── api.ts            # API client
├── types/
│   └── task.ts           # TypeScript types
├── App.tsx               # Main component
├── main.tsx              # Entry point
└── index.css             # Tailwind styles
```

## 🎨 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Icons

## 🔧 Configuration

### API URL

The API URL is configured in `src/services/api.ts`:

```typescript
const API_URL = "http://localhost:3000/api/tasks";
```

Change this if your backend runs on a different port.

### Vite Proxy

For development, Vite proxies `/api` requests to the backend:

```typescript
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true
    }
  }
}
```

## 📱 Screenshots

### Main View

- Task list with status indicators
- Filter controls
- Estimates summary

### Task Detail

- Complete task information
- Nested subtasks
- Edit and delete actions

## 🐛 Troubleshooting

**CORS errors:**

- Make sure the backend has CORS enabled
- Backend should include `cors` middleware

**Connection refused:**

- Verify backend is running on port 3000
- Check `src/services/api.ts` for correct URL

**Tasks not loading:**

- Open browser console for errors
- Verify API is responding: `curl http://localhost:3000/api/tasks`

## 🚀 Deployment

### Build

```bash
npm run build
```

Output will be in `dist/` directory.

### Deploy

Deploy the `dist/` folder to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting

**Important:** Update the API URL in production!

## 📄 License

MIT
