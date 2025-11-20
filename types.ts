export interface Game {
  id: string;
  name: string;
  url: string;
  color: string;
  description?: string;
  icon?: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  gameName: string;
  date: string;
}

export interface SoundSettings {
  music: boolean;
  sfx: boolean;
}

export interface WheelProps {
  games: Game[];
  onSpinComplete: (game: Game) => void;
  isSpinning: boolean;
  soundEnabled: boolean;
}

export enum ModalType {
  NONE,
  RULES,
  GAMES,
  LEADERBOARD,
  PROBABILITY
}