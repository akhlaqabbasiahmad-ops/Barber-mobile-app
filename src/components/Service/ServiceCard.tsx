import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Animated,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { Service } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
  onBookService?: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  showBookButton?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onPress,
  onBookService,
  onToggleFavorite,
  isFavorite = false,
  showBookButton = true,
}) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [animatedScale] = useState(new Animated.Value(1));
  
  // Helper function to get translated service name
  const getServiceName = (service: Service): string => {
    const serviceKeys = ['classicHaircut', 'beardTrim', 'hairStyling', 'premiumHaircut', 'fadeCut', 
                         'beardStyling', 'hotTowelShave', 'hairColoring', 'kidsHaircut', 'fullService'];
    if (serviceKeys.includes(service.name)) {
      return t(`services.names.${service.name}` as any);
    }
    return service.name;
  };

  // Helper function to get translated service description
  const getServiceDescription = (service: Service): string => {
    const serviceKeys = ['classicHaircut', 'beardTrim', 'hairStyling', 'premiumHaircut', 'fadeCut', 
                         'beardStyling', 'hotTowelShave', 'hairColoring', 'kidsHaircut', 'fullService'];
    if (serviceKeys.includes(service.description)) {
      return t(`services.descriptions.${service.description}` as any);
    }
    return service.description;
  };
  
  const renderRating = () => (
    <View style={styles.ratingContainer}>
      <LinearGradient
        colors={['#D4AF37', '#B8941F']}
        style={styles.ratingBadge}
      >
        <Ionicons name="star" size={12} color={COLORS.white} />
        <Text style={styles.ratingText}>{service.rating}</Text>
      </LinearGradient>
      <Text style={styles.reviewsText}>({service.reviews})</Text>
    </View>
  );

  const handleBookService = () => {
    // Animation effect
    Animated.sequence([
      Animated.timing(animatedScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(animatedScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Call parent callback if provided
    if (onBookService) {
      onBookService();
    }
  };

  const renderPrice = () => {
    const price = service.price ?? 0;
    const originalPrice = service.originalPrice ?? 0;
    
    const numericPrice = typeof price === 'number' ? price : parseFloat(String(price)) || 0;
    const numericOriginalPrice = typeof originalPrice === 'number' ? originalPrice : parseFloat(String(originalPrice)) || 0;
    
    return (
      <View style={styles.priceContainer}>
        <LinearGradient
          colors={['#1A1A1A', '#2D2D2D']}
          style={styles.priceBadge}
        >
          <Text style={styles.price}>${numericPrice.toFixed(2)}</Text>
        </LinearGradient>
        {numericOriginalPrice > 0 && numericOriginalPrice > numericPrice && (
          <Text style={styles.originalPrice}>${numericOriginalPrice.toFixed(2)}</Text>
        )}
      </View>
    );
  };


  return (
    <TouchableOpacity style={[styles.container, { direction: isRTL ? 'rtl' : 'ltr' }]} onPress={onPress} activeOpacity={0.9}>
      {/* Image Container with Overlay */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: service.image || 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop' }}
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.imageOverlay}
        />
        
        {/* Favorite Button */}
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isRTL ? { left: SPACING[3] } : { right: SPACING[3] }
          ]}
          onPress={onToggleFavorite}
        >
          <LinearGradient
            colors={isFavorite ? ['#DC2626', '#B91C1C'] : ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']}
            style={styles.favoriteGradient}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={18}
              color={isFavorite ? COLORS.white : COLORS.text.primary}
            />
          </LinearGradient>
        </TouchableOpacity>

        {/* Duration Badge */}
        <View style={[
          styles.durationContainer,
          isRTL ? { right: SPACING[3] } : { left: SPACING[3] }
        ]}>
          <LinearGradient
            colors={['#1A1A1A', '#2D2D2D']}
            style={styles.durationBadge}
          >
            <Ionicons name="time-outline" size={12} color="#D4AF37" />
            <Text style={styles.durationText}>{service.duration}min</Text>
          </LinearGradient>
        </View>

        {/* Barber Shop Badge */}
        <View style={[
          styles.barberShopBadge,
          isRTL ? { right: SPACING[3] } : { left: SPACING[3] }
        ]}>
          <LinearGradient
            colors={['rgba(212,175,55,0.95)', 'rgba(184,148,31,0.95)']}
            style={styles.barberShopBadgeGradient}
          >
            <Ionicons name="cut" size={10} color={COLORS.white} />
            <Text style={styles.barberShopBadgeText} numberOfLines={1}>
              {service.barberShopName}
            </Text>
          </LinearGradient>
        </View>

        {/* Unavailable Badge */}
        {!service.isAvailable && (
          <View style={styles.unavailableBadge}>
            <LinearGradient
              colors={['#DC2626', '#B91C1C']}
              style={styles.unavailableGradient}
            >
              <Text style={styles.unavailableText}>Unavailable</Text>
            </LinearGradient>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Service Name */}
        <Text style={[styles.serviceName, { textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={1}>
          {getServiceName(service)}
        </Text>

        {/* Description */}
        <Text style={[styles.description, { textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={2}>
          {getServiceDescription(service)}
        </Text>

        {/* Rating */}
        <View style={[styles.ratingContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {renderRating()}
        </View>

        {/* Price and Book Button */}
        <View style={[styles.bottomRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {renderPrice()}
          
          {showBookButton && service.isAvailable && (
            <Animated.View style={{ transform: [{ scale: animatedScale }] }}>
              <TouchableOpacity
                style={styles.bookButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleBookService();
                }}
              >
                <LinearGradient
                  colors={['#D4AF37', '#B8941F']}
                  style={styles.bookButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Ionicons name="calendar" size={16} color={COLORS.white} />
                  <Text style={styles.bookButtonText}>{t('services.book')}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS['2xl'],
    ...SHADOWS.lg,
    marginVertical: SPACING.xs,
    marginHorizontal: SPACING.xs,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
    backgroundColor: COLORS.gray[100],
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING[3],
    borderRadius: 20,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  favoriteGradient: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationContainer: {
    position: 'absolute',
    bottom: SPACING[3],
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1.5],
    borderRadius: RADIUS.full,
    gap: 4,
  },
  durationText: {
    color: '#D4AF37',
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  barberShopBadge: {
    position: 'absolute',
    top: SPACING[3],
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    maxWidth: '60%',
  },
  barberShopBadgeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    gap: 4,
  },
  barberShopBadgeText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  unavailableBadge: {
    position: 'absolute',
    top: SPACING[3],
    left: '50%',
    transform: [{ translateX: -50 }],
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  unavailableGradient: {
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[1],
  },
  unavailableText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  content: {
    padding: SPACING[4],
    backgroundColor: COLORS.white,
  },
  serviceName: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginBottom: SPACING[1],
    lineHeight: 26,
  },
  description: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
    lineHeight: 20,
    marginBottom: SPACING[3],
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING[3],
    gap: SPACING[1],
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    borderRadius: RADIUS.full,
    gap: 4,
  },
  ratingText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.white,
  },
  reviewsText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.tertiary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
  },
  priceBadge: {
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[1.5],
    borderRadius: RADIUS.lg,
  },
  price: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '800',
    color: '#D4AF37',
  },
  originalPrice: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.tertiary,
    textDecorationLine: 'line-through',
  },
  bookButton: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.button,
  },
  bookButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[2],
    gap: SPACING[1.5],
  },
  bookButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default ServiceCard;
