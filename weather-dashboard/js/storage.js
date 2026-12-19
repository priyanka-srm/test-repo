/* ==========================================
   LOCAL STORAGE FUNCTIONS
========================================== */

/* ---------- Theme ---------- */

export function saveTheme(theme) {
  localStorage.setItem("weatherTheme", theme);
}

export function loadTheme() {
  return localStorage.getItem("weatherTheme");
}

/* ---------- Recent Searches ---------- */

export function saveRecentSearch(city) {
  let searches = getRecentSearches();

  // Remove duplicate
  searches = searches.filter((item) => item !== city);

  // Add latest city to beginning
  searches.unshift(city);

  // Keep only latest 5 searches
  searches = searches.slice(0, 5);

  localStorage.setItem("recentCities", JSON.stringify(searches));
}

export function getRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem("recentCities")) || [];
  } catch {
    return [];
  }
}

export function clearRecentSearches() {
  localStorage.removeItem("recentCities");
}
