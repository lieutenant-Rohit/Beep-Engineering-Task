# Task 1: Bug fixes
- Issue 1: Fresher parsing — Broke: ranges used the upper bound. Changed: use the lower bound; fresher/internship map to zero. Discarded: nothing.
- Issue 2: City normalization — Broke: aliases/casing were inconsistent. Changed: normalize names so PUNE and Pune match. Discarded: nothing.
- Issue 3: Duplicate listings — Broke: case differences left duplicate company/title/city records. Changed: dedupe using normalized keys. Discarded: later duplicate records.
# Task 2: Backend
Broke: search had no HTTP endpoint. Changed: added WSGI GET /jobs with city/q filters and newest-first JSON. Discarded: nothing.
Prompt: “Analyze the repository and backend task, then develop the API functionality for GET /jobs with city and search filters, returning newest-first JSON.”
# Task 3: Frontend
Broke: PUNE appeared separately from Pune. Changed: lowercase before title casing; built a mobile-first fresher feed. Discarded: nothing.
Prompt: “Create a simple mobile-first fresher feed from data/jobs.json with a city filter and search box.” Deployed:

Live Link : https://task-seven-beryl.vercel.app
