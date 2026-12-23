# My Final Exam Project

**Student:** __________________suhaima__  
**Roll No:** _______________010_____  
**Option/Topic:** Option A – Student Task Tracker

## Live Links

- **App (Vercel):** [Add your frontend Vercel URL]
- **API (Vercel):** https://student-task-tracker-backend.vercel.app
- **GitHub:** https://github.com/2622-4cs-010-lang/student-task-tracker

## FIRST 10 MINUTES

Follow these steps in order:

1. Open this project folder in VS Code.

2. **Supabase Setup**
   - Create a Supabase project.
   - Open SQL Editor.
   - Run `supabase/schema.sql`.
   - Copy your Project URL and Secret Key.

3. **Backend Setup**
   - Open the backend folder:
     ```bash
     cd backend
     ```
   - Create a `.env` file using `.env.example` as a reference.
   - Add your Supabase Project URL and Secret Key.
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the backend:
     ```bash
     npm run dev
     ```
   - Open http://localhost:3000/api/health
   - Expected result: `{"ok":true}`

4. **Frontend Setup** (open a second terminal)
   - Open the frontend folder:
     ```bash
     cd frontend
     ```
   - Create a `.env` file using `.env.example` as a reference.
   - Add:
     ```env
     VITE_API_URL=http://localhost:3000
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the frontend:
     ```bash
     npm run dev
     ```
   - Open http://localhost:5173

5. Follow the Step-by-Step Guide from Part 3, Step 3.4, to understand the API routes.

## Run It Locally

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`
- API Health Check: `http://localhost:3000/api/health`

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/items` | List all tasks |
| GET | `/api/items/:id` | Get one task |
| POST | `/api/items` | Create a new task |
| PATCH | `/api/items/:id` | Update task fields |
| DELETE | `/api/items/:id` | Delete a task |

## Task Fields

- `title` – Task title
- `description` – Task description
- `priority` – Low, Medium, or High
- `dueDate` – Task due date
- `status` – Pending or Done

## Special Features

- One-click Pending/Done status toggle.
- Pending task counter.
- Filter tasks by All, Pending, or Done.
- Form validation and error handling.
- Delete confirmation.

## Deployment

The frontend and backend are deployed separately using Vercel.

- Frontend: Vercel
- Backend: Vercel
- Database: Supabase
- Repository: GitHub

## Security Note

Never upload `.env` files or expose your Supabase Secret Key in the frontend or public GitHub repository.
