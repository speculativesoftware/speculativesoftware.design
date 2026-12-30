import { satteri } from "@astrojs/markdown-satteri";
import { exhibition, site, studio } from "../data/site";
import { plainText } from "./project-description";

const base = new URL(import.meta.env.SITE);
const renderer = await satteri({
	features: { smartPunctuation: true },
	hastPlugins: [
		{
			name: "external-links",
			element: {
				filter: ["a"],
				visit(node, ctx) {
					const href = node.properties?.href;
					if (typeof href !== "string") return;
					if (new URL(href, base).origin === base.origin) return;
					ctx.setProperty(node, "target", "_blank");
					ctx.setProperty(node, "rel", "noopener noreferrer");
				},
			},
		},
	],
}).createRenderer({});

export const exhibitionHtml = (await renderer.render(exhibition.description)).code;
export const studioHtml = (await renderer.render(studio.description)).code;

export async function descriptionText(markdown: string) {
	return plainText((await renderer.render(markdown)).code);
}

export function warnIfDescriptionTooLong(text: string, source: string) {
	if (!import.meta.env.PROD) return;
	const length = Array.from(text).length;
	const limits = [];
	if (length > 125) limits.push("og:description (125)");
	if (length > 150) limits.push("meta description (150)");
	if (limits.length) {
		console.warn(
			`[WARN] [metadata] ${source}: description has ${length} characters, exceeding ${limits.join(" and ")}.`,
		);
	}
}

export const siteDescription = await descriptionText(site.description);
warnIfDescriptionTooLong(siteDescription, "src/data/site.ts (site.description)");

/** Shorten preview text at a word boundary, counting the ellipsis in the limit. */
export function excerpt(text: string, limit: number): string {
	const chars = Array.from(text);
	if (chars.length <= limit) return text;

	const start = chars.slice(0, limit);
	const space = start.lastIndexOf(" ");
	return (
		start
			.slice(0, space > 0 ? space : limit - 1)
			.join("")
			.trimEnd() + "…"
	);
}
