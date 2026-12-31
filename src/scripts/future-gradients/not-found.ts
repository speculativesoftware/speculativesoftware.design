// ABOUTME: Runs the landing page glitch continuously behind the missing-page message.
// ABOUTME: Uses gradient rows across the entire canvas without menu or ticker bars.
import { MAX_ROWS } from "./config";
import { Glitch } from "./glitch";
import { createGradient } from "./gradient";
import { pickUnitCount, setUnitCount } from "./layout";
import { reducedMotion } from "./media";
import { drawGradientRows } from "./render";
import { Sound } from "./sound";
import { state, view } from "./state";

function start() {
	const root = document.querySelector<HTMLElement>("main[data-continuous]")!;
	Sound.onChange = () => Sound.update(null, 0);
	function enableNoise(event: MouseEvent) {
		if (event.target instanceof Element && event.target.closest("a")) return;
		Sound.start();
		window.removeEventListener("click", enableNoise);
	}
	window.addEventListener("click", enableNoise);

	const canvas = root.querySelector("canvas")!;
	const ctx = canvas.getContext("2d");
	if (!ctx || matchMedia("(forced-colors: active)").matches) return;
	view.canvas = canvas;
	view.ctx = ctx;
	state.rows = Array.from({ length: MAX_ROWS }, () => createGradient(0));
	Glitch.attach(root, Sound.flicker);

	function resize() {
		Glitch.clear();
		canvas.width = Math.round(canvas.clientWidth * devicePixelRatio);
		canvas.height = Math.round(canvas.clientHeight * devicePixelRatio);
		const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
		setUnitCount(pickUnitCount(canvas.height, canvas.clientHeight, rem));
		drawGradientRows();
	}

	let frame: number;
	let previous: number;
	function animate(now: number) {
		if (Glitch.advance((now - previous) / 1000)) drawGradientRows();
		previous = now;
		frame = requestAnimationFrame(animate);
	}

	function syncMotion() {
		cancelAnimationFrame(frame);
		if (document.hidden || reducedMotion.matches) {
			if (Glitch.clear()) drawGradientRows();
			return;
		}
		previous = performance.now();
		frame = requestAnimationFrame(animate);
	}

	resize();
	new ResizeObserver(resize).observe(canvas);
	void document.fonts.ready.then(() => {
		state.fontsLoaded = true;
		document.addEventListener("visibilitychange", syncMotion);
		reducedMotion.addEventListener("change", syncMotion);
		syncMotion();
	});
}

start();
