import { createContext, type ReactNode, type RefObject } from 'react';
import * as THREE from 'three';
import { LAYERS, SOURCE } from '@/data/layers';
import { useTheme, type Theme } from '@/stores/theme-store';

/**
 * One camera angle for every scene: front-left and slightly above, so a row of
 * stations laid out along +x reads left → right and rises gently.
 */
const AZIMUTH = THREE.MathUtils.degToRad(-15);
const ELEVATION = THREE.MathUtils.degToRad(28);
export const VIEW_DIR = new THREE.Vector3(
  Math.sin(AZIMUTH) * Math.cos(ELEVATION),
  Math.sin(ELEVATION),
  Math.cos(AZIMUTH) * Math.cos(ELEVATION),
);

/**
 * Object colors, the same in both themes: things keep their color, like a dark
 * laptop on a light or a dark desk. Neutral grays, as on the portfolio; station
 * colors come from data/layers.ts.
 */
export const C = {
  paper: '#e4e4e7',
  line: '#a1a1aa',
  ink: '#f4f4f5',
  dark: '#0a0a0a',
  good: '#0ca30c',
  /** Device bodies: browser title bars, the laptop, screen chips that are off. */
  device: '#3f3f46',
  deviceSoft: '#52525b',
  slate: '#71717a',
  screen: '#18181b',
  /** Shapes drawn on a screen (an answer bubble). */
  panel: '#27272a',
  silver: '#d4d4d8',
} as const;

export interface SceneTheme {
  /** Station slabs, and their faint version for neighbor stations. */
  base: string;
  baseGhost: string;
  /** Neighbor stations' silhouettes. */
  ghost: string;
  belt: string;
  beltStripes: [string, string];
  /** Rails, posts and stands. */
  rail: string;
  /** Flat pads and boards that stand on the floor. */
  pad: string;
  board: string;
  plinth: string;
  grid: { cell: string; section: string };
  light: { sky: string; ground: string; hemi: number; key: number; fill: string; fillIntensity: number };
  shadow: number;
  /** Dimmed points of the meaning map, and the glow of its points: [every point, highlighted]. */
  dimPoint: string;
  pointGlow: [number, number];
  /** The one thing to look at: the question's point, its links, the lineage threads. */
  bright: string;
  brightGlow: number;
  /** Re-rank bars: relevant but not selected, below the threshold, no candidate. */
  bar: { soft: string; dim: string; none: string };
  /** The threshold line and the AI's ring: light amber on dark, the station amber on light. */
  amberLight: string;
  /** The safety lamp at rest. */
  idleLight: string;
  /** Additive glows only read on a dark floor; the light theme blends normally. */
  blending: THREE.Blending;
}

/**
 * The environment, per theme: the floor, platforms, belts and lights recede into
 * the page (black or white, as on the portfolio) so the travelling data stands out.
 */
export const SCENE_THEME: Record<Theme, SceneTheme> = {
  dark: {
    base: '#1c1c1f',
    baseGhost: '#141416',
    ghost: '#2e2e33',
    belt: '#1f1f23',
    beltStripes: ['#141417', '#2c2c31'],
    rail: '#3a3a40',
    pad: '#161618',
    board: '#222226',
    plinth: '#232327',
    grid: { cell: '#1a1a1d', section: '#29292d' },
    light: { sky: '#ffffff', ground: '#0a0a0a', hemi: 1.25, key: 1.6, fill: '#e4e4e7', fillIntensity: 0.5 },
    shadow: 0.34,
    dimPoint: '#202024',
    pointGlow: [0.08, 0.35],
    bright: '#ffffff',
    brightGlow: 1.2,
    bar: { soft: '#d4d4d8', dim: '#3f3f46', none: '#27272a' },
    amberLight: '#ffd27a',
    idleLight: '#e4e4e7',
    blending: THREE.AdditiveBlending,
  },
  light: {
    base: '#d4d4d8',
    baseGhost: '#ededf0',
    ghost: '#dcdce0',
    belt: '#b4b4bb',
    beltStripes: ['#a8a8b0', '#d6d6db'],
    rail: '#8e8e96',
    pad: '#e4e4e7',
    board: '#e4e4e7',
    plinth: '#cfcfd4',
    grid: { cell: '#ececee', section: '#dcdce0' },
    light: { sky: '#ffffff', ground: '#c8c8cc', hemi: 1.15, key: 1.5, fill: '#ffffff', fillIntensity: 0.35 },
    shadow: 0.16,
    dimPoint: '#d8d8dc',
    pointGlow: [0, 0.05],
    bright: '#18181b',
    brightGlow: 0,
    bar: { soft: '#a1a1aa', dim: '#dcdce0', none: '#ececee' },
    amberLight: '#c98500',
    idleLight: '#71717a',
    blending: THREE.NormalBlending,
  },
};

/** The current theme's scene environment (works inside the canvas too). */
export const useSceneTheme = () => SCENE_THEME[useTheme()];

export type Vec3 = [number, number, number];
export interface Bounds {
  min: Vec3;
  max: Vec3;
}

export interface SceneLabel {
  key: string;
  /** A fixed world position, or an object to follow (the label hides while the object is invisible). */
  at: Vec3 | RefObject<THREE.Object3D | null>;
  content: ReactNode;
  /** Where the label sits relative to its anchor (default: above it). */
  place?: 'above' | 'below' | 'left' | 'right' | 'center';
  hidden?: boolean;
  /** Hidden on narrow canvases, where there is no room for every tag. */
  minor?: boolean;
}

/** A box around one x position: what a narrow screen frames for the current step. */
export const aroundX = (x: number, half: number, top: number): Bounds => ({
  min: [x - half, 0, -1.35],
  max: [x + half, top, 1.45],
});

/** Deterministic pseudo-random number in [0, 1) (no Math.random during render). */
export function rand(i: number, salt = 0) {
  const x = Math.sin(i * 127.1 + salt * 311.7 + 0.5) * 43758.5453;
  return x - Math.floor(x);
}

export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
/** Smoothstep easing. */
export const ease = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
/** Progress of t inside the window [a, b], clamped to 0..1. */
export const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** 0 → 1 → 0 bump inside [a, b] with soft edges of width `edge`. */
export const bump = (t: number, a: number, b: number, edge = 0.15) =>
  ease(win(t, a, a + edge)) * (1 - ease(win(t, b - edge, b)));

/** True inside <Ghost>: parts render as faint silhouettes (neighbor stations). */
export const GhostContext = createContext(false);

export type StationKind = 'source' | 'scraper' | 'worker' | 'database' | 'api' | 'interface';

export const STATION_COLOR: Record<StationKind, string> = {
  source: SOURCE.color,
  scraper: LAYERS[0].color,
  worker: LAYERS[1].color,
  database: LAYERS[2].color,
  api: LAYERS[3].color,
  interface: LAYERS[4].color,
};
