/** Top-bar links, shared with the mobile drawer. */

// Base URL for the backend (same as services/api.ts reads from env)
const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") ?? "http://localhost:8000";

export const NAV_LINKS = [
  {
    label:    "Catalogue",
    href:     "#",
    icon:     "grid_view",
    active:   true,
    external: false,
  },
  {
    label:  "API Reference",
    href:   `${API_BASE}/docs`,
    icon:   "api",
    active: false,
    external: true,
  },
  {
    label:  "ReDoc",
    href:   `${API_BASE}/redoc`,
    icon:   "description",
    active: false,
    external: true,
  },
  {
    label:  "OEO Ontology",
    href:   "https://openenergyplatform.org/ontology/",
    icon:   "hub",
    active: false,
    external: true,
  },
  {
    label:  "Project Docs",
    href:   `https://thd-spatial-ai.github.io/OpenTech-DB/`,
    icon:   "article",
    active: false,
    external: true,
  },
] as const;
