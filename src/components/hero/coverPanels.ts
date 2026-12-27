import portrait from '../../assets/portrait-cutout.webp';
import figure from '../../assets/hero-figure.webp';
import creators from '../../assets/projects/creators-scene.webp';
import illora from '../../assets/projects/illora-ai-scene.webp';
import pixwall from '../../assets/projects/pixwall-scene.webp';
import vox from '../../assets/projects/vox-ai-scene.webp';

type Point = [x: number, y: number];

export interface CoverPanel {
  id: string;
  image: string;
  /** Corners as percentages of the cover, for wide and for tall screens. */
  wide: Point[];
  tall: Point[];
  /** Extra classes for artwork that sits on flat colour. */
  className?: string;
}

/** The middle panel is the hero world itself; its corners are set in CSS. */
export const COVER_PANELS: CoverPanel[] = [
  {
    id: 'vox',
    image: vox,
    wide: [
      [0, 0],
      [30.1, 0],
      [31.6, 47],
      [0, 52],
    ],
    tall: [
      [0, 0],
      [54, 0],
      [48.5, 20],
      [0, 23],
    ],
  },
  {
    id: 'laptop',
    image: figure,
    className: 'crop-laptop',
    wide: [
      [0, 53.6],
      [16.6, 51],
      [15.2, 100],
      [0, 100],
    ],
    tall: [
      [0, 78.3],
      [32, 76.8],
      [30, 100],
      [0, 100],
    ],
  },
  {
    id: 'portrait',
    image: portrait,
    className: 'crop-portrait',
    wide: [
      [17.5, 50.8],
      [31.7, 48.6],
      [33.2, 100],
      [16.1, 100],
    ],
    tall: [
      [33.6, 76.7],
      [67, 75.2],
      [69, 100],
      [31.6, 100],
    ],
  },
  {
    id: 'illora',
    image: illora,
    wide: [
      [62.9, 0],
      [100, 0],
      [100, 44.5],
      [61.6, 49],
    ],
    tall: [
      [55.6, 0],
      [100, 0],
      [100, 17],
      [50.1, 19.9],
    ],
  },
  {
    id: 'pixwall',
    image: pixwall,
    wide: [
      [61.5, 50.7],
      [80.4, 48.5],
      [82, 100],
      [60, 100],
    ],
    tall: [
      [68.6, 75.1],
      [100, 73.7],
      [100, 100],
      [70.6, 100],
    ],
  },
  {
    id: 'creators',
    image: creators,
    wide: [
      [81.3, 48.4],
      [100, 46.2],
      [100, 100],
      [82.9, 100],
    ],
    tall: [],
  },
];

/** Turns cover-space corners into a positioned box with a matching clip-path. */
export function panelStyle(points: Point[]) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;
  const clip = points
    .map(
      ([x, y]) =>
        `${(((x - left) / width) * 100).toFixed(2)}% ${(((y - top) / height) * 100).toFixed(2)}%`,
    )
    .join(',');

  return {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    height: `${height}%`,
    clipPath: `polygon(${clip})`,
  };
}
