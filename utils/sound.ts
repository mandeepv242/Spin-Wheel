import { SOUND_ASSETS } from '../constants';

class AudioManager {
  private sounds: Record<string, HTMLAudioElement> = {};
  private sfxEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private hasInteracted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.sounds['spin'] = new Audio(SOUND_ASSETS.spin);
      this.sounds['win'] = new Audio(SOUND_ASSETS.win);
      this.sounds['click'] = new Audio(SOUND_ASSETS.click);
      this.sounds['bgm'] = new Audio(SOUND_ASSETS.bgm);
      
      // Setup BGM
      this.sounds['bgm'].loop = true;
      this.sounds['bgm'].volume = 1.0; // VERY LOUD as requested
      
      // Preload SFX
      ['spin', 'win', 'click'].forEach(key => {
        this.sounds[key].load();
        this.sounds[key].volume = 0.5;
      });
    }
  }

  setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (this.hasInteracted) {
      if (enabled) {
        this.sounds['bgm'].play().catch(e => console.error("BGM Play failed:", e));
      } else {
        this.sounds['bgm'].pause();
      }
    }
  }

  // Call this on global click/interaction to unlock audio
  resumeContext() {
    if (!this.hasInteracted) {
      this.hasInteracted = true;
      // Start music if enabled
      if (this.musicEnabled) {
        this.sounds['bgm'].play().catch(e => console.error("Autoplay blocked:", e));
      }
    }
  }

  play(key: 'spin' | 'win' | 'click') {
    if (!this.sfxEnabled) return;
    
    const originalAudio = this.sounds[key];
    if (originalAudio) {
      // For the 'spin' tick sound, we need to allow overlaps otherwise fast ticking cuts out
      if (key === 'spin') {
        const clone = originalAudio.cloneNode() as HTMLAudioElement;
        clone.volume = 0.4; // Keep ticks distinct but slightly under the loud music
        clone.play().catch(() => {});
      } else {
        // For UI clicks and Win sounds, restart the main instance
        originalAudio.currentTime = 0;
        originalAudio.play().catch(() => {
          // Auto-play policies might block this without user interaction first
        });
      }
    }
  }
}

export const audioManager = new AudioManager();