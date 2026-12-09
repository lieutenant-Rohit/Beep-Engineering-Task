# job-feed-starter (practice repo for a hiring task)

A small Python job feed. `jobfeed/feed.py` cleans `data/jobs.json` (325 fictional posts) into a fresher-only feed.
Run the tests: `pip install pytest && pytest -q`. Three tests fail today. See `ISSUE.md`.

## Mobile feed

From the project folder, run `python3 -m http.server 8000` and open `http://localhost:8000`. The page reads `data/jobs.json` and filters the fresher feed by city and role/company search.
