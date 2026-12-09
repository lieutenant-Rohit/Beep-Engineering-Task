"""Tiny job feed for freshers. Read data/jobs.json, clean it, and filter it."""
import json, re

CITY_ALIASES = {"bangalore": "Bengaluru", "gurgaon": "Gurugram", "delhi": "New Delhi", "navi mumbai": "Mumbai"}

def load(path="data/jobs.json"):
    with open(path) as f:
        return json.load(f)

def normalize_city(city):
    c = city.strip()
    return CITY_ALIASES.get(c.lower(), c.title())

def min_years(experience):
    """Smallest number of years a post accepts. 'Fresher'/'Internship' = 0."""
    e = experience.strip().lower()

    if "fresher" in e or "intern" in e:
        return 0

    match = re.search(r"\d+(?:\.\d+)?", e)
    if not match:
        return None

    years = float(match.group())
    return int(years) if years.is_integer() else years

def is_fresher(job):
    """A post is for freshers if it accepts 0 or 1 years."""
    y = min_years(job["experience"])
    return y is not None and y <= 1


def dedupe(jobs):
    """Remove the same post listed twice (same company + title + city)."""
    seen = set()
    unique_jobs = []

    for job in jobs:
        key = (
            job["company"].casefold(),
            job["title"].casefold(),
            job["city"].casefold(),
        )

        if key not in seen:
            seen.add(key)
            unique_jobs.append(job)

    return unique_jobs

def fresher_feed(jobs):
    return [dict(j, city=normalize_city(j["city"])) for j in dedupe(jobs) if is_fresher(j)]

def search(jobs, city=None, role_contains=None, fresher_only=True):
    matches = []

    for job in jobs:
        if (
            (city is None or normalize_city(job["city"]) == normalize_city(city))
            and (role_contains is None or role_contains.casefold() in job["title"].casefold())
            and (not fresher_only or is_fresher(job))
        ):
            matches.append(job)

    return sorted(matches, key=lambda job: job["posted_on"], reverse=True)