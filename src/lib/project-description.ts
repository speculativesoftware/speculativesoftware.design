// ABOUTME: Extracts plain text from rendered Markdown for metadata.
// ABOUTME: Project summaries use the first paragraph that contains text.
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";

function textContent(node: DefaultTreeAdapterTypes.ChildNode): string {
	if ("value" in node) return node.value;
	if (node.nodeName === "br") return " ";
	return "childNodes" in node ? node.childNodes.map(textContent).join("") : "";
}

export function plainText(html: string): string {
	return parseFragment(html).childNodes.map(textContent).join(" ").replace(/\s+/g, " ").trim();
}

export function firstParagraph(html = ""): string | undefined {
	for (const node of parseFragment(html).childNodes) {
		if (node.nodeName !== "p") continue;
		const text = textContent(node).replace(/\s+/g, " ").trim();
		if (text) return text;
	}
}
