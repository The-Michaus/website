import { defineConfig } from "cf/config";

// Static site served by Cloudflare Workers static assets (no Worker script).
// Vite builds the site through @cloudflare/vite-plugin (see vite.config.js).
export default defineConfig({
	// Tracy Michau Account
	accountId: "5dabf6bf7da0bae026f26b80f52cfe71",
	worker: {
		name: "tracymichau",
		compatibilityDate: "2026-11-16",
		// No public *.workers.dev copy of the site; keep per-version preview
		// URLs so `cf previews deploy` gives non-production branches a link.
		workersDev: false,
		previewUrls: true,
		assets: {
			notFoundHandling: "404-page",
		},
		// www is attached so it gets a DNS record and certificate; a zone
		// redirect rule sends www.tracymichau.com/* to the apex before the
		// Worker runs.
		domains: ["tracymichau.com", "www.tracymichau.com"],
	},
});
