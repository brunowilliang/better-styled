import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge, fromTheme, validators } from "tailwind-merge";

const { isAny, isArbitraryValue, isArbitraryVariable, isNumber } = validators;

const spacing = [fromTheme("spacing"), isArbitraryVariable, isArbitraryValue];
const safeArea = [
	"safe",
	{ safe: spacing, "safe-or": spacing, "safe-offset": spacing },
];
const number = [isNumber, isArbitraryValue, isArbitraryVariable];

const animationTypes = ["entering", "exiting", "layout"];

// uw-{type}-* presets are open-ended, so any value that is not a modifier is a preset
const animationGroups = Object.fromEntries(
	animationTypes.flatMap((type) => [
		[`uw-${type}`, [{ [`uw-${type}`]: [isAny] }]],
		[`uw-${type}-duration`, [{ [`uw-${type}-duration`]: number }]],
		[`uw-${type}-delay`, [{ [`uw-${type}-delay`]: number }]],
		[
			`uw-${type}-ease`,
			[{ [`uw-${type}-ease`]: ["linear", "in", "out", "in-out", "bounce"] }],
		],
		[`uw-${type}-springify`, [`uw-${type}-springify`]],
		[`uw-${type}-damping`, [{ [`uw-${type}-damping`]: number }]],
		[`uw-${type}-stiffness`, [{ [`uw-${type}-stiffness`]: number }]],
		[`uw-${type}-mass`, [{ [`uw-${type}-mass`]: number }]],
	]),
);

const twMerge = extendTailwindMerge<string>({
	extend: {
		classGroups: {
			"border-curve": [{ border: ["continuous", "circular"] }],
			p: [{ p: safeArea }],
			px: [{ px: safeArea }],
			py: [{ py: safeArea }],
			ps: [{ ps: safeArea }],
			pe: [{ pe: safeArea }],
			pt: [{ pt: safeArea }],
			pr: [{ pr: safeArea }],
			pb: [{ pb: safeArea }],
			pl: [{ pl: safeArea }],
			m: [{ m: safeArea }],
			mx: [{ mx: safeArea }],
			my: [{ my: safeArea }],
			ms: [{ ms: safeArea }],
			me: [{ me: safeArea }],
			mt: [{ mt: safeArea }],
			mr: [{ mr: safeArea }],
			mb: [{ mb: safeArea }],
			ml: [{ ml: safeArea }],
			inset: [{ inset: safeArea }],
			top: [{ top: safeArea }],
			right: [{ right: safeArea }],
			bottom: [{ bottom: safeArea }],
			left: [{ left: safeArea }],
			start: [{ start: safeArea }],
			end: [{ end: safeArea }],
			"x-safe": [{ x: safeArea }],
			"y-safe": [{ y: safeArea }],
			...animationGroups,
		},
		conflictingClassGroups: {
			inset: ["x-safe", "y-safe"],
			"inset-x": ["x-safe"],
			"inset-y": ["y-safe"],
			"x-safe": ["inset-x", "left", "right"],
			"y-safe": ["inset-y", "top", "bottom"],
		},
	},
});

export const cn = (...inputs: ClassValue[]): string | undefined => {
	const result = twMerge(clsx(inputs));
	return result || undefined;
};
