// src/lib/bouquet.ts
var PRESET_SLOTS = [
	{
		x: 200,
		y: 122,
		r: 0,
		s: .96
	},
	{
		x: 156,
		y: 132,
		r: -16,
		s: .92
	},
	{
		x: 244,
		y: 132,
		r: 16,
		s: .92
	},
	{
		x: 118,
		y: 158,
		r: -28,
		s: .88
	},
	{
		x: 282,
		y: 158,
		r: 28,
		s: .88
	},
	{
		x: 174,
		y: 158,
		r: -8,
		s: 1
	},
	{
		x: 226,
		y: 158,
		r: 8,
		s: 1
	},
	{
		x: 134,
		y: 186,
		r: -22,
		s: .95
	},
	{
		x: 266,
		y: 186,
		r: 22,
		s: .95
	},
	{
		x: 200,
		y: 182,
		r: 0,
		s: 1.04
	},
	{
		x: 160,
		y: 206,
		r: -12,
		s: .98
	},
	{
		x: 240,
		y: 206,
		r: 12,
		s: .98
	},
	{
		x: 200,
		y: 222,
		r: 0,
		s: 1.02
	},
	{
		x: 112,
		y: 210,
		r: -32,
		s: .86
	},
	{
		x: 288,
		y: 210,
		r: 32,
		s: .86
	},
	{
		x: 138,
		y: 116,
		r: -20,
		s: .84
	},
	{
		x: 262,
		y: 116,
		r: 20,
		s: .84
	},
	{
		x: 174,
		y: 242,
		r: -10,
		s: .9
	},
	{
		x: 226,
		y: 242,
		r: 10,
		s: .9
	}
];
function createPlacedFlower(id, index) {
	const slot = PRESET_SLOTS[index % PRESET_SLOTS.length];
	const jitterX = index >= PRESET_SLOTS.length ? index * 19 % 36 - 18 : 0;
	const jitterY = index >= PRESET_SLOTS.length ? index * 13 % 28 - 14 : 0;
	return {
		id,
		x: Math.round(slot.x + jitterX),
		y: Math.round(slot.y + jitterY),
		s: slot.s,
		r: slot.r
	};
}
var FLOWERS = [
	{
		id: "rose-red",
		name: "Mawar Merah",
		meaning: "Cinta & Ketulusan",
		color: "#e11d48",
		accentColor: "#9f1239"
	},
	{
		id: "rose-pink",
		name: "Mawar Pink",
		meaning: "Kasih Sayang & Kekaguman",
		color: "#f472b6",
		accentColor: "#db2777"
	},
	{
		id: "tulip-yellow",
		name: "Tulip Kuning",
		meaning: "Keceriaan & Harapan",
		color: "#facc15",
		accentColor: "#ca8a04"
	},
	{
		id: "sunflower",
		name: "Matahari",
		meaning: "Kehangatan & Kebahagiaan",
		color: "#f59e0b",
		accentColor: "#78350f"
	},
	{
		id: "lily-white",
		name: "Lily Putih",
		meaning: "Kesucian & Kedamaian",
		color: "#f8fafc",
		accentColor: "#cbd5e1"
	},
	{
		id: "lavender",
		name: "Lavender",
		meaning: "Ketenangan & Keanggunan",
		color: "#a855f7",
		accentColor: "#7e22ce"
	},
	{
		id: "daisy",
		name: "Daisy",
		meaning: "Kesetiaan & Awal Baru",
		color: "#ffffff",
		accentColor: "#fbbf24"
	},
	{
		id: "babys-breath",
		name: "Baby's Breath",
		meaning: "Kelembutan Abadi",
		color: "#f1f5f9",
		accentColor: "#94a3b8"
	}
];
var WRAPS = [
	{
		id: "kraft",
		name: "Kraft Klasik",
		mainColor: "#d4a373",
		innerColor: "#e9c496",
		shadowColor: "#b07d4f",
		textColor: "#4a3525"
	},
	{
		id: "blush",
		name: "Pastel Pink",
		mainColor: "#fbcfe8",
		innerColor: "#fdf2f8",
		shadowColor: "#f472b6",
		textColor: "#831843"
	},
	{
		id: "cream",
		name: "Cream Elegan",
		mainColor: "#f5efe6",
		innerColor: "#ffffff",
		shadowColor: "#d6ccc2",
		textColor: "#44403c"
	},
	{
		id: "sage",
		name: "Sage Green",
		mainColor: "#b7c9b5",
		innerColor: "#dce6db",
		shadowColor: "#8fa88c",
		textColor: "#2c3e2a"
	},
	{
		id: "lilac",
		name: "Soft Lilac",
		mainColor: "#ddd6fe",
		innerColor: "#f5f3ff",
		shadowColor: "#a78bfa",
		textColor: "#4c1d95"
	}
];
var RIBBONS = [
	{
		id: "crimson",
		name: "Merah Marun",
		color: "#be123c",
		darkColor: "#881337"
	},
	{
		id: "champagne",
		name: "Champagne",
		color: "#d4af37",
		darkColor: "#a16207"
	},
	{
		id: "rose",
		name: "Dusty Rose",
		color: "#f472b6",
		darkColor: "#db2777"
	},
	{
		id: "ivory",
		name: "Ivory",
		color: "#e7e5e4",
		darkColor: "#a8a29e"
	},
	{
		id: "emerald",
		name: "Emerald",
		color: "#059669",
		darkColor: "#065f46"
	}
];
var CARD_THEMES = [
	{
		id: "romantic",
		name: "Romantis",
		bg: "#fff1f2",
		border: "#fecdd3",
		accent: "#e11d48",
		text: "#4c0519"
	},
	{
		id: "warm",
		name: "Hangat",
		bg: "#fffbeb",
		border: "#fde68a",
		accent: "#d97706",
		text: "#451a03"
	},
	{
		id: "botanical",
		name: "Botanical",
		bg: "#f0fdf4",
		border: "#bbf7d0",
		accent: "#15803d",
		text: "#052e16"
	},
	{
		id: "minimal",
		name: "Minimalis",
		bg: "#ffffff",
		border: "#e2e8f0",
		accent: "#334155",
		text: "#0f172a"
	}
];
var DEFAULT_STATE = {
	flowers: [
		"rose-red",
		"rose-pink",
		"rose-red",
		"babys-breath",
		"tulip-yellow",
		"rose-pink",
		"rose-red",
		"babys-breath",
		"lily-white",
		"rose-pink",
		"tulip-yellow",
		"rose-red",
		"babys-breath",
		"lavender",
		"rose-pink"
	].map((id, i) => createPlacedFlower(id, i)),
	wrap: "kraft",
	ribbon: "crimson",
	to: "Kamu yang Spesial",
	from: "Seseorang",
	message: "Semoga hari-harimu selalu seindah dan seharum bunga-bunga ini. Terima kasih sudah selalu ada!",
	cardTheme: "romantic"
};
export { WRAPS as a, RIBBONS as i, DEFAULT_STATE as n, createPlacedFlower as o, FLOWERS as r, CARD_THEMES as t };
