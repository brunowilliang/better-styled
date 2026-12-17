import { describe, expect, it } from "bun:test";
import { cn } from "better-styled";

describe("cn: border-continuous / border-circular", () => {
	it("keeps the border color when border-continuous comes after it", () => {
		expect(cn("border-2 border-accent", "border-continuous")).toBe(
			"border-2 border-accent border-continuous",
		);
	});

	it("keeps the curve when a border width and color come after it", () => {
		expect(cn("border-continuous", "border-2 border-white/80")).toBe(
			"border-continuous border-2 border-white/80",
		);
	});

	it("lets border-circular replace border-continuous", () => {
		expect(cn("border-continuous", "border-circular")).toBe("border-circular");
		expect(cn("border-circular", "border-continuous")).toBe(
			"border-continuous",
		);
	});

	it("still replaces border colors with each other", () => {
		expect(cn("border-continuous border-red-500", "border-accent")).toBe(
			"border-continuous border-accent",
		);
	});

	it("merges per variant", () => {
		expect(cn("ios:border-continuous", "ios:border-circular")).toBe(
			"ios:border-circular",
		);
		expect(cn("border-continuous", "ios:border-circular")).toBe(
			"border-continuous ios:border-circular",
		);
	});
});

describe("cn: safe area utilities", () => {
	const properties = [
		"p",
		"px",
		"py",
		"ps",
		"pe",
		"pt",
		"pr",
		"pb",
		"pl",
		"m",
		"mx",
		"my",
		"ms",
		"me",
		"mt",
		"mr",
		"mb",
		"ml",
		"inset",
		"top",
		"right",
		"bottom",
		"left",
		"start",
		"end",
	];

	it.each(
		properties,
	)("%s-safe replaces and is replaced by a spacing value", (property) => {
		expect(cn(`${property}-4`, `${property}-safe`)).toBe(`${property}-safe`);
		expect(cn(`${property}-safe`, `${property}-4`)).toBe(`${property}-4`);
	});

	it.each(
		properties,
	)("%s-safe, -safe-or-*, -safe-offset-* and -safe-[value] share the same group", (property) => {
		const safe = `${property}-safe`;
		const or = `${property}-safe-or-4`;
		const offset = `${property}-safe-offset-4`;
		const custom = `${property}-safe-[20px]`;

		expect(cn(safe, or)).toBe(or);
		expect(cn(or, offset)).toBe(offset);
		expect(cn(offset, custom)).toBe(custom);
		expect(cn(custom, safe)).toBe(safe);
		expect(cn(`${property}-2`, offset)).toBe(offset);
	});

	it("accepts numeric and arbitrary values after safe", () => {
		expect(cn("pb-safe-4", "pb-2")).toBe("pb-2");
		expect(cn("pt-safe-[20px]", "pt-safe-or-8")).toBe("pt-safe-or-8");
	});

	it("keeps the conflict rules between shorthand and sides", () => {
		expect(cn("pt-4 pb-4", "py-safe")).toBe("py-safe");
		expect(cn("px-4", "p-safe")).toBe("p-safe");
		expect(cn("p-safe", "pt-4")).toBe("p-safe pt-4");
		expect(cn("mt-2 mb-2", "my-safe")).toBe("my-safe");
		expect(cn("top-4 left-4", "inset-safe")).toBe("inset-safe");
	});

	it("handles negative margins", () => {
		expect(cn("-mt-safe", "-mt-2")).toBe("-mt-2");
		expect(cn("-mt-2", "mt-safe")).toBe("mt-safe");
	});

	it("does not touch unrelated classes", () => {
		expect(cn("bg-red-500 pt-safe", "mb-4")).toBe("bg-red-500 pt-safe mb-4");
		expect(cn("justify-end", "justify-end-safe")).toBe("justify-end-safe");
	});

	it("merges per variant", () => {
		expect(cn("ios:pt-safe", "ios:pt-4")).toBe("ios:pt-4");
		expect(cn("pt-safe", "ios:pt-4")).toBe("pt-safe ios:pt-4");
	});
});

describe("cn: x-safe / y-safe", () => {
	it("x-safe replaces horizontal insets and is replaced by them", () => {
		expect(cn("inset-x-0", "x-safe")).toBe("x-safe");
		expect(cn("right-2 left-2", "x-safe")).toBe("x-safe");
		expect(cn("x-safe", "inset-x-0")).toBe("inset-x-0");
		expect(cn("x-safe", "inset-0")).toBe("inset-0");
	});

	it("y-safe replaces vertical insets and is replaced by them", () => {
		expect(cn("inset-y-0", "y-safe")).toBe("y-safe");
		expect(cn("top-2 bottom-2", "y-safe")).toBe("y-safe");
		expect(cn("y-safe", "inset-y-0")).toBe("inset-y-0");
		expect(cn("y-safe", "inset-0")).toBe("inset-0");
	});

	it("does not mix the axes", () => {
		expect(cn("x-safe", "y-safe")).toBe("x-safe y-safe");
		expect(cn("inset-x-0", "y-safe")).toBe("inset-x-0 y-safe");
	});

	it("handles the or and offset forms", () => {
		expect(cn("x-safe", "x-safe-or-4")).toBe("x-safe-or-4");
		expect(cn("y-safe-or-4", "y-safe-offset-2")).toBe("y-safe-offset-2");
	});
});

describe("cn: accent-* classes", () => {
	it("replaces accent colors with each other", () => {
		expect(cn("accent-red-500", "accent-blue-500")).toBe("accent-blue-500");
		expect(cn("accent-transparent", "accent-red-500/50")).toBe(
			"accent-red-500/50",
		);
		expect(cn("accent-red-500", "accent-[#fff]")).toBe("accent-[#fff]");
	});

	it("keeps variants and unrelated color utilities", () => {
		expect(cn("accent-red-500 dark:accent-white", "accent-blue-500")).toBe(
			"dark:accent-white accent-blue-500",
		);
		expect(cn("accent-white", "bg-white")).toBe("accent-white bg-white");
	});
});

describe("cn: uw-* animation classes", () => {
	const types = ["entering", "exiting", "layout"];

	it.each(types)("replaces uw-%s presets with each other", (type) => {
		expect(cn(`uw-${type}-fade-in`, `uw-${type}-zoom-in`)).toBe(
			`uw-${type}-zoom-in`,
		);
		expect(cn(`uw-${type}-fade-in-right`, `uw-${type}-bounce-in`)).toBe(
			`uw-${type}-bounce-in`,
		);
	});

	it.each(types)("replaces uw-%s modifiers of the same kind", (type) => {
		expect(cn(`uw-${type}-duration-500`, `uw-${type}-duration-1000`)).toBe(
			`uw-${type}-duration-1000`,
		);
		expect(cn(`uw-${type}-duration-[1200]`, `uw-${type}-duration-300`)).toBe(
			`uw-${type}-duration-300`,
		);
		expect(cn(`uw-${type}-delay-100`, `uw-${type}-delay-500`)).toBe(
			`uw-${type}-delay-500`,
		);
		expect(cn(`uw-${type}-ease-linear`, `uw-${type}-ease-in-out`)).toBe(
			`uw-${type}-ease-in-out`,
		);
		expect(cn(`uw-${type}-ease-in`, `uw-${type}-ease-bounce`)).toBe(
			`uw-${type}-ease-bounce`,
		);
		expect(cn(`uw-${type}-springify`, `uw-${type}-springify`)).toBe(
			`uw-${type}-springify`,
		);
		expect(cn(`uw-${type}-damping-10`, `uw-${type}-damping-15`)).toBe(
			`uw-${type}-damping-15`,
		);
		expect(cn(`uw-${type}-stiffness-200`, `uw-${type}-stiffness-100`)).toBe(
			`uw-${type}-stiffness-100`,
		);
		expect(cn(`uw-${type}-mass-1`, `uw-${type}-mass-2`)).toBe(
			`uw-${type}-mass-2`,
		);
	});

	it("keeps presets and different modifiers together", () => {
		const classes =
			"uw-entering-fade-in uw-entering-duration-1000 uw-entering-delay-500 uw-entering-ease-bounce uw-entering-springify uw-entering-damping-10 uw-entering-stiffness-200 uw-entering-mass-1";

		expect(cn(classes)).toBe(classes);
	});

	it("keeps the three types independent", () => {
		const classes =
			"uw-entering-fade-in uw-exiting-fade-out uw-layout-linear-transition uw-entering-duration-500 uw-exiting-duration-150 uw-layout-duration-300";

		expect(cn(classes)).toBe(classes);
	});

	it("merges per variant", () => {
		expect(cn("ios:uw-entering-fade-in", "ios:uw-entering-zoom-in")).toBe(
			"ios:uw-entering-zoom-in",
		);
		expect(cn("uw-entering-fade-in", "ios:uw-entering-zoom-in")).toBe(
			"uw-entering-fade-in ios:uw-entering-zoom-in",
		);
	});
});

describe("cn: default behavior", () => {
	it("keeps merging standard tailwind classes and ignoring falsy values", () => {
		expect(cn("bg-red-500 p-4", false, undefined, "p-2", "bg-blue-500")).toBe(
			"p-2 bg-blue-500",
		);
		expect(cn("border-2 border-red-500", "border-4")).toBe(
			"border-red-500 border-4",
		);
	});

	it("returns undefined when there are no classes", () => {
		expect(cn()).toBeUndefined();
		expect(cn(false, undefined, "")).toBeUndefined();
	});
});
