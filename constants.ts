import { Game } from './types';

// === CONFIGURATION ===
// Default games for Class XI A Stall
export const DEFAULT_GAMES: Game[] = [
  {
    id: '1',
    name: 'Neon Mine',
    url: 'https://neon-mine.vercel.app/',
    color: '#06b6d4', // Cyan
    description: 'Avoid the mines! Probability based risk assessment.',
    icon: 'Gem'
  },
  {
    id: '2',
    name: 'Guess that Num',
    url: 'https://guess-the-num-liard.vercel.app/',
    color: '#64748b', // Slate/Grey
    description: 'Binary search strategy game.',
    icon: 'Puzzle' 
  },
  {
    id: '3',
    name: 'Cup Shuffle',
    url: 'https://shuffle-tau.vercel.app/',
    color: '#22c55e', // Green
    description: 'Track the object visually.',
    icon: 'Ghost'
  },
  {
    id: '4',
    name: 'Luck Trade',
    url: 'https://updown-orpin.vercel.app/',
    color: '#ec4899', // Pink
    description: 'High or Low? Market trends.',
    icon: 'Rocket'
  },
  {
    id: '5',
    name: 'Treasure Roulette',
    url: 'https://treasure-roulette.vercel.app/',
    color: '#f59e0b', // Amber/Gold
    description: 'Find the treasure.',
    icon: 'Dice1'
  }
];

export const SOUND_ASSETS = {
  spin: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3', // Tick sound
  win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3', // Win chime
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', // UI Click
  bgm: 'https://assets.mixkit.co/active_storage/stock_music/192/192-preview.mp3' // Very Loud Arcade Loop
};