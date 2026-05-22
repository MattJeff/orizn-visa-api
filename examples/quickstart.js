/**
 * Orizn Visa API — Quick Start Example (JavaScript / Node.js)
 *
 * Get your free API key at https://visa.orizn.app
 */

const API_KEY = "YOUR_API_KEY";
const BASE_URL = "https://visa.orizn.app/api/v1";

// ── 1. Quick check (no auth needed) ────────────────────────────────────────

async function quickCheck(passport, destination) {
  const res = await fetch(
    `${BASE_URL}/visa/check?passport=${passport}&destination=${destination}`
  );
  const data = await res.json();
  console.log(`${passport} → ${destination}: ${data.requirement}`);
  if (data.visa_free_days) console.log(`  Stay: up to ${data.visa_free_days} days`);
  console.log(`  Visa required: ${data.visa_required}`);
  return data;
}

// ── 2. Full details (auth required) ────────────────────────────────────────

async function fullDetails(passport, destination, lang = "en") {
  const res = await fetch(
    `${BASE_URL}/visa?passport=${passport}&destination=${destination}&lang=${lang}`,
    { headers: { "x-api-key": API_KEY } }
  );
  const { data, meta } = await res.json();

  console.log(`\n${data.passport} → ${data.destination} (${meta.lang})`);
  console.log(`  Requirement: ${data.requirement}`);
  console.log(`  Description: ${data.description}`);
  console.log(`  Documents: ${data.documents_required?.join(", ")}`);
  console.log(`  Verified: ${data.verified}`);
  console.log(`  Country: ${data.country_info.capital} (${data.country_info.currency})`);

  return data;
}

// ── 3. Bulk lookup (Pro plan) ──────────────────────────────────────────────

async function bulkLookup(passport, destinations = null) {
  const params = new URLSearchParams({ passport, lang: "en" });
  if (destinations) params.set("destination", destinations.join(","));

  const res = await fetch(`${BASE_URL}/visa/bulk?${params}`, {
    headers: { "x-api-key": API_KEY },
  });
  const data = await res.json();

  console.log(`\nBulk: ${data.passport} → ${data.total} destinations`);
  for (const d of data.destinations.slice(0, 5)) {
    console.log(`  ${d.destination}: ${d.requirement} (${d.visa_free_days ?? "n/a"} days)`);
  }

  return data;
}

// ── Run examples ───────────────────────────────────────────────────────────

async function main() {
  // Quick check — no API key needed
  await quickCheck("FRA", "JPN");
  await quickCheck("USA", "BRA");
  await quickCheck("IND", "GBR");

  // Full details — requires API key
  await fullDetails("FRA", "JPN", "en");
  await fullDetails("FRA", "JPN", "ja");

  // Bulk — requires Pro plan
  await bulkLookup("FRA", ["JPN", "USA", "DEU", "THA", "BRA"]);
}

main().catch(console.error);
