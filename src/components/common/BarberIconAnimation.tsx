import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BarberIconAnimationProps {
  iconName: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  style?: any;
}

const BarberIconAnimation: React.FC<BarberIconAnimationProps> = ({ 
  iconName, 
  size = 24, 
  color = '#D4AF37',
  style 
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Modern barber cutting motion - Quick snap technique
    const cuttingAnimation = Animated.loop(
      Animated.sequence([
        // Slight lift and open
        Animated.parallel([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 180,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1.15,
            duration: 180,
            useNativeDriver: true,
          }),
          Animated.timing(translateYAnim, {
            toValue: -0.3,
            duration: 180,
            useNativeDriver: true,
          }),
        ]),
        // Quick snap close (modern cutting technique)
        Animated.parallel([
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(translateYAnim, {
            toValue: 0.2,
            duration: 100,
            useNativeDriver: true,
          }),
        ]),
        // Reset with slight bounce
        Animated.parallel([
          Animated.spring(translateYAnim, {
            toValue: 0,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
        ]),
        // Pause before next cut
        Animated.delay(250),
      ])
    );

    cuttingAnimation.start();

    return () => {
      cuttingAnimation.stop();
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '18deg'],
  });

  const translateY = translateYAnim.interpolate({
    inputRange: [-0.3, 0.2],
    outputRange: [-3, 4],
  });

  return (
    <Animated.View
      style={[
        style,
        {
          transform: [
            { rotate },
            { scale: scaleAnim },
            { translateY },
          ],
        },
      ]}
    >
      <Ionicons name={iconName} size={size} color={color} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BarberIconAnimation;

