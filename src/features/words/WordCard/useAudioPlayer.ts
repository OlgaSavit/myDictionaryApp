import { useState, useCallback } from 'react';
import { Audio } from 'expo-av';

export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playAudio = useCallback(
    async (url: string) => {
      if (isPlaying) return;
      try {
        setIsPlaying(true);
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        const { sound } = await Audio.Sound.createAsync({ uri: url });
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            setIsPlaying(false);
            sound.unloadAsync();
          }
        });
        await sound.playAsync();
      } catch {
        setIsPlaying(false);
      }
    },
    [isPlaying],
  );

  return { isPlaying, playAudio };
};
