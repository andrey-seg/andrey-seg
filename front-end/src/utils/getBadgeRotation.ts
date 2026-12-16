const TILT_X = 26;
const TILT_Y = 34;
const FLIP = 180;

export interface BadgeRotation {
    x: number;
    y: number;
}

// Both ratios go from 0 (left/top) to 1 (right/bottom) of the area around the badge.
export function getBadgeRotation(horizontalRatio: number, verticalRatio: number): BadgeRotation {
    const column = Math.min(2, Math.floor(horizontalRatio * 3));
    const row = Math.min(2, Math.floor(verticalRatio * 3));

    if (column === 1 && row === 1) {
        return { x: 0, y: FLIP };
    }
    return { x: (1 - row) * TILT_X, y: (column - 1) * TILT_Y };
}
