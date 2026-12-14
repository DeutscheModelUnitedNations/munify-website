/** A piece of the MUNify symbol: its outline and the unit vector from the table outwards */
export type ChamberPiece = { d: string; dx: number; dy: number };

type Box = { minX: number; minY: number; maxX: number; maxY: number };

/** How many numbers each path command takes, and which of them are the end point */
const ARITY: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, A: 7 };

/** The corners a subpath passes through (arcs by their end points, which is enough to tell
 * where a piece lies and whether one lies inside another) */
function boxOf(subpath: string): Box {
	const tokens = subpath.match(/[MLHVAZ]|-?\d*\.?\d+/g) ?? [];
	const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
	let x = 0;
	let y = 0;
	let index = 0;
	while (index < tokens.length) {
		const command = tokens[index];
		const arity = ARITY[command] ?? 0;
		const values = tokens.slice(index + 1, index + 1 + arity).map(Number);
		index += 1 + arity;
		if (command === 'H') x = values[0];
		else if (command === 'V') y = values[0];
		else if (arity > 0) [x, y] = values.slice(-2);
		else continue;
		box.minX = Math.min(box.minX, x);
		box.maxX = Math.max(box.maxX, x);
		box.minY = Math.min(box.minY, y);
		box.maxY = Math.max(box.maxY, y);
	}
	return box;
}

const contains = ({ outer, inner }: { outer: Box; inner: Box }) =>
	inner.minX >= outer.minX &&
	inner.maxX <= outer.maxX &&
	inner.minY >= outer.minY &&
	inner.maxY <= outer.maxY;

const centreOf = (box: Box) => ({ x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 });

/**
 * Splits the symbol's one even-odd path (absolute commands, as the brand package draws it) into
 * its pieces: four benches, the open one with its counter, and the table last. A subpath inside
 * the one before it is that piece's counter and stays with it. Each piece knows the direction
 * from the table, so it can fly in from outside.
 */
export function chamberPieces(d: string): ChamberPiece[] {
	const groups: { d: string; box: Box }[] = [];
	for (const subpath of d.split(/(?=M)/).map((part) => part.trim())) {
		if (!subpath) continue;
		const box = boxOf(subpath);
		const previous = groups.at(-1);
		if (previous && contains({ outer: previous.box, inner: box })) {
			previous.d = `${previous.d} ${subpath}`;
		} else {
			groups.push({ d: subpath, box });
		}
	}
	const table = groups.at(-1);
	if (!table) return [];
	const centre = centreOf(table.box);
	return groups.map((group) => {
		const own = centreOf(group.box);
		const length = Math.hypot(own.x - centre.x, own.y - centre.y);
		if (length === 0) return { d: group.d, dx: 0, dy: 0 };
		const round = (value: number) => Math.round(value * 1000) / 1000;
		return {
			d: group.d,
			dx: round((own.x - centre.x) / length),
			dy: round((own.y - centre.y) / length)
		};
	});
}

/** The `d` attribute of the first path in a mark's SVG body */
export function pathOf(body: string): string {
	return /\sd="([^"]+)"/.exec(body)?.[1] ?? '';
}
