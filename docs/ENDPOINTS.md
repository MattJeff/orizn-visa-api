# API Reference

Base URL: `https://visa.orizn.app`

Authentication: `x-api-key` header

---

## GET /api/v1/visa/check

Quick visa check. **No API key required.**

### Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `passport` | string | Yes | Passport country ISO3 code (e.g. `FRA`) |
| `destination` | string | Yes | Destination country ISO3 code (e.g. `JPN`) |

### Response

```json
{
  "passport": "FRA",
  "destination": "JPN",
  "requirement": "visa_free",
  "visa_free_days": 90,
  "visa_required": false
}
```

---

## GET /api/v1/visa

Full visa details. **API key required.**

### Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `passport` | string | Yes | Passport ISO3 code |
| `destination` | string | Yes | Destination ISO3 code |
| `lang` | string | No | Language code (default: `en`). Free plan: `en` only |

### Supported Languages

`fr` `en` `es` `pt` `de` `it` `ja` `ko` `zh` `ru` `ar` `hi` `th` `vi` `tl`

### Response

```json
{
  "data": {
    "passport": "FRA",
    "destination": "JPN",
    "requirement": "visa_free",
    "visa_free_days": 90,
    "visa_required": false,
    "description": "French citizens can enter Japan without a visa...",
    "documents_required": ["Valid passport (6 months minimum)", "..."],
    "process": ["No prior formalities required", "..."],
    "visa_types": [],
    "extension": null,
    "embassy": {},
    "tips": ["Check passport validity before departure", "..."],
    "processing_time": null,
    "cost": null,
    "validity": null,
    "max_stay": "90 days",
    "country_info": {
      "currency": "Yen (JPY)",
      "language": "Japanese",
      "timezone": "UTC+9",
      "capital": "Tokyo"
    },
    "verified": true,
    "source": "official"
  },
  "meta": {
    "lang": "en",
    "api_version": "1.0",
    "coverage": "199 passports x 199 destinations",
    "languages": 15,
    "powered_by": "Orizn Visa API"
  }
}
```

### Plan Restrictions

| Field | Free | Starter | Pro+ |
|-------|------|---------|------|
| `description` | English only | 15 languages | 15 languages |
| `documents_required` | English only | 15 languages | 15 languages |
| `embassy` | Hidden | Hidden | Full data |
| `tips` | Hidden | Full | Full |

---

## GET /api/v1/visa/bulk

All destinations for one passport. **Pro plan required.** Counts as 1 API request.

### Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `passport` | string | Yes | Passport ISO3 code |
| `destination` | string | No | Comma-separated ISO3 codes to filter (omit = all 199) |
| `lang` | string | No | Language code (default: `en`) |

### Response

```json
{
  "passport": "FRA",
  "lang": "en",
  "total": 199,
  "destinations": [
    {
      "destination": "JPN",
      "requirement": "visa_free",
      "visa_free_days": 90,
      "description": "French citizens can enter Japan..."
    }
  ]
}
```

---

## GET /api/v1/visa/stats

Database statistics. **No API key required.**

### Response

```json
{
  "coverage": {
    "visa_details": 39585,
    "passports": 199,
    "destinations": 199,
    "translations": 554190,
    "languages": 15
  },
  "supported_languages": [
    {"code": "fr", "name": "Francais"},
    {"code": "en", "name": "English"}
  ],
  "requirement_distribution": {
    "visa_free": 15432,
    "visa_required": 14231,
    "e_visa": 5432
  },
  "api_version": "1.0"
}
```

---

## GET /api/v1/visa/changes

Policy change history. **Starter plan required.**

### Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `passport` | string | No | Filter by passport ISO3 |
| `destination` | string | No | Filter by destination ISO3 |
| `since` | string | No | Changes after date (YYYY-MM-DD) |
| `type` | string | No | Change type filter |
| `limit` | integer | No | Results per page (max 200, default 50) |
| `offset` | integer | No | Pagination offset |

### Change Types

`requirement_changed` `days_changed` `new_policy` `suspended` `restored` `fee_changed` `process_changed`

### Response

```json
{
  "data": [
    {
      "id": 42,
      "passport_iso3": "FRA",
      "destination_iso3": "CHN",
      "change_type": "requirement_changed",
      "old_requirement": "visa_required",
      "new_requirement": "visa_free",
      "old_days": null,
      "new_days": 15,
      "summary": "China now offers visa-free entry for French citizens",
      "effective_date": "2026-03-01",
      "detected_at": "2026-02-15T10:30:00Z",
      "verified": true
    }
  ],
  "pagination": {
    "total": 156,
    "limit": 50,
    "offset": 0,
    "has_more": true
  }
}
```

---

## Webhooks (Business plan)

### GET /api/v1/visa/webhooks

List your webhooks.

### POST /api/v1/visa/webhooks

Create a webhook.

```json
{
  "url": "https://yourapp.com/webhooks/visa",
  "passport_filter": ["FRA", "DEU"],
  "destination_filter": ["JPN"]
}
```

Returns a `secret` for HMAC signature verification. Store it securely.

### DELETE /api/v1/visa/webhooks?id=7

Delete a webhook by ID.

---

## Error Codes

| Code | Meaning |
|------|---------|
| `400` | Invalid parameters |
| `401` | Missing API key |
| `403` | Invalid key or insufficient plan |
| `404` | Pair not found |
| `429` | Rate limit exceeded |

## Rate Limit Headers

```
X-RateLimit-Limit: 3000
X-RateLimit-Remaining: 2847
X-Plan: free
```
