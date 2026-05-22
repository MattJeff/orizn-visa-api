"""
Orizn Visa API — Quick Start Example (Python)

Get your free API key at https://visa.orizn.app
"""

import requests

API_KEY = "YOUR_API_KEY"
BASE_URL = "https://visa.orizn.app/api/v1"


# ── 1. Quick check (no auth needed) ─────────────────────────────────────────

def quick_check(passport: str, destination: str):
    res = requests.get(
        f"{BASE_URL}/visa/check",
        params={"passport": passport, "destination": destination},
    )
    data = res.json()
    print(f"{passport} → {destination}: {data['requirement']}")
    if data.get("visa_free_days"):
        print(f"  Stay: up to {data['visa_free_days']} days")
    print(f"  Visa required: {data['visa_required']}")
    return data


# ── 2. Full details (auth required) ─────────────────────────────────────────

def full_details(passport: str, destination: str, lang: str = "en"):
    res = requests.get(
        f"{BASE_URL}/visa",
        params={"passport": passport, "destination": destination, "lang": lang},
        headers={"x-api-key": API_KEY},
    )
    body = res.json()
    data = body["data"]
    meta = body["meta"]

    print(f"\n{data['passport']} → {data['destination']} ({meta['lang']})")
    print(f"  Requirement: {data['requirement']}")
    print(f"  Description: {data['description']}")
    print(f"  Documents: {', '.join(data.get('documents_required', []))}")
    print(f"  Verified: {data['verified']}")
    print(f"  Country: {data['country_info']['capital']} ({data['country_info']['currency']})")
    return data


# ── 3. Bulk lookup (Pro plan) ────────────────────────────────────────────────

def bulk_lookup(passport: str, destinations: list[str] | None = None):
    params = {"passport": passport, "lang": "en"}
    if destinations:
        params["destination"] = ",".join(destinations)

    res = requests.get(
        f"{BASE_URL}/visa/bulk",
        params=params,
        headers={"x-api-key": API_KEY},
    )
    data = res.json()

    print(f"\nBulk: {data['passport']} → {data['total']} destinations")
    for d in data["destinations"][:5]:
        days = d.get("visa_free_days") or "n/a"
        print(f"  {d['destination']}: {d['requirement']} ({days} days)")
    return data


# ── Run examples ─────────────────────────────────────────────────────────────

if __name__ == "__main__":
    # Quick check — no API key needed
    quick_check("FRA", "JPN")
    quick_check("USA", "BRA")
    quick_check("IND", "GBR")

    # Full details — requires API key
    full_details("FRA", "JPN", "en")
    full_details("FRA", "JPN", "ja")

    # Bulk — requires Pro plan
    bulk_lookup("FRA", ["JPN", "USA", "DEU", "THA", "BRA"])
