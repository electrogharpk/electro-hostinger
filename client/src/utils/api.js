const configuredApiBase = import.meta.env.VITE_API_URL || "/api";
const canonicalSiteOrigins = new Set([
  "https://electroghar.pk",
  "https://www.electroghar.pk",
]);

// The canonical domain's Vercel API deployment is currently failing to reach
// Supabase. Use the healthy production alias for browser requests on that site.
export const API_BASE =
  typeof window !== "undefined" &&
  canonicalSiteOrigins.has(window.location.origin) &&
  configuredApiBase === "/api"
    ? "https://electrogharv1.vercel.app/api"
    : configuredApiBase;

/**
 * Fetch wrapper with error handling
 */
async function fetchApi(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const error = new Error(err.error || `API Error: ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

// ── Products ──────────────────────────────────────────────────
export const api = {
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchApi(`/products?${query}`);
  },
  getProduct: (slug) => fetchApi(`/products/${slug}`),
  getFeaturedProducts: () => fetchApi("/products/featured"),
  getBrands: () => fetchApi("/products/brands"),
  suggestProducts: (q) => fetchApi(`/products/suggest?q=${encodeURIComponent(q)}`),
  getLatestProducts: (limit = 8) =>
    fetchApi(`/products?sort=created_at&order=desc&limit=${limit}`),

  // ── Categories ──────────────────────────────────────────────
  getHeroImages: () => fetchApi("/hero-images"),
  getCategories: () => fetchApi("/categories"),

  // ── Blogs ────────────────────────────────────────────────────
  getBlogs: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchApi(`/blogs?${query}`);
  },
  getBlog: (slug) => fetchApi(`/blogs/${slug}`),
  getFeaturedBlog: () => fetchApi("/blogs/featured"),
  getBlogCategories: () => fetchApi("/blog-categories"),

  // ── Admin ─────────────────────────────────────────────────────
  adminLogin: (body) =>
    fetchApi("/admin/login", { method: "POST", body: JSON.stringify(body) }),
};
