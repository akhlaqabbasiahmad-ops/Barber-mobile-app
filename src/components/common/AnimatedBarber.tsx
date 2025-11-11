import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface AnimatedBarberProps {
  style?: any;
}

const AnimatedBarber: React.FC<AnimatedBarberProps> = ({ style }) => {
  // Barber arm movements
  const leftArmRotate = useRef(new Animated.Value(0)).current;
  const rightArmRotate = useRef(new Animated.Value(0)).current;
  const leftArmTranslateY = useRef(new Animated.Value(0)).current;
  const rightArmTranslateY = useRef(new Animated.Value(0)).current;
  
  // Scissors in hand
  const scissorsRotate = useRef(new Animated.Value(0)).current;
  const scissorsScale = useRef(new Animated.Value(1)).current;
  
  // Clipper in hand
  const clipperRotate = useRef(new Animated.Value(0)).current;
  const clipperTranslateX = useRef(new Animated.Value(0)).current;
  
  // Barber body movement
  const bodyTranslateY = useRef(new Animated.Value(0)).current;
  
  // Hair particles
  const hairParticle1 = useRef(new Animated.Value(0)).current;
  const hairParticle2 = useRef(new Animated.Value(0)).current;
  const hairParticle3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Modern barber cutting sequence
    const cuttingSequence = Animated.loop(
      Animated.sequence([
        // Prepare - lift arms
        Animated.parallel([
          Animated.timing(leftArmRotate, {
            toValue: -25,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmRotate, {
            toValue: 25,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(leftArmTranslateY, {
            toValue: -10,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmTranslateY, {
            toValue: -10,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(scissorsRotate, {
            toValue: -15,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(scissorsScale, {
            toValue: 1.2,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        // Cutting motion - snap close
        Animated.parallel([
          Animated.timing(scissorsRotate, {
            toValue: 0,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(scissorsScale, {
            toValue: 1,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(leftArmRotate, {
            toValue: -15,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmRotate, {
            toValue: 15,
            duration: 120,
            useNativeDriver: true,
          }),
          // Hair falls
          Animated.parallel([
            Animated.timing(hairParticle1, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(hairParticle2, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(hairParticle3, {
              toValue: 1,
              duration: 550,
              useNativeDriver: true,
            }),
          ]),
        ]),
        // Move to next position
        Animated.parallel([
          Animated.timing(leftArmTranslateY, {
            toValue: -15,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmTranslateY, {
            toValue: -15,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(bodyTranslateY, {
            toValue: -5,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
        // Reset particles
        Animated.parallel([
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
        // Return to start
        Animated.parallel([
          Animated.timing(leftArmRotate, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmRotate, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(leftArmTranslateY, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(rightArmTranslateY, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(bodyTranslateY, {
            toValue: 0,
            duration: 350,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(200),
      ])
    );

    // Clipper motion - separate animation
    const clipperSequence = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 30,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 10,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: -30,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: -10,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(clipperTranslateX, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(clipperRotate, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(300),
      ])
    );

    cuttingSequence.start();
    clipperSequence.start();
  }, []);

  return (
    <View style={[styles.container, style]}>
      {/* Barber Body */}
      <Animated.View
        style={[
          styles.barberBody,
          {
            transform: [{ translateY: bodyTranslateY }],
          },
        ]}
      >
        {/* Head */}
        <View style={styles.head}>
          <LinearGradient
            colors={['#8B7355', '#6B5D4F']}
            style={styles.headGradient}
          >
            <View style={styles.face}>
              <View style={styles.eye} />
              <View style={[styles.eye, { right: 8 }]} />
            </View>
          </LinearGradient>
        </View>

        {/* Torso */}
        <View style={styles.torso}>
          <LinearGradient
            colors={['#1A1A1A', '#2D2D2D']}
            style={styles.torsoGradient}
          >
            <Ionicons name="shirt" size={24} color="#D4AF37" />
          </LinearGradient>
        </View>

        {/* Left Arm with Scissors */}
        <Animated.View
          style={[
            styles.leftArm,
            {
              transform: [
                { rotate: leftArmRotate.interpolate({
                  inputRange: [-25, 25],
                  outputRange: ['-25deg', '25deg'],
                })},
                { translateY: leftArmTranslateY },
              ],
            },
          ]}
        >
          <View style={styles.armLine} />
          <Animated.View
            style={[
              styles.scissorsHand,
              {
                transform: [
                  { rotate: scissorsRotate.interpolate({
                    inputRange: [-15, 15],
                    outputRange: ['-15deg', '15deg'],
                  })},
                  { scale: scissorsScale },
                ],
              },
            ]}
          >
            <Ionicons name="cut" size={28} color="#D4AF37" />
          </Animated.View>
        </Animated.View>

        {/* Right Arm with Clipper */}
        <Animated.View
          style={[
            styles.rightArm,
            {
              transform: [
                { rotate: rightArmRotate.interpolate({
                  inputRange: [-25, 25],
                  outputRange: ['-25deg', '25deg'],
                })},
                { translateY: rightArmTranslateY },
              ],
            },
          ]}
        >
          <View style={styles.armLine} />
          <Animated.View
            style={[
              styles.clipperHand,
              {
                transform: [
                  { translateX: clipperTranslateX },
                  { rotate: clipperRotate.interpolate({
                    inputRange: [-10, 10],
                    outputRange: ['-10deg', '10deg'],
                  })},
                ],
              },
            ]}
          >
            <Ionicons name="flash" size={24} color="#D4AF37" />
          </Animated.View>
        </Animated.View>
      </Animated.View>

      {/* Hair Particles */}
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
                  outputRange: [0, 50],
                }),
              },
              {
                translateX: hairParticle1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 15],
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
                  outputRange: [0, 55],
                }),
              },
              {
                translateX: hairParticle2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -20],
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
                  outputRange: [0, 60],
                }),
              },
              {
                translateX: hairParticle3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 10],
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
    width: 120,
    height: 180,
    bottom: '10%',
    right: '10%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 2,
  },
  barberBody: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  head: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 4,
  },
  headGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  face: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  eye: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1A1A1A',
    top: 12,
    left: 12,
  },
  torso: {
    width: 50,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 4,
  },
  torsoGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftArm: {
    position: 'absolute',
    left: -15,
    top: 45,
    width: 8,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  rightArm: {
    position: 'absolute',
    right: -15,
    top: 45,
    width: 8,
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  armLine: {
    width: 8,
    height: 30,
    backgroundColor: '#8B7355',
    borderRadius: 4,
  },
  scissorsHand: {
    marginTop: -5,
    marginLeft: -10,
  },
  clipperHand: {
    marginTop: -5,
    marginRight: -10,
  },
  hairParticle: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#D4AF37',
  },
  hairParticle1: {
    top: 50,
    left: 20,
  },
  hairParticle2: {
    top: 55,
    left: 25,
  },
  hairParticle3: {
    top: 52,
    left: 22,
  },
});

export default AnimatedBarber;

