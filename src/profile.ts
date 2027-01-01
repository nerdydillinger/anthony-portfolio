/**
 * Personal content for the site, in one place.
 *
 * Fill a value in and it appears on the site. Anything left empty ('' or [])
 * stays hidden, so unfinished slots never render as placeholder text.
 */
export const PROFILE = {
	// TODO(Anthony): one-line proof under your name on the home page — role + scope.
	proof: 'Director of Engineering: leading teams behind content, commerce and apps.',

	// TODO(Anthony): 2–3 short leadership highlights for the home page (one sentence each).
	highlights: ['Led engineering through two acquisitions.', 'Brought AI agents into how the team ships.'] as string[],

	// Short facts shown in one muted row under the proof line (dot-separated). Empty hides the row.
	facts: ['14+ years', '10 engineers', 'Complex, BuzzFeed, NTWRK'] as string[],

	// TODO(Anthony): full LinkedIn profile URL (header icon; also the "Get in touch" fallback).
	linkedinUrl: 'https://www.linkedin.com/in/anthonylrivera',

	// TODO(Anthony): résumé URL, e.g. a PDF added under public/ ('/resume.pdf') or an external link.
	resumeUrl: '',

	// TODO(Anthony): where "Get in touch" points — a mailto: address or your LinkedIn URL.
	// Left empty, the button falls back to linkedinUrl; if both are empty it stays hidden.
	contactUrl: '',

	// TODO(Anthony): About page bio, one string per paragraph.
	// The About link appears in the header once this has at least one paragraph.
	aboutBio: [
		"I'm Anthony Rivera, Director of Engineering at Complex NTWRK in New York. For 14+ years I've built the platforms behind digital media brands, staying with the same core teams through Complex Networks, BuzzFeed and NTWRK, and through the acquisitions that tied them together.",
		"I lead 10 engineers across web, commerce, video and apps. My work sits where product, infrastructure and people meet: modernizing systems without stopping the business, giving teams metrics they actually trust, and lately working out how AI agents fit into everyday engineering without wearing down the team's sense of safety and ownership.",
		"I'm happiest building on the edge. Cloudflare Workers, Durable Objects and D1 are my default toolkit, and I still ship side projects to keep my hands-on skills sharp. My background in analytics instrumentation means I care about measuring what we build, not just building it.",
		"Outside work, I play guitar and tinker with recording at home in New York.",
	] as string[],
};

