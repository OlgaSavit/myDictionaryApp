import { useRef, useState, useEffect, useCallback } from 'react';
import { Animated } from 'react-native';

type Props = {
  onComplete: () => void;
  duration?: number;
};

const CORRECT_COLOR = 'rgba(76, 175, 80, 0.35)';
const WRONG_COLOR = 'rgba(244, 67, 54, 0.35)';
const TRANSPARENT = 'rgba(0, 0, 0, 0)';

export const useResultFeedback = ({ onComplete, duration = 600 }: Props) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const [feedbackColor, setFeedbackColor] = useState(TRANSPARENT);
  const [isAnimating, setIsAnimating] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      animationRef.current?.stop();
    };
  }, []);

  const trigger = useCallback(
    (correct: boolean) => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      animationRef.current?.stop();
      opacity.setValue(0);

      setFeedbackColor(correct ? CORRECT_COLOR : WRONG_COLOR);
      setIsAnimating(true);

      const animation = Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: duration * 0.25,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: duration * 0.75,
          useNativeDriver: true,
        }),
      ]);

      animationRef.current = animation;

      animation.start(({ finished }) => {
        if (!finished) return;
        setIsAnimating(false);
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          onCompleteRef.current();
        }, 0);
      });
    },
    [opacity, duration],
  );

  const animatedStyle = { opacity, backgroundColor: feedbackColor };

  return { animatedStyle, trigger, isAnimating };
};
