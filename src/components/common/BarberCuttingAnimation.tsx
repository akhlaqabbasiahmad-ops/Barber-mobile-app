import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BarberCuttingAnimationProps {
  style?: any;
}

const BarberCuttingAnimation: React.FC<BarberCuttingAnimationProps> = ({ style }) => {
  // Scissors animation
  const scissors1Rotate = useRef(new Animated.Value(0)).current;
  const scissors1TranslateX = useRef(new Animated.Value(0)).current;
  const scissors1TranslateY = useRef(new Animated.Value(0)).current;
  
  const scissors2Rotate = useRef(new Animated.Value(0)).current;
  const scissors2TranslateX = useRef(new Animated.Value(0)).current;
  const scissors2TranslateY = useRef(new Animated.Value(0)).current;

  // Clipper animation
  const clipperTranslateX = useRef(new Animated.Value(0)).current;
  const clipperRotate = useRef(new Animated.Value(0)).current;

  // Hair particles animation
  const hairParticle1 = useRef(new Animated.Value(0)).current;
  const hairParticle2 = useRef(new Animated.Value(0)).current;
  const hairParticle3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Modern barber cutting motion - Scissor-over-comb technique
    const scissorsAnimation = Animated.loop(
      Animated.sequence([
        // Preparation - Slight lift and open
        Animated.parallel([
          Animated.timing(scissors1TranslateY, {
            toValue: -15,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateY, {
            toValue: -15,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(scissors1Rotate, {
            toValue: -20,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2Rotate, {
            toValue: 20,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
        // Cutting motion - Quick snap close (modern technique)
        Animated.parallel([
          Animated.timing(scissors1Rotate, {
            toValue: 0,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2Rotate, {
            toValue: 0,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(scissors1TranslateX, {
            toValue: -8,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateX, {
            toValue: 8,
            duration: 120,
            useNativeDriver: true,
          }),
          // Hair particles fall
          Animated.parallel([
            Animated.timing(hairParticle1, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(hairParticle2, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(hairParticle3, {
              toValue: 1,
              duration: 450,
              useNativeDriver: true,
            }),
          ]),
        ]),
        // Reset for next cut
        Animated.parallel([
          Animated.timing(scissors1TranslateX, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateX, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(hairParticle1, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
          Animated.timing(hairParticle2, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
          Animated.timing(hairParticle3, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
        // Move scissors diagonally (modern barber technique)
        Animated.parallel([
          Animated.timing(scissors1TranslateY, {
            toValue: -25,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateY, {
            toValue: -25,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(scissors1TranslateX, {
            toValue: 15,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateX, {
            toValue: 15,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
        // Return to starting position
        Animated.parallel([
          Animated.timing(scissors1TranslateY, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateY, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(scissors1TranslateX, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(scissors2TranslateX, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(200), // Brief pause between cuts
      ])
    );

    // Modern clipper animation - Fade technique (upward motion)
    const clipperAnimation = Animated.loop(
      Animated.sequence([
        // Start position
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
        // Move right with slight angle (fade technique)
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 35,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 8,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
        // Quick return to center
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        // Move left with angle
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: -35,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: -8,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
        // Return to center
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(300), // Pause before next cycle
      ])
    );

    scissorsAnimation.start();
    clipperAnimation.start();
  }, []);

  return (
    <View style={[styles.container, style]}>
      {/* Modern Scissors Cutting Animation - Scissor-over-comb technique */}
      <View style={styles.scissorsContainer}>
        <Animated.View
          style={[
            styles.scissors,
            {
              transform: [
                { translateX: scissors1TranslateX },
                { translateY: scissors1TranslateY },
                { rotate: scissors1Rotate.interpolate({
                  inputRange: [-20, 20],
                  outputRange: ['-20deg', '20deg'],
                })},
              ],
            },
          ]}
        >
          <Ionicons name="cut" size={36} color="#D4AF37" />
        </Animated.View>
        <Animated.View
          style={[
            styles.scissors,
            {
              transform: [
                { translateX: scissors2TranslateX },
                { translateY: scissors2TranslateY },
                { rotate: scissors2Rotate.interpolate({
                  inputRange: [-20, 20],
                  outputRange: ['-20deg', '20deg'],
                })},
              ],
            },
          ]}
        >
          <Ionicons name="cut" size={36} color="#B8941F" />
        </Animated.View>
      </View>

      {/* Modern Clipper Animation - Fade technique */}
      <Animated.View
        style={[
          styles.clipper,
          {
            transform: [
              { translateX: clipperTranslateX },
              { rotate: clipperRotate.interpolate({
                inputRange: [-8, 8],
                outputRange: ['-8deg', '8deg'],
              })},
            ],
          },
        ]}
      >
        <Ionicons name="flash" size={30} color="#D4AF37" />
      </Animated.View>

      {/* Hair Particles Falling */}
      <Animated.View
        style={[
          styles.hairParticle,
          styles.hairParticle1,
          {
            opacity: hairParticle1.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 1, 0],
            }),
            transform: [
              {
                translateY: hairParticle1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 40],
                }),
              },
              {
                translateX: hairParticle1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 10],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.hairParticle,
          styles.hairParticle2,
          {
            opacity: hairParticle2.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 1, 0],
            }),
            transform: [
              {
                translateY: hairParticle2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 45],
                }),
              },
              {
                translateX: hairParticle2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -15],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.hairParticle,
          styles.hairParticle3,
          {
            opacity: hairParticle3.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 1, 0],
            }),
            transform: [
              {
                translateY: hairParticle3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 50],
                }),
              },
              {
                translateX: hairParticle3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 8],
                }),
              },
            ],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scissorsContainer: {
    position: 'absolute',
    top: '25%',
    left: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 2,
  },
  scissors: {
    marginHorizontal: 3,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  clipper: {
    position: 'absolute',
    top: '45%',
    right: '20%',
    zIndex: 2,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  hairParticle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D4AF37',
  },
  hairParticle1: {
    top: '30%',
    left: '22%',
  },
  hairParticle2: {
    top: '32%',
    left: '24%',
  },
  hairParticle3: {
    top: '31%',
    left: '23%',
  },
});

export default BarberCuttingAnimation;

