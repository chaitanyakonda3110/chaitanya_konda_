/** Resolve a public-folder path against Vite's base so it works on GitHub Pages sub-paths. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
