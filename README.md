# 🌳 Chitkara BFHL — Full Stack Engineering Challenge

A production-ready full-stack application that processes edge-relation data, builds hierarchical tree structures, detects cycles, and visualizes the results in a beautiful React UI.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 + Tailwind CSS 3 |
| Backend | Node.js + Express 4 |
| HTTP Client | Axios |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

---

## 📁 Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── InputSection.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── HierarchyCard.jsx
│   │   │   ├── TreeRenderer.jsx
│   │   │   ├── InvalidCard.jsx
│   │   │   ├── DuplicateCard.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── JsonModal.jsx
│   │   ├── pages/
│   │   │   └── HomePage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── .env.example
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── vercel.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── bfhlRoutes.js
│   │   ├── controllers/
│   │   │   └── bfhlController.js
│   │   ├── services/
│   │   │   └── hierarchyService.js
│   │   ├── utils/
│   │   │   └── responseHelpers.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── render.yaml
│
└── README.md
```

---

## 🚀 Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd project-root
```

### 2. Backend Setup

```bash
cd backend
npm install

# Copy and configure env
cp .env.example .env
# Edit .env: set PORT=5000

npm run dev
# Backend runs at http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy and configure env
cp .env.example .env
# Edit .env: set VITE_API_URL=http://localhost:5000

npm run dev
# Frontend runs at http://localhost:5173
```

---

## 🌐 Deployment

### Backend → Render

1. Push your code to a GitHub repository
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click **New → Web Service**
4. Connect your GitHub repository
5. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: `Node`
6. Add environment variables:
   ```
   NODE_ENV=production
   PORT=5000
   ```
7. Click **Deploy**
8. Note your Render URL: `https://your-app-name.onrender.com`

### Frontend → Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add environment variables:
   ```
   VITE_API_URL=https://your-render-app.onrender.com
   ```
6. Click **Deploy**

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Backend API URL | `https://your-app.onrender.com` |

> ⚠️ **Never commit `.env` files** — only commit `.env.example` files.

---

## 📡 API Documentation

### `GET /`

Health check endpoint.

**Response:**
```json
{
  "status": "running",
  "message": "BFHL Backend API is live",
  "version": "1.0.0",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

### `POST /bfhl`

Process edge data and build hierarchy trees.

**Request:**
```http
POST /bfhl
Content-Type: application/json

{
  "data": ["A->B", "A->C", "B->D", "C->E"]
}
```

**Success Response (200):**
```json
{
  "user_id": "yourname_ddmmyyyy",
  "email_id": "yourcollegeemail@domain.com",
  "college_roll_number": "yourrollnumber",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "B": { "D": {} },
        "C": { "E": {} }
      },
      "depth": 3,
      "has_cycle": false
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Invalid request: \"data\" must be an array"
}
```

---

## 📐 Processing Rules

### Validation

Valid edge format: `X->Y` where:
- `X` and `Y` are single uppercase letters (A–Z)
- `X ≠ Y` (self-loops are invalid)
- Spaces are trimmed before validation

### Duplicate Rule

When the same edge appears multiple times, only the **first occurrence** is used. The edge is recorded in `duplicate_edges`.

### Multi-Parent Rule

If a node would have multiple parents (e.g., `A->D` and `B->D`), only the **first parent assignment** wins. Later parent assignments are ignored.

### Cycle Detection

If a connected component contains a cycle, it is reported as:
```json
{
  "root": "X",
  "tree": {},
  "has_cycle": true
}
```
No `depth` is included for cyclic components.

### Depth Calculation

Depth = number of nodes in the longest root-to-leaf path.

Example: `A->B->C` has depth **3**.

### Largest Tree (Summary)

- Only valid (non-cyclic) trees are counted
- Tie-breaking: **lexicographically smaller root** wins

---

## 🧪 Example Test Cases

### Test 1: Simple tree

**Input:**
```json
{ "data": ["A->B", "A->C", "B->D"] }
```

**Expected:**
- 1 tree rooted at A, depth 3

---

### Test 2: Duplicates

**Input:**
```json
{ "data": ["A->B", "A->B", "A->B"] }
```

**Expected:**
- `duplicate_edges: ["A->B"]`
- 1 tree rooted at A

---

### Test 3: Cycle

**Input:**
```json
{ "data": ["A->B", "B->C", "C->A"] }
```

**Expected:**
- `has_cycle: true` for this component

---

### Test 4: Multiple trees

**Input:**
```json
{ "data": ["A->B", "C->D"] }
```

**Expected:**
- 2 separate trees

---

## 👤 Author Configuration

> **Before submitting, update these values in `backend/src/controllers/bfhlController.js`:**

```javascript
user_id: 'yourname_ddmmyyyy',          // e.g., john_01012002
email_id: 'yourcollegeemail@domain.com', // e.g., john@chitkara.edu.in
college_roll_number: 'yourrollnumber',   // e.g., 2110992345
```

---

## 🛡️ Quality Notes

- ✅ Zero `localhost` hardcoding — all URLs via environment variables
- ✅ CORS enabled for all origins
- ✅ Render `0.0.0.0` binding for proper hosting
- ✅ Vercel SPA rewrite rules configured
- ✅ Graceful error handling at all layers
- ✅ Mobile-responsive UI
- ✅ ESLint friendly code

---

*Chitkara Full Stack Engineering Challenge — Built with ❤️*
