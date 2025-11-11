import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { COLORS } from '../../constants/theme';

const { width, height } = Dimensions.get('window');

interface AnimatedHeroProps {
  children?: React.ReactNode;
}

export interface VideoMetadata {
  source: any;
  location?: {
    latitude: number;
    longitude: number;
  };
}

// Local videos from assets/videos folder with location metadata
export const videoSources: VideoMetadata[] = [
  {
    source: require('../../../assets/videos/WhatsApp Video 2025-11-05 at 12.30.13 PM.mp4'),
    location: {
      latitude: 24.491586, // 24°29'29.7"N
      longitude: 39.622504   // 39°37'21.0"E
    }
  },
  {
    source: require('../../../assets/videos/WhatsApp Video 2025-11-05 at 12.30.17 PM.mp4')
  },
  {
    source: require('../../../assets/videos/WhatsApp Video 2025-11-05 at 12.30.27 PM.mp4')
  },
  {
    source: require('../../../assets/videos/WhatsApp Video 2025-11-05 at 12.30.27 PM(1).mp4')
  }
];

const AnimatedHero: React.FC<AnimatedHeroProps> = ({ children }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const videoOpacity = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1.1)).current;
  const videoRef = useRef<Video>(null);
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  useEffect(() => {
    // Fade in animation for content
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Subtle scale animation for background
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Start video playback with improved error handling
    const playVideo = async () => {
      try {
        if (videoRef.current) {
          setIsVideoLoading(true);
          setVideoError(false);
          
          // Unload any existing video first
          try {
            await videoRef.current.unloadAsync();
          } catch (e) {
            // Ignore unload errors
          }
          
          // Load video with better error handling
          const status = await videoRef.current.loadAsync(
            videoSources[currentVideoIndex].source,
            { 
              shouldPlay: true, 
              isLooping: true, 
              isMuted: true,
            }
          );
          
          if (status.isLoaded) {
            // Video loaded successfully, ensure it's playing
            setIsVideoLoading(false);
            try {
              await videoRef.current.playAsync();
            } catch (playError) {
              console.log('Play error, but video may still work:', playError);
              setIsVideoLoading(false);
            }
          } else {
            throw new Error('Video failed to load');
          }
        }
      } catch (err) {
        console.error('Video playback error:', err);
        // Try next video or show error
        if (currentVideoIndex < videoSources.length - 1) {
          setTimeout(() => {
            setCurrentVideoIndex(prev => prev + 1);
          }, 1000);
        } else {
          setVideoError(true);
          setIsVideoLoading(false);
        }
      }
    };

    playVideo();
  }, [currentVideoIndex]);

  const handleVideoLoad = () => {
    setIsVideoLoading(false);
    setVideoError(false);
    // Ensure video is playing
    if (videoRef.current) {
      videoRef.current.playAsync().catch(() => {
        // Video may already be playing
      });
    }
    Animated.timing(videoOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const handleVideoError = React.useCallback(() => {
    console.log('Video error, trying next source...');
    setCurrentVideoIndex((prevIndex) => {
      if (prevIndex < videoSources.length - 1) {
        return prevIndex + 1;
      } else {
        setVideoError(true);
        setIsVideoLoading(false);
        return prevIndex;
      }
    });
    setIsVideoLoading(true);
  }, [videoSources.length]);

  const handlePlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsVideoLoading(false);
      if (status.didJustFinish) {
        // Video finished, will loop automatically
      }
      // If video is not playing, try to play it
      if (!status.isPlaying && !status.didJustFinish) {
        videoRef.current?.playAsync().catch(() => {});
      }
    } else if (status.error) {
      handleVideoError();
    }
  };

  // Auto-rotate through barber service videos showing different client interactions
  useEffect(() => {
    if (videoSources.length > 1 && !videoError) {
      const rotationTimer = setTimeout(() => {
        const nextIndex = (currentVideoIndex + 1) % videoSources.length;
        setCurrentVideoIndex(nextIndex);
        setIsVideoLoading(true);
      }, 25000); // Change video every 25 seconds to show different service scenes

      return () => clearTimeout(rotationTimer);
    }
  }, [currentVideoIndex, videoError, videoSources.length]);

  return (
    <View style={styles.container}>
      {/* Video Background */}
      {!videoError ? (
        <Animated.View
          style={[
            styles.videoContainer,
            {
              opacity: videoOpacity,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Video
            ref={videoRef}
            source={videoSources[currentVideoIndex].source}
            style={styles.video}
            resizeMode={ResizeMode.COVER}
            shouldPlay={true}
            isLooping={true}
            isMuted={true}
            onLoad={handleVideoLoad}
            onError={handleVideoError}
            onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
            progressUpdateIntervalMillis={1000}
            useNativeControls={false}
            rate={1.0}
            volume={0.0}
            ignoreSilentSwitch="ignore"
            allowsExternalPlayback={false}
          />
          {isVideoLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#D4AF37" />
              <Text style={styles.loadingText}>Loading barber service video...</Text>
            </View>
          )}
          {videoError && !isVideoLoading && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Video unavailable</Text>
            </View>
          )}
        </Animated.View>
      ) : (
        // Fallback animated gradient if video fails
        <Animated.View
          style={[
            styles.background,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={['#1A1A1A', '#2D2D2D', '#1A1A1A']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </Animated.View>
      )}

      {/* Gradient Overlay for better text readability - Enhanced for video */}
      <LinearGradient
        colors={['rgba(26,26,26,0.6)', 'rgba(26,26,26,0.3)', 'rgba(26,26,26,0.75)']}
        style={styles.overlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      
      {/* Additional subtle overlay for better contrast */}
      <LinearGradient
        colors={['rgba(212,175,55,0.05)', 'transparent', 'rgba(212,175,55,0.05)']}
        style={styles.videoOverlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />


      {/* Animated decorative elements - Barber themed */}
      <Animated.View
        style={[
          styles.decorativeCircle1,
          {
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.2],
            }),
          },
        ]}
      />
      <Animated.View
        style={[
          styles.decorativeCircle2,
          {
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.15],
            }),
          },
        ]}
      />
      
      {/* Content overlay */}
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: height * 0.35,
    position: 'relative',
    overflow: 'hidden',
  },
  videoContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
    opacity: 0.3,
  },
  loadingText: {
    marginTop: 12,
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '600',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 2,
  },
  errorText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 20,
    opacity: 0.8,
  },
  decorativeCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#D4AF37',
    top: -50,
    right: -50,
    opacity: 0.2,
    zIndex: 2,
  },
  decorativeCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#B8941F',
    bottom: -30,
    left: -30,
    opacity: 0.15,
    zIndex: 2,
  },
  content: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 5,
  },
});

export default AnimatedHero;
