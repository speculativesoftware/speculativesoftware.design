import { getCollection, type CollectionEntry } from "astro:content";
import { exhibition, legal, participants, soundSwitch, studio } from "../data/site";
import { exhibitionHtml, studioHtml } from "./rich-text";

// The description of the page that the HTML (PageContent.astro) is built from.
// The script (src/scripts/future-gradients) reads the rows from that HTML and
// paints what lies behind them, so what can be seen and what assistive
// technology and agents read always match.

/** A text in the top row, with the lines that it opens below it */
export type PageSection = {
	/** Name of the section, also used by the script */
	id: "studio" | "exhibition" | "participants" | "address" | "swipe";
	/** Label of the button that opens it */
	label: string;
	/** Grid column of the label and of the lines (desktop format) */
	column: number;
	/** How far to the right its lines may run */
	lastColumn: number;
	/** A second copy of a text, without a button: phones open it at the bottom when scrolling or swiping */
	repeat?: boolean;
} & ({ html: string } | { lines: (string | { text: string; href: string })[] });

/** A running line: its text is repeated, a dot between the repetitions */
export interface PageTicker {
	id: "date" | "title" | "subtitle";
	text: string;
	/** Shown only to those who see the page; assistive technology reads the heading instead */
	decorative: boolean;
}

/** What only a participant's page shows */
export interface ProfileParts {
	home: { text: string; href: string };
	author: string;
	authorUrl?: string;
	/** Fills the upper half, as a two-color bitmap */
	image?: ImageMetadata | string;
}

export interface PageModel {
	profile?: ProfileParts;
	/** Main heading of the page, for assistive technology and search engines */
	heading: string;
	/** The texts of the top row, left to right. Their sections all open together below it. */
	sections: PageSection[];
	/** The running lines of the middle: the dates, the title and the subtitle, top to bottom */
	tickers: PageTicker[];
	/** Labels of the sound switch while the sound is off and on; the script swaps them */
	sound: typeof soundSwitch;
	/** The links in the bottom bar and their starting column */
	legal: { links: typeof legal; column: number };
}

export const readingColumns = { column: 3, lastColumn: 7 };

// Place the reading column and section texts on the shared 12-column grid.
export const gridVars = ({ column, lastColumn }: typeof readingColumns) => ({
	"--grid-col": column,
	"--grid-last": lastColumn,
});

// The address opens from the homepage's bottom bar.
function addressSection(): PageSection {
	const { name, street, postalCode, city } = exhibition.venue;
	return {
		id: "address",
		label: exhibition.addressLabel,
		...readingColumns,
		lines: [name, street, `${postalCode} ${city}`],
	};
}

const bottomBar = { sound: soundSwitch, legal: { links: legal, column: 8 } };

export function profileModel({
	author,
	url,
	title,
	splashImage,
}: CollectionEntry<"projects">["data"]): PageModel {
	const heading = title || author;
	return {
		heading,
		profile: {
			home: { text: participants.homeLink, href: "/" },
			author,
			authorUrl: url,
			image: splashImage,
		},
		sections: [],
		// The id gives it the size and speed of the line below the homepage's title
		tickers: [{ id: "subtitle", text: heading, decorative: true }],
		...bottomBar,
	};
}

export async function homeModel(): Promise<PageModel> {
	const projects = await getCollection("projects");
	const participantLinks = projects
		.sort((a, b) => a.data.author.localeCompare(b.data.author, "en"))
		.map(({ id, data }) => ({ text: data.author, href: `/participants/${id}/` }));

	return {
		heading: exhibition.title,
		sections: [
			{
				id: "participants",
				label: participants.label,
				column: 1,
				lastColumn: 2,
				lines: participantLinks,
			},
			{
				id: "exhibition",
				label: exhibition.label,
				...readingColumns,
				html: exhibitionHtml,
			},
			{
				id: "studio",
				label: studio.title,
				column: 8,
				lastColumn: 12,
				html: studioHtml,
			},
			addressSection(),
			{
				id: "swipe",
				label: exhibition.label,
				...readingColumns,
				html: exhibitionHtml,
				repeat: true,
			},
		],
		tickers: [
			{ id: "date", text: exhibition.dateLine, decorative: false },
			{ id: "title", text: exhibition.name, decorative: true },
			{ id: "subtitle", text: exhibition.subtitle, decorative: true },
		],
		...bottomBar,
	};
}
