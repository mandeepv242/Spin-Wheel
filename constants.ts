import { Game } from './types';

// === CONFIGURATION ===
// Default games set to Probability/Logic themes for Class XI A Stall
export const DEFAULT_GAMES: Game[] = [
  {
    id: '1',
    name: 'Monty Hall Sim',
    url: 'https://www.google.com/search?q=monty+hall+problem+simulator',
    color: '#ef4444', // Red
    description: 'The famous counter-intuitive probability puzzle.',
    icon: 'Ghost'
  },
  {
    id: '2',
    name: 'Minesweeper',
    url: 'https://www.google.com/search?q=play+minesweeper',
    color: '#3b82f6', // Blue
    description: 'Calculate risk based on grid density.',
    icon: 'Gem'
  },
  {
    id: '3',
    name: 'Cup Shuffle',
    url: 'https://www.google.com/search?q=play+shell+game',
    color: '#a855f7', // Purple
    description: 'Track the object visually or guess with 1/3 chance.',
    icon: 'Puzzle'
  },
  {
    id: '4',
    name: 'Math Match',
    url: 'https://www.google.com/search?q=nim+game+online',
    color: '#f97316', // Orange
    description: 'Add/Subtract 1-3 to reach target. Strategy game.',
    icon: 'Calculator' // Using fallback logic for now, will default or need map update
  },
  {
    id: '5',
    name: 'Dice Roll',
    url: 'https://www.google.com/search?q=roll+a+die',
    color: '#22c55e', // Green
    description: 'Classic 1/6 probability.',
    icon: 'Dice1'
  },
  {
    id: '6',
    name: 'Coin Flip',
    url: 'https://www.google.com/search?q=flip+a+coin',
    color: '#eab308', // Yellow
    description: 'The 50/50 chance scenario.',
    icon: 'Rocket'
  }
];

export const SOUND_ASSETS = {
  spin: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3', // Tick sound
  win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3', // Win chime
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', // UI Click
  bgm: 'https://assets.mixkit.co/active_storage/stock_music/192/192-preview.mp3' // Very Loud Arcade Loop
};