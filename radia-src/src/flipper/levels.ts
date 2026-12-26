/** Flipper ♡ — niveaux. Le score total de la partie franchit des paliers : à chaque palier le plateau s'enrichit (bumpers en plus, bumpers plus vifs),
 * une bille bonus est offerte et l'ambiance change de couleur. De plus en plus généreux, de plus en plus brillant. */
export interface LevelDef {
  n: number;
  name: string;
  /** Score total à atteindre pour RÉUSSIR ce niveau (et passer au suivant). */
  goal: number;
  /** Bumpers ajoutés en arrivant dans ce niveau. */
  add: { x: number; y: number; r: number }[];
}
export interface Theme { name: string; pfA: string; pfB: string; pfC: string; rail: string; glow: string }

export const THEMES: Theme[] = [
  { name: 'Rose', pfA: '#5a3f9c', pfB: '#3d2a78', pfC: '#25194f', rail: '#ff8fc0', glow: '#ff7eb6' },
  { name: 'Nuit étoilée', pfA: '#2f5aa8', pfB: '#223d85', pfC: '#14224f', rail: '#8fd0ff', glow: '#7fb8ff' },
  { name: 'Soleil doré', pfA: '#a2593c', pfB: '#7a3a45', pfC: '#3f1f40', rail: '#ffd877', glow: '#ffc25e' },
  { name: 'Jardin', pfA: '#2f8a77', pfB: '#226a66', pfC: '#123f48', rail: '#9ff0c8', glow: '#7be8b4' },
  { name: 'Aurore', pfA: '#8c4fc2', pfB: '#5d3a98', pfC: '#2c1c5c', rail: '#e0a8ff', glow: '#d28cff' },
];
export const themeOf = (level: number): Theme => THEMES[(Math.max(1, level) - 1) % THEMES.length];

const NAMES = ['Premiers pas', 'Rose et or', 'Étincelles', 'Petit cœur qui bat', 'Pluie d\'étoiles', 'Tourbillon', 'Reine du flipper', 'Magie', 'Feu d\'artifice', 'Constellation', 'Rêve éveillé', 'Légende ♡'];
const ADD: Record<number, { x: number; y: number; r: number }[]> = {
  2: [{ x: 240, y: 340, r: 16 }],
  3: [{ x: 110, y: 345, r: 16 }],
  4: [{ x: 166, y: 150, r: 15 }],
  5: [{ x: 262, y: 255, r: 14 }],
  6: [{ x: 92, y: 272, r: 14 }],
};
export const MAX_LEVEL = 12;
export const goalOf = (n: number): number => Math.round((20000 * Math.pow(n, 1.7)) / 1000) * 1000;
export const LEVELS: LevelDef[] = Array.from({ length: MAX_LEVEL }, (_, i) => ({ n: i + 1, name: NAMES[i], goal: goalOf(i + 1), add: ADD[i + 1] ?? [] }));
export const levelDef = (n: number): LevelDef => LEVELS[Math.min(MAX_LEVEL, Math.max(1, n)) - 1];
/** Force des bumpers : +4 % par niveau (plafonné). */
export const kickOf = (n: number): number => 560 * (1 + Math.min(0.5, 0.04 * (n - 1)));
