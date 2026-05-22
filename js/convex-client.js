// Convex client configuration
const CONVEX_URL = "https://benevolent-wolverine-576.convex.cloud";

// Helper to call a Convex query
async function convexQuery(functionName, args = {}) {
  const url = `${CONVEX_URL}/api/query`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path: functionName, args }),
  });
  if (!response.ok) throw new Error(`Query failed: ${response.statusText}`);
  const result = await response.json();
  return result.value !== undefined ? result.value : result;
}

// Helper to call a Convex mutation
async function convexMutation(functionName, args = {}) {
  const url = `${CONVEX_URL}/api/mutation`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path: functionName, args }),
  });
  if (!response.ok) throw new Error(`Mutation failed: ${response.statusText}`);
  const result = await response.json();
  return result.value !== undefined ? result.value : result;
}

// Analytics tracking helper - call once per visitor per day
(function trackPageVisit() {
  // Generate or retrieve a unique visitor ID stored in localStorage
  let visitorId = localStorage.getItem('ollybee_visitor_id');
  if (!visitorId) {
    visitorId = 'v_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
    localStorage.setItem('ollybee_visitor_id', visitorId);
  }
  
  const page = window.location.pathname.replace(/\.html$/g, "").replace(/\/$/, "") || "home";
  fetch(`${CONVEX_URL}/api/mutation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      path: "functions/analytics.js:trackVisit",
      args: { page, visitor_id: visitorId }
    })
  }).catch(() => {});
})();
