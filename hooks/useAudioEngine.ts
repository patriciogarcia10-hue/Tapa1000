import { useState, useRef, useEffect, useCallback } from 'react';
import { createWizardAudioEngine } from '../lib/audioEngine';
import type { WizardAudioEngine } from '../lib/audioEngine';


export function useAudioEngine(initialVolume = 0.06) {
  const engineRef = useRef<WizardAudioEngine | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(initialVolume);

  const toggleMusic = useCallback(() => {
    if (!isPlaying) {
      if (!engineRef.current) {
        engineRef.current = createWizardAudioEngine();
      }
      engineRef.current.start(volume);
      setIsPlaying(true);
    } else {
      engineRef.current?.stop();
      setIsPlaying(false);
    }
  }, [isPlaying, volume]);

  useEffect(() => {
    if (isPlaying) {
      engineRef.current?.setVolume(volume);
    }
  }, [volume, isPlaying]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      engineRef.current?.stop();
    };
  }, []);

  return { isPlaying, toggleMusic, volume, setVolume };
}
