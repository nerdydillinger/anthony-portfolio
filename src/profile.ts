/**
 * Personal content for the site, in one place.
 *
 * Fill a value in and it appears on the site. Anything left empty ('' or [])
 * stays hidden, so unfinished slots never render as placeholder text.
 */
export const PROFILE = {
	// TODO(Anthony): one-line proof under your name on the home page — role + scope.
	proof: 'Director of Engineering; Leading teams behind content, commerce and apps.',

	// TODO(Anthony): 2–3 short leadership highlights for the home page (one sentence each).
	highlights: ['Led engineering through two acquisitions.', 'Brought AI agents into how the team ships.'] as string[],

	// TODO(Anthony): full LinkedIn profile URL (header icon; also the "Get in touch" fallback).
	linkedinUrl: 'https://www.linkedin.com/in/anthonylrivera',

	// TODO(Anthony): résumé URL, e.g. a PDF added under public/ ('/resume.pdf') or an external link.
	resumeUrl: '',

	// TODO(Anthony): where "Get in touch" points — a mailto: address or your LinkedIn URL.
	// Left empty, the button falls back to linkedinUrl; if both are empty it stays hidden.
	contactUrl: '',

	// TODO(Anthony): About page bio, one string per paragraph.
	// The About link appears in the header once this has at least one paragraph.
	aboutBio: [] as string[],
};

