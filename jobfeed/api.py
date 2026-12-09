"""Minimal WSGI HTTP API for searching the job feed."""
import json
from pathlib import Path
from urllib.parse import parse_qs
from wsgiref.simple_server import make_server

from .feed import load, search


JOBS_PATH = Path(__file__).resolve().parent.parent / "data" / "jobs.json"


def app(environ, start_response):
    """Serve GET /jobs as JSON, with optional city and q filters."""
    if environ.get("PATH_INFO") != "/jobs":
        status, payload = "404 Not Found", {"error": "Not found"}
    elif environ.get("REQUEST_METHOD", "GET").upper() != "GET":
        status, payload = "405 Method Not Allowed", {"error": "Method not allowed"}
    else:
        params = parse_qs(environ.get("QUERY_STRING", ""))
        city = params.get("city", [None])[0]
        query = params.get("q", [None])[0]
        results = search(load(JOBS_PATH), city=city, role_contains=query)
        status, payload = "200 OK", results

    body = json.dumps(payload).encode("utf-8")
    headers = [("Content-Type", "application/json; charset=utf-8"),
               ("Content-Length", str(len(body)))]
    if status == "405 Method Not Allowed":
        headers.append(("Allow", "GET"))
    start_response(status, headers)
    return [body]


if __name__ == "__main__":
    with make_server("127.0.0.1", 8000, app) as server:
        print("Job feed API listening at http://127.0.0.1:8000/jobs")
        server.serve_forever()
