import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationComplete }) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [slideAnim] = useState(new Animated.Value(50));
  const [rotateAnim] = useState(new Animated.Value(0));
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();

    // Auto-complete after 2.5 seconds
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, slideAnim, rotateAnim, pulseAnim, onAnimationComplete]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '15deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1A1A1A" barStyle="light-content" />
      
      <LinearGradient
        colors={['#1A1A1A', '#2D2D2D', '#1A1A1A']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Animated Background Pattern - Barber Scissors */}
        <View style={styles.patternContainer}>
          {[...Array(12)].map((_, index) => {
            const angle = (index * 360) / 12;
            const radius = width * 0.4;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            
            return (
              <Animated.View
                key={index}
                style={[
                  styles.patternScissor,
                  {
                    left: width / 2 + x - 20,
                    top: height / 2 + y - 20,
                    opacity: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 0.08],
                    }),
                    transform: [
                      {
                        rotate: `${angle + 90}deg`,
                      },
                      {
                        scale: scaleAnim,
                      },
                    ],
                  },
                ]}
              >
                <Ionicons name="cut" size={40} color="#D4AF37" />
              </Animated.View>
            );
          })}
        </View>

        {/* Main Content */}
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                { translateY: slideAnim },
              ],
            },
          ]}
        >
          {/* Logo/Icon - Animated Scissors */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [
                  { scale: pulseAnim },
                  { rotate: rotateInterpolate },
                ],
              },
            ]}
          >
            <LinearGradient
              colors={['#D4AF37', '#B8941F', '#D4AF37']}
              style={styles.logoGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.scissorContainer}>
                <Ionicons 
                  name="cut" 
                  size={80} 
                  color="#1A1A1A" 
                />
                <View style={styles.scissorGlow} />
              </View>
            </LinearGradient>
          </Animated.View>

          {/* App Name */}
          <Text style={styles.appName}>Burber Shop</Text>
          <Text style={styles.tagline}>Style • Precision • Excellence</Text>

          {/* Features Card */}
          <Animated.View
            style={[
              styles.featuresCard,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.featuresHeader}>
              <LinearGradient
                colors={['#D4AF37', '#B8941F']}
                style={styles.headerIcon}
              >
                <Ionicons name="sparkles" size={24} color="#1A1A1A" />
              </LinearGradient>
              <Text style={styles.featuresTitle}>Premium Experience</Text>
            </View>
            
            <View style={styles.featuresGrid}>
              <View style={styles.featureItem}>
                <LinearGradient
                  colors={['rgba(212,175,55,0.2)', 'rgba(184,148,31,0.1)']}
                  style={styles.featureIconBg}
                >
                  <Ionicons name="cut-outline" size={24} color="#D4AF37" />
                </LinearGradient>
                <Text style={styles.featureText}>Expert Cuts</Text>
              </View>
              <View style={styles.featureItem}>
                <LinearGradient
                  colors={['rgba(212,175,55,0.2)', 'rgba(184,148,31,0.1)']}
                  style={styles.featureIconBg}
                >
                  <Ionicons name="star-outline" size={24} color="#D4AF37" />
                </LinearGradient>
                <Text style={styles.featureText}>Premium Quality</Text>
              </View>
              <View style={styles.featureItem}>
                <LinearGradient
                  colors={['rgba(212,175,55,0.2)', 'rgba(184,148,31,0.1)']}
                  style={styles.featureIconBg}
                >
                  <Ionicons name="time-outline" size={24} color="#D4AF37" />
                </LinearGradient>
                <Text style={styles.featureText}>Easy Booking</Text>
              </View>
            </View>
          </Animated.View>

          {/* Loading indicator */}
          <Animated.View
            style={[
              styles.loadingContainer,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            <View style={styles.loadingBar}>
              <Animated.View
                style={[
                  styles.loadingProgress,
                  {
                    transform: [{ scaleX: scaleAnim }],
                  },
                ]}
              />
            </View>
            <Text style={styles.loadingText}>Preparing your perfect style...</Text>
          </Animated.View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING[8],
  },
  patternContainer: {
    position: 'absolute',
    width: width * 2,
    height: height * 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternScissor: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    width: '100%',
    zIndex: 10,
  },
  logoContainer: {
    marginBottom: SPACING[8],
    borderRadius: RADIUS.full,
    overflow: 'visible',
    elevation: 20,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  logoGradient: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 70,
    borderWidth: 3,
    borderColor: '#D4AF37',
  },
  scissorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  scissorGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D4AF37',
    opacity: 0.2,
    top: -10,
    left: -10,
  },
  appName: {
    fontSize: FONTS.sizes['4xl'],
    fontWeight: '900',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: SPACING[2],
    letterSpacing: 2,
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  tagline: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.white,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: SPACING[10],
    fontWeight: '600',
    letterSpacing: 1,
  },
  featuresCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: RADIUS['3xl'],
    padding: SPACING[6],
    marginBottom: SPACING[12],
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  featuresHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[6],
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  featuresTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '800',
    color: '#D4AF37',
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIconBg: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[2],
  },
  featureText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    marginTop: SPACING[1],
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.9,
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  loadingBar: {
    width: '60%',
    height: 4,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderRadius: RADIUS.xs,
    overflow: 'hidden',
    marginBottom: SPACING[3],
  },
  loadingProgress: {
    width: '100%',
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: RADIUS.xs,
    transformOrigin: 'left center',
  },
  loadingText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    opacity: 0.8,
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});

export default SplashScreen;