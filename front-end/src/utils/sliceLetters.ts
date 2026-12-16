type Point = [x: number, y: number];
type Polygon = Point[];

export interface LetterSlices {
    centers: Float32Array;
    halfWidths: Float32Array;
}

export const SLAB_COUNT = 18;
export const DISCS_PER_SLAB = 4;

const LETTER_A: Polygon[] = [
    [[-1.75, -1], [-1, 1], [-0.66, 1], [0.09, -1], [-0.38, -1], [-0.51, -0.62], [-1.15, -0.62], [-1.28, -1]],
    [[-1.02, -0.24], [-0.64, -0.24], [-0.83, 0.33]],
];
const LETTER_Y: Polygon[] = [
    [[0.1, 1], [0.6, 1], [0.93, 0.34], [1.26, 1], [1.76, 1], [1.16, -0.12], [1.16, -1], [0.7, -1], [0.7, -0.12]],
];

function findCrossings(letter: Polygon[], height: number): number[] {
    const crossings: number[] = [];
    for (const polygon of letter) {
        polygon.forEach(([startX, startY], index) => {
            const [endX, endY] = polygon[(index + 1) % polygon.length];
            if (startY > height !== endY > height) {
                crossings.push(startX + ((height - startY) / (endY - startY)) * (endX - startX));
            }
        });
    }
    return crossings.sort((a, b) => a - b);
}

// Cuts the letters "AY" into horizontal slabs. Each pair of crossings is one glass disc,
// and the shader reads up to four discs per slab (unused ones stay with zero width).
export function sliceLetters(): LetterSlices {
    const centers = new Float32Array(SLAB_COUNT * DISCS_PER_SLAB);
    const halfWidths = new Float32Array(SLAB_COUNT * DISCS_PER_SLAB);

    for (let slab = 0; slab < SLAB_COUNT; slab++) {
        const height = -1 + ((slab + 0.5) * 2) / SLAB_COUNT;
        const crossings = [...findCrossings(LETTER_A, height), ...findCrossings(LETTER_Y, height)];

        for (let disc = 0; disc < DISCS_PER_SLAB && disc * 2 + 1 < crossings.length; disc++) {
            const left = crossings[disc * 2];
            const right = crossings[disc * 2 + 1];
            centers[slab * DISCS_PER_SLAB + disc] = (left + right) / 2;
            halfWidths[slab * DISCS_PER_SLAB + disc] = (right - left) / 2;
        }
    }
    return { centers, halfWidths };
}
