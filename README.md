# SQL Easy Query

SQL Easy Query is an intelligent, natural-language database assistant. It allows you to connect to your existing databases and ask questions in plain English. Under the hood, it translates your questions into valid SQL queries, executes them securely, and returns the answers in a polished, easy-to-read format.

This project completely removes the barrier of needing to know SQL syntax to analyze your data.

## Features

- **Natural Language to SQL**: Just type what you want to know (e.g., "Show me the top 5 blog posts by view count"). The AI handles the complex joins, filtering, and aggregations.
- **Multiple Database Support**: Out-of-the-box support for SQLite, PostgreSQL, MySQL, SQL Server, and Oracle.
- **Auto-Correction Engine**: If the AI makes a slight syntax mistake or references a wrong column, the backend intercepts the database error and automatically asks the AI to fix itself in a retry loop.
- **Safe Mode (Read-Only) vs Developer Mode**: By default, connections are established in Safe Mode. Destructive queries (like `INSERT`, `DELETE`, `DROP`, `UPDATE`) are strictly blocked by our AST parser (`sqlglot`). You can toggle Developer Mode on the connection screen if you want the AI to modify data.
- **Persistent Connections**: Your connection string and preferences are saved locally so you don't have to re-enter them every time.
- **Streaming UI**: The React frontend uses Server-Sent Events (SSE) to give you real-time visibility into what the AI is doing (Retrieving schema -> Generating SQL -> Executing -> Summarizing).

## Screenshots

![Home Screen](./1.png)
![Connection Settings](./2.png)
![Chat Interface](./3.png)

## Tech Stack

**Backend:**
- Python 3 / FastAPI
- SQLAlchemy (for dynamic database connections and schema extraction)
- `sqlglot` (for AST parsing and security validation)
- Ollama (running locally for the LLM)

**Frontend:**
- React (with Vite)
- Lucide React (icons)
- CSS (Vanilla)

## Getting Started

### Prerequisites
1. Python 3.9+
2. Node.js 18+
3. Ollama installed and running locally with your preferred model (e.g., `llama3` or `mistral`).

### Quick Start (Windows)
The easiest way to start the application on Windows is to double-click the `start.bat` file located in the root directory. This script is fully automated and will:
1. Check if a Python virtual environment (`.venv`) exists in the backend. If not, it will create one and install all required dependencies!
2. Start the FastAPI backend server.
3. Check if Node dependencies (`node_modules`) exist in the frontend, installing them if necessary.
4. Start the Vite React frontend in a separate terminal window.

Once both windows are running and initialized, simply open your browser and navigate to `http://localhost:5173`.

### Manual Start

**1. Start the Backend:**
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # On Mac/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

**2. Start the Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## Step-by-Step Project Walkthrough

**Step 1: The Connection Screen**
- Upon opening `http://localhost:5173`, you will be greeted by the database connection screen.
- Select your target database type from the dropdown (SQLite, PostgreSQL, MySQL, SQL Server, or Oracle).
- You can toggle between "Manual Entry" (entering host, port, user, etc. individually) or "Connection String" to paste an existing SQLAlchemy URI.
- **Persistency:** Once you successfully connect, these details are saved to your browser's local storage. The next time you visit, it will auto-populate!

**Step 2: Choose Your Security Mode**
- At the bottom of the connection form, you'll see a toggle switch:
  - 🛡️ **Safe Mode (Read-Only):** This is the default. The AI can only execute `SELECT` queries. The backend's AST parser will strictly block any destructive commands (`INSERT`, `DROP`, `UPDATE`, `DELETE`).
  - ⚠️ **Developer Mode (Read/Write):** Toggle this on if you explicitly want the AI to modify your database records.

**Step 3: Ask Natural Language Questions**
- After clicking "Connect", you are taken to the Chat Dashboard.
- Simply type your question in the chat box, such as *"Show me all users who signed up this week."*
- You will see live streaming statuses updating you on the AI's progress:
  - *Retrieving schema...* -> *Generating SQL...* -> *Executing SQL...* -> *Summarizing results...*

**Step 4: The Auto-Correction Engine in Action**
- If the AI writes a query with a syntax error or references a non-existent column, you'll briefly see the status change to **Self-correcting SQL (Attempt X)...**
- The backend catches the raw database error and feeds it directly back to the AI, instructing it to fix its own mistake. It will retry up to 3 times automatically to ensure you get a successful result!

**Step 5: View the Results**
- The AI will respond with a natural, human-readable summary of the data.
- Below the summary, you can view the actual **Generated SQL** that was executed.
- You can also view the raw returned data formatted beautifully in an interactive **Result Table**.

## Security Note
While "Safe Mode" parses the AST to block known modifying commands, you should always exercise caution when connecting AI to production databases. It is highly recommended to provide the app with a set of database credentials that are natively restricted to read-only permissions at the database level.
