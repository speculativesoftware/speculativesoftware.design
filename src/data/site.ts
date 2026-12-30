// Exhibition texts and facts. Participant names and projects live in src/content/projects.
// Descriptions use Markdown with smart punctuation.

const name = "Fork the Future";
const subtitle = "Speculating with Software";
const dateLines = ["Opening: 22.01. at 19:00", "Exhibition: 23.01. to 31.01.27"];

export const exhibition = {
	/** The title alone, as shown in the middle bar */
	name,
	/** Shown in a bar of its own, below the title */
	subtitle,
	/** Title and subtitle as one title: the heading, the browser tab and search results */
	title: `${name}: ${subtitle}`,
	/** Label of the exhibition's section in the top row */
	label: "Exhibition",
	/** Label of the address' section in the bottom row */
	addressLabel: "Address",
	/** The days, as used in descriptions and alt texts */
	dates: "22.01.–31.01.2027",
	/** As shown in the bar above the title */
	dateLine: dateLines.join(". "),
	/** The same on separate lines, as printed on the postcards */
	dateLines,
	/** The same days for machines (ISO 8601) */
	startDate: "2027-01-22",
	endDate: "2027-01-31",
	venue: {
		name: "erstererster",
		street: "Pappelallee 69",
		postalCode: "10437",
		city: "Berlin",
		country: "DE",
	},
	/** Two paragraphs, separated by an empty line */
	description: `"Fork the Future: Speculating with Software" is an exhibition that explores software as the most dominant medium of our time. We continue to build software with little acknowledgement of its societal impacts.

Every piece of data, every interface, every algorithm and platform carries biased assumptions that determine our digital interactions, worldview and behavior, and yet, these assumptions are rarely challenged. Software is as society-shaping as our very own use of it. Every app, every design, every interaction shapes how we behave.

The exhibition showcases ongoing research and design projects from students of M.A programme, Speculative Software Design Studio at University of Applied Sciences, Potsdam.
`,
};

export const studio = {
	title: "M.A. Speculative Software Studio",
	university: "University of Applied Sciences Potsdam",
	description:
		"The [Master Studio Speculative Software](https://interface.fh-potsdam.de/ma-speculative-software/) at the [Design Department](https://www.fh-potsdam.de/en/study-further-education/departments/design-department) of the [University of Applied Sciences, Potsdam](https://www.fh-potsdam.de/en) is dedicated to the design and exploration of creative, experimental software user interfaces. It is part of a full-time two-year Master programme led by Prof. Boris Müller.",
};

/** The button that switches the noise on and off */
export const soundSwitch = {
	on: "Turn Noise On",
	/** While the noise plays */
	off: "Turn Noise Off",
};

export const participants = {
	/** Label of their section in the top row */
	label: "Participants",
	projectLink: "View project",
};

/** Shown on every participant's page until their texts and images are there */
export const profile = {
	homeLink: "Back to Home",
	/** Label of the section in the top row */
	aboutLabel: "About the Project",
	/** About five lines on the desktop; wraps like the exhibition's text */
	aboutText:
		"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse.",
	author: "Author Name",
	/** Runs through the middle of the page */
	title: "Project Title",
};

/** The bar at the bottom. It does not open a section. */
export const legal = [
	{ text: "Privacy", href: "https://www.fh-potsdam.de/datenschutz" },
	{ text: "Imprint", href: "https://www.fh-potsdam.de/impressum" },
];

const { dates, venue } = exhibition;

export const imageComparison = {
	title: "Bitmap comparison",
	choose: "Choose an image",
	hint: "The image stays in this browser.",
	error: "Cannot display this image. Choose a different file.",
	original: "Original",
	methods: { threshold: "Threshold", bayer: "Bayer 4 × 4", floyd: "Floyd–Steinberg" },
};

/** Shared ink and paper colors for the page and generated project previews. */
export const colors = { blue: "#0000ff", white: "#ffffff" };

export const site = {
	name: exhibition.name,
	description: `Exhibition "${exhibition.name}: ${exhibition.subtitle}" explores software as the dominant medium of our time. ${dateLines[0]}. ${dateLines[1]} at Galerie erstererster, Berlin.`,
	/** The preview image of a shared link: public/og-image.jpg */
	image: {
		path: "/og-image.jpg",
		width: 1200,
		height: 630,
		alt: `“${name}” and “${exhibition.subtitle}”, with the opening and exhibition dates, in white on blue bands over a gradient from white to blue to white`,
	},
};
