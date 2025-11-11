import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    Dimensions,
    FlatList,
    Image,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import ServiceCard from '../../components/Service/ServiceCard';
import EmptyState from '../../components/common/EmptyState';
import AnimatedHero from '../../components/common/AnimatedHero';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useColors, useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { apiService } from '../../services/apiService';
import { useAppSelector } from '../../store';
import { Category, Service, BarberShop } from '../../types';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const colors = useColors();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const isDarkMode = theme.isDark;
  
  // Helper function to get translated branch name
  const getBranchName = (shop: BarberShop): string => {
    // Check if name is a translation key (exists in branches.names)
    const branchKeys = ['eliteBarbers', 'classicCuts', 'modernGentleman', 'premiumStyle', 'urbanBarbers'];
    if (branchKeys.includes(shop.name)) {
      return t(`branches.names.${shop.name}` as any);
    }
    return shop.name;
  };

  // Helper function to get translated branch tagline/description
  const getBranchTagline = (shop: BarberShop): string => {
    // Check if description is a translation key (exists in branches.taglines)
    const branchKeys = ['eliteBarbers', 'classicCuts', 'modernGentleman', 'premiumStyle', 'urbanBarbers'];
    if (branchKeys.includes(shop.description)) {
      return t(`branches.taglines.${shop.description}` as any);
    }
    return shop.description;
  };

  // Helper function to get translated service name
  const getServiceName = (service: Service): string => {
    // Check if name is a translation key (exists in services.names)
    const serviceKeys = ['classicHaircut', 'beardTrim', 'hairStyling', 'premiumHaircut', 'fadeCut', 
                         'beardStyling', 'hotTowelShave', 'hairColoring', 'kidsHaircut', 'fullService'];
    if (serviceKeys.includes(service.name)) {
      return t(`services.names.${service.name}` as any);
    }
    return service.name;
  };

  // Helper function to get translated service description
  const getServiceDescription = (service: Service): string => {
    // Check if description is a translation key (exists in services.descriptions)
    const serviceKeys = ['classicHaircut', 'beardTrim', 'hairStyling', 'premiumHaircut', 'fadeCut', 
                         'beardStyling', 'hotTowelShave', 'hairColoring', 'kidsHaircut', 'fullService'];
    if (serviceKeys.includes(service.description)) {
      return t(`services.descriptions.${service.description}` as any);
    }
    return service.description;
  };
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const user = useAppSelector((state) => state.auth.user);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  
  // API data state
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [barberShops, setBarberShops] = useState<BarberShop[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Animate on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Fetch services
        const servicesResponse = await apiService.getServices();
        const serviceImages = [
          'https://images.unsplash.com/photo-1585747860715-2ba37e788b7d?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1562259949-e7e3e3b6b5a8?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1567427017947-545c5f8c16ad?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop',
        ];
        
        if (servicesResponse.success && servicesResponse.data?.items) {
          const normalizedItems: Service[] = servicesResponse.data.items.map((item: any, index: number) => ({
            id: item.id || item._id || '',
            name: item.name || 'Unnamed Service',
            description: item.description || 'Professional barber service',
            image: item.image || item.imageUrl || serviceImages[index % serviceImages.length],
            price: typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0,
            originalPrice: item.originalPrice ? (typeof item.originalPrice === 'number' ? item.originalPrice : parseFloat(item.originalPrice)) : undefined,
            rating: typeof item.rating === 'number' ? item.rating : parseFloat(item.rating) || 4.5,
            reviews: typeof item.reviews === 'number' ? item.reviews : parseInt(item.reviews) || Math.floor(Math.random() * 100) + 10,
            category: (item.category || item.categoryName || 'haircut').toLowerCase(),
            barberShopId: item.barberShopId || item.barberShop?.id || '',
            barberShopName: item.barberShopName || item.barberShop?.name || 'Elite Barbershop',
            duration: typeof item.duration === 'number' ? item.duration : parseInt(item.duration) || 30,
            isAvailable: item.isAvailable !== false,
          }));
          setServices(normalizedItems);
        } else {
          // Mock services for demo
          setServices([
            {
              id: '1',
              name: 'classicHaircut', // Translation key
              description: 'classicHaircut', // Translation key
              image: serviceImages[0],
              price: 25.99,
              rating: 4.8,
              reviews: 120,
              category: 'haircut',
              barberShopId: '1',
              barberShopName: 'Elite Barbershop',
              duration: 30,
              isAvailable: true,
            },
            {
              id: '2',
              name: 'beardTrim', // Translation key
              description: 'beardTrim', // Translation key
              image: serviceImages[1],
              price: 18.99,
              rating: 4.9,
              reviews: 95,
              category: 'beard',
              barberShopId: '1',
              barberShopName: 'Elite Barbershop',
              duration: 20,
              isAvailable: true,
            },
            {
              id: '3',
              name: 'hairStyling', // Translation key
              description: 'hairStyling', // Translation key
              image: serviceImages[2],
              price: 35.99,
              rating: 4.7,
              reviews: 85,
              category: 'styling',
              barberShopId: '1',
              barberShopName: 'Elite Barbershop',
              duration: 45,
              isAvailable: true,
            },
          ]);
        }
        
        // Fetch categories
        const categoriesResponse = await apiService.getCategories();
        if (categoriesResponse.success && categoriesResponse.data) {
          const categoryImages = [
            'https://images.unsplash.com/photo-1585747860715-2ba37e788b7d?w=300&h=200&fit=crop',
            'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&h=200&fit=crop',
            'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&h=200&fit=crop',
            'https://images.unsplash.com/photo-1562259949-e7e3e3b6b5a8?w=300&h=200&fit=crop',
            'https://images.unsplash.com/photo-1567427017947-545c5f8c16ad?w=300&h=200&fit=crop',
          ];
          const categoryIcons = ['cut', 'person', 'sparkles', 'color-palette', 'shield-checkmark'];
          
          const mappedCategories: Category[] = categoriesResponse.data.map((cat: any, index: number) => ({
            id: cat.id,
            name: (cat.name || 'haircut').toLowerCase(), // Use lowercase for translation key
            image: cat.image || categoryImages[index % categoryImages.length],
            icon: cat.icon || categoryIcons[index % categoryIcons.length],
          }));
          setCategories(mappedCategories);
        } else {
          // Default categories if API fails - use lowercase keys for translation
          setCategories([
            { id: '1', name: 'haircut', image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b7d?w=300&h=200&fit=crop', icon: 'cut' },
            { id: '2', name: 'beard', image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&h=200&fit=crop', icon: 'person' },
            { id: '3', name: 'styling', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&h=200&fit=crop', icon: 'sparkles' },
            { id: '4', name: 'coloring', image: 'https://images.unsplash.com/photo-1562259949-e7e3e3b6b5a8?w=300&h=200&fit=crop', icon: 'color-palette' },
          ]);
        }

        // Fetch barber shops
        try {
          const barberShopsResponse = await apiService.getBarberShops();
          const shopImages = [
            'https://images.unsplash.com/photo-1622296244241-b81142c01364?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1585747860715-2ba37e788b7d?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1562259949-e7e3e3b6b5a8?w=400&h=300&fit=crop',
          ];
          
          if (barberShopsResponse.success && barberShopsResponse.data?.items) {
            const shopsWithImages = barberShopsResponse.data.items.map((shop: any, index: number) => ({
              ...shop,
              image: shop.image || shopImages[index % shopImages.length],
            }));
            setBarberShops(shopsWithImages);
          } else {
            // Mock barber shops for demo
            setBarberShops([
              {
                id: '1',
                name: 'eliteBarbers', // Translation key
                description: 'eliteBarbers', // Translation key for tagline
                image: shopImages[0],
                rating: 4.8,
                reviews: 245,
                averageServiceTime: '30-45 min',
                openingHours: {
                  monday: '9:00 AM - 7:00 PM',
                  tuesday: '9:00 AM - 7:00 PM',
                  wednesday: '9:00 AM - 7:00 PM',
                  thursday: '9:00 AM - 7:00 PM',
                  friday: '9:00 AM - 8:00 PM',
                  saturday: '10:00 AM - 6:00 PM',
                  sunday: 'Closed',
                },
                address: {
                  street: '123 Main St',
                  city: 'New York',
                  state: 'NY',
                  zipCode: '10001',
                  latitude: 24.491586,
                  longitude: 39.622504,
                },
                phone: '+1 (555) 123-4567',
                email: 'info@elitebarbershop.com',
                categories: ['haircut', 'beard', 'styling'],
                isOpen: true,
                distance: 1.2,
              },
              {
                id: '2',
                name: 'classicCuts', // Translation key
                description: 'classicCuts', // Translation key for tagline
                image: shopImages[1],
                rating: 4.6,
                reviews: 189,
                averageServiceTime: '25-40 min',
                openingHours: {
                  monday: '8:00 AM - 6:00 PM',
                  tuesday: '8:00 AM - 6:00 PM',
                  wednesday: '8:00 AM - 6:00 PM',
                  thursday: '8:00 AM - 6:00 PM',
                  friday: '8:00 AM - 7:00 PM',
                  saturday: '9:00 AM - 5:00 PM',
                  sunday: 'Closed',
                },
                address: {
                  street: '456 Oak Ave',
                  city: 'New York',
                  state: 'NY',
                  zipCode: '10002',
                  latitude: 24.492586,
                  longitude: 39.623504,
                },
                phone: '+1 (555) 234-5678',
                email: 'contact@classiccuts.com',
                categories: ['haircut', 'shave'],
                isOpen: true,
                distance: 2.5,
              },
            ]);
          }
        } catch (barberShopError) {
          setBarberShops([]);
        }
      } catch (err) {
        if (__DEV__) {
          console.error('Error fetching data from API:', err);
        }
        setError('Failed to load data. Please try again.');
        setServices([]);
        setCategories([]);
        setBarberShops([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle search input changes
  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  // Filter services based on search query and selected category
  const filteredServices = services.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.barberShopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === null || 
      item.category === categories.find(cat => cat.id === selectedCategory)?.name;
    
    return matchesSearch && matchesCategory;
  });

  const CategoryCard = ({ category, index }: { category: Category; index: number }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    
    useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View
        style={[
          styles.categoryCard,
          {
            opacity: cardAnim,
            transform: [
              {
                translateY: cardAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.categoryCardInner,
            selectedCategory === category.id && styles.categoryCardActive,
          ]}
          onPress={() => setSelectedCategory(
            selectedCategory === category.id ? null : category.id
          )}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={
              selectedCategory === category.id
                ? ['#1A1A1A', '#2D2D2D']
                : [colors.surface, colors.surfaceSecondary]
            }
            style={styles.categoryCardGradient}
          >
            <LinearGradient
              colors={
                selectedCategory === category.id
                  ? ['rgba(212,175,55,0.2)', 'rgba(184,148,31,0.1)']
                  : ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']
              }
              style={styles.categoryIconContainer}
            >
              <Ionicons
                name={category.icon as any}
                size={28}
                color={selectedCategory === category.id ? '#D4AF37' : '#1A1A1A'}
              />
            </LinearGradient>
            <Text
              style={[
                styles.categoryText,
                { color: selectedCategory === category.id ? colors.white : colors.text.primary },
                selectedCategory === category.id && styles.categoryTextActive,
              ]}
            >
              {t(`categories.${category.name}`)}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const handleOpenLocation = (shop: BarberShop) => {
    const lat = shop.address?.latitude || (shop.address as any)?.lat || 0;
    const lng = shop.address?.longitude || (shop.address as any)?.lng || 0;
    
    if (lat && lng) {
      // Try to open in device's default maps app
      // For iOS, use Apple Maps; for Android, use Google Maps
      const scheme = Platform.OS === 'ios' 
        ? `maps://maps.apple.com/?q=${lat},${lng}`
        : `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(shop.name)})`;
      
      const url = Platform.OS === 'ios'
        ? scheme
        : `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
      
      Linking.canOpenURL(scheme).then((supported) => {
        if (supported) {
          Linking.openURL(scheme);
        } else {
          // Fallback to Google Maps web
          Linking.openURL(url);
        }
      }).catch((err) => {
        // Fallback to Google Maps web
        Linking.openURL(url).catch(() => {
          Alert.alert('Error', 'Could not open maps application');
          console.error('Error opening maps:', err);
        });
      });
    } else {
      const addressStr = shop.address?.street 
        ? `${shop.address.street}, ${shop.address.city || ''} ${shop.address.state || ''}`.trim()
        : 'Address not available';
      Alert.alert('Location', addressStr);
    }
  };

  const BarberShopCard = ({ shop }: { shop: BarberShop }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    
    useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View
        style={[
          styles.barberShopCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: cardAnim,
            transform: [{
              translateY: cardAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            }],
          },
        ]}
      >
        <TouchableOpacity style={[styles.barberShopCardInner, { flexDirection: isRTL ? 'row-reverse' : 'row' }]} activeOpacity={0.9}>
          <View style={styles.barberShopImageContainer}>
            <Image
              source={{ uri: shop.image || 'https://images.unsplash.com/photo-1622296244241-b81142c01364?w=400&h=300&fit=crop' }}
              style={styles.barberShopImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.6)']}
              style={styles.barberShopImageOverlay}
            />
            <View style={[styles.barberShopStatus, { backgroundColor: colors.white }]}>
              <LinearGradient
                colors={shop.isOpen ? ['#10B981', '#34D399'] : ['#DC2626', '#EF4444']}
                style={styles.statusBadge}
              >
                <View style={[
                  styles.statusIndicator,
                  { backgroundColor: colors.white }
                ]} />
                <Text style={[styles.statusText, { color: colors.white }]}>
                  {shop.isOpen ? t('common.open') : t('common.closed')}
                </Text>
              </LinearGradient>
            </View>
            
            {/* Rating Badge */}
            <View style={[
              styles.barberShopRatingBadge,
              isRTL ? { left: SPACING[2] } : { right: SPACING[2] }
            ]}>
              <LinearGradient
                colors={['#D4AF37', '#B8941F']}
                style={styles.ratingBadgeGradient}
              >
                <Ionicons name="star" size={12} color={colors.white} />
                <Text style={styles.barberShopRatingText}>{shop.rating}</Text>
              </LinearGradient>
            </View>
            
            {/* Location Pin Icon */}
            <TouchableOpacity 
              style={[
                styles.locationPinButton,
                isRTL ? { left: SPACING[2], right: undefined } : { right: SPACING[2], left: undefined }
              ]}
              onPress={() => handleOpenLocation(shop)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#D4AF37', '#B8941F']}
                style={styles.locationPinGradient}
              >
                <Ionicons name="location" size={18} color={colors.white} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
          
          <View style={[styles.barberShopContent, { direction: isRTL ? 'rtl' : 'ltr' }]}>
            <View style={[styles.barberShopHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <Text style={[styles.barberShopName, { color: colors.text.primary, textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={1}>
                {getBranchName(shop)}
              </Text>
              <View style={styles.barberShopVerified}>
                <Ionicons name="checkmark-circle" size={16} color="#D4AF37" />
              </View>
            </View>
            <Text style={[styles.barberShopDescription, { color: colors.text.secondary, textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={2}>
              {getBranchTagline(shop)}
            </Text>
            
            <View style={[styles.barberShopInfo, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.serviceInfo, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <LinearGradient
                  colors={['rgba(212,175,55,0.1)', 'rgba(184,148,31,0.05)']}
                  style={styles.infoBadge}
                >
                  <Ionicons name="time-outline" size={14} color="#D4AF37" />
                  <Text style={[styles.serviceText, { color: colors.text.primary }]}>
                    {t('branches.serviceTime', { time: shop.averageServiceTime })}
                  </Text>
                </LinearGradient>
              </View>
              
              <TouchableOpacity 
                style={[styles.serviceInfo, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                onPress={() => handleOpenLocation(shop)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={['rgba(212,175,55,0.1)', 'rgba(184,148,31,0.05)']}
                  style={styles.infoBadge}
                >
                  <Ionicons name="location" size={14} color="#D4AF37" />
                  <Text style={[styles.serviceText, { color: colors.text.primary }]}>{shop.distance.toFixed(1)} km</Text>
                  <Ionicons name="navigate" size={12} color="#D4AF37" style={styles.navigateIcon} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
            
            {/* Location Pin Button */}
            <TouchableOpacity 
              style={styles.locationButton}
              onPress={() => handleOpenLocation(shop)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#D4AF37', '#B8941F']}
                style={styles.locationButtonGradient}
              >
                <Ionicons name="location" size={16} color={colors.white} />
                <Text style={styles.locationButtonText}>{t('common.getDirections')}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('common.goodMorning');
    if (hour < 17) return t('common.goodAfternoon');
    return t('common.goodEvening');
  };

  return (
    <SafeAreaView style={[
      styles.container, 
      { 
        backgroundColor: colors.background,
      }
    ]} edges={['top']}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="#1A1A1A"
        translucent={false}
      />
      
      {/* Loading Overlay */}
      {isLoading && (
        <View style={[styles.loadingOverlay, { backgroundColor: colors.overlayLight }]}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.text.primary }]}>{t('common.loading')}</Text>
        </View>
      )}
      
      {/* Error Message */}
      {error && (
        <Animated.View 
          style={[
            styles.errorContainer, 
            { 
              backgroundColor: colors.errorSoft,
              borderLeftColor: colors.error,
            },
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
        </Animated.View>
      )}

      <Animated.ScrollView 
        showsVerticalScrollIndicator={false}
        style={[
          styles.scrollView,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
              { scale: scaleAnim },
            ],
          },
        ]}
        contentContainerStyle={{
          paddingHorizontal: 0,
        }}
      >
        {/* Header with Animated Hero */}
        <AnimatedHero>
          <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.headerTop, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.headerUserInfo, { flexDirection: isRTL ? 'row-reverse' : 'row', flex: 1, minWidth: 0 }]}>
                <View style={{ 
                  flexDirection: isRTL ? 'column-reverse' : 'column', 
                  flex: 1, 
                  minWidth: 0, 
                  alignItems: isRTL ? 'flex-end' : 'flex-start',
                  width: '100%',
                }}>
                  <Text style={[styles.welcomeText, { textAlign: isRTL ? 'right' : 'left' }]}>{getGreeting()}</Text>
                  <Text style={[styles.userNameText, { textAlign: isRTL ? 'right' : 'left' }]}>
                    {user?.name || t('common.welcome')}
                  </Text>
                  <Text style={[styles.headerSubtitle, { textAlign: isRTL ? 'right' : 'left', marginTop: 4 }]}>
                    {t('home.title')}
                  </Text>
                </View>
              </View>
              
              <View style={styles.headerActions}>
                <LanguageSwitcher />
                <TouchableOpacity 
                  style={styles.headerButton}
                  onPress={toggleTheme}
                  activeOpacity={0.7}
                >
                  <View style={styles.headerButtonContainer}>
                    <Ionicons 
                      name={isDarkMode ? 'sunny' : 'moon'} 
                      size={20} 
                      color={colors.white} 
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </AnimatedHero>

        {/* Search Bar */}
        <Animated.View 
          style={[
            styles.searchContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <View style={[styles.searchBar, { 
            backgroundColor: colors.card, 
            borderColor: colors.border,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          }]}>
            <Ionicons name="search-outline" size={20} color={colors.text.tertiary} />
            <TextInput
              style={[
                styles.searchInput,
                {
                  color: colors.text.primary,
                  textAlign: isRTL ? 'right' : 'left',
                }
              ]}
              placeholder={t('search.placeholder')}
              placeholderTextColor={colors.text.tertiary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => handleSearchChange('')} activeOpacity={0.7}>
                <Ionicons name="close-circle" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <LinearGradient
              colors={['#D4AF37', '#B8941F']}
              style={styles.filterButtonGradient}
            >
              <Ionicons name="options-outline" size={20} color={colors.white} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Service Categories */}
        <View style={styles.section}>
          <View style={[styles.sectionTitleContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={styles.titleDivider} />
            <Text style={[styles.sectionTitle, { color: colors.text.primary, textAlign: isRTL ? 'right' : 'left' }]}>
              {t('home.serviceCategories')}
            </Text>
            <View style={styles.titleDivider} />
          </View>
          {categories.length === 0 ? (
            <View style={styles.emptyContainer}>
              <LinearGradient
                colors={['rgba(212,175,55,0.1)', 'rgba(184,148,31,0.05)']}
                style={styles.emptyIconContainer}
              >
                <Ionicons name="grid-outline" size={48} color="#D4AF37" />
              </LinearGradient>
              <Text style={[styles.emptyText, { color: colors.text.primary }]}>{t('home.noCategories')}</Text>
            </View>
          ) : (
            <FlatList
              data={categories}
              renderItem={({ item, index }) => <CategoryCard category={item} index={index} />}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesList}
            />
          )}
        </View>

        {/* Featured Services */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.sectionTitleWithIcon, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <LinearGradient
                colors={['#D4AF37', '#B8941F']}
                style={styles.titleIcon}
              >
                <Ionicons name="star" size={18} color={colors.white} />
              </LinearGradient>
              <Text style={[styles.sectionTitle, { color: colors.text.primary, textAlign: isRTL ? 'right' : 'left' }]}>
                {t('home.featuredServices')}
              </Text>
            </View>
            {filteredServices.length > 0 && (
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={[styles.seeAllText, { color: colors.primary }]}>{t('common.seeAll')}</Text>
              </TouchableOpacity>
            )}
          </View>
          
          {filteredServices.length === 0 ? (
            <View style={styles.emptyContainer}>
              <LinearGradient
                colors={['rgba(212,175,55,0.1)', 'rgba(184,148,31,0.05)']}
                style={styles.emptyIconContainer}
              >
                <Ionicons name="cut-outline" size={64} color="#D4AF37" />
              </LinearGradient>
              <Text style={[styles.emptyText, { color: colors.text.primary }]}>
                {searchQuery || selectedCategory ? t('common.noResults') : t('home.noServices')}
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.text.secondary }]}>
                {searchQuery || selectedCategory 
                  ? t('common.tryAgain')
                  : t('common.tryAgain')}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredServices}
              renderItem={({ item }) => (
                <Animated.View 
                  style={styles.serviceCardContainer}
                >
                  <ServiceCard
                    service={item}
                    onPress={() => router.push('/(tabs)/booking')}
                    onBookService={() => router.push({
                      pathname: '/(tabs)/booking',
                      params: { serviceId: item.id, serviceName: item.name }
                    })}
                    onToggleFavorite={() => console.log('Toggle favorite:', item.name)}
                    isFavorite={false}
                  />
                </Animated.View>
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.serviceList}
              style={{ direction: isRTL ? 'rtl' : 'ltr' }}
            />
          )}
        </View>

        {/* Nearby Branches */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.sectionTitleWithIcon, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <LinearGradient
                colors={['#1A1A1A', '#2D2D2D']}
                style={styles.titleIcon}
              >
                <Ionicons name="location" size={18} color="#D4AF37" />
              </LinearGradient>
              <Text style={[styles.sectionTitle, { color: colors.text.primary, textAlign: isRTL ? 'right' : 'left' }]}>
                {t('home.nearbyBranches')}
              </Text>
            </View>
            {barberShops.length > 0 && (
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={[styles.seeAllText, { color: colors.primary }]}>{t('common.seeAll')}</Text>
              </TouchableOpacity>
            )}
          </View>
          
          {barberShops.length === 0 ? (
            <View style={styles.emptyContainer}>
              <LinearGradient
                colors={['rgba(212,175,55,0.1)', 'rgba(184,148,31,0.05)']}
                style={styles.emptyIconContainer}
              >
                <Ionicons name="cut-outline" size={48} color="#D4AF37" />
              </LinearGradient>
              <Text style={[styles.emptyText, { color: colors.text.primary }]}>{t('home.noBranches')}</Text>
            </View>
          ) : (
            barberShops.map((shop) => (
              <BarberShopCard key={shop.id} shop={shop} />
            ))
          )}
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    width: '100%',
    paddingHorizontal: SPACING[4],
    paddingTop: SPACING[2],
    paddingBottom: SPACING[6],
    ...SHADOWS.lg,
    zIndex: 100,
    elevation: 100,
    position: 'relative',
    overflow: 'visible',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    zIndex: 100,
    elevation: 100,
    overflow: 'visible',
    paddingTop: SPACING[2],
    marginBottom: SPACING[4],
  },
  headerUserInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING[2],
    flex: 1,
    minWidth: 0,
  },
  avatarContainer: {
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  avatarGradient: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: FONTS.sizes.sm,
    color: '#FFFFFF',
    opacity: 0.8,
    fontWeight: '400',
  },
  userNameText: {
    fontSize: FONTS.sizes['2xl'],
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: SPACING[1],
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING[2],
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    elevation: 100,
    flexShrink: 0,
  },
  headerButton: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    ...SHADOWS.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 103,
    elevation: 103,
  },
  headerButtonContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 104,
    elevation: 104,
  },
  headerSubtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING[2],
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.base,
    color: '#FFFFFF',
    fontWeight: '500',
    opacity: 0.9,
    lineHeight: 20,
    letterSpacing: 0.3,
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    marginTop: -SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.base,
    height: 50,
    borderWidth: 1,
    ...SHADOWS.base,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sizes.base,
  },
  filterButton: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.base,
  },
  filterButtonGradient: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.base,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
    marginBottom: SPACING.base,
  },
  titleDivider: {
    flex: 1,
    height: 2,
    backgroundColor: '#D4AF37',
    borderRadius: RADIUS.full,
    opacity: 0.3,
  },
  sectionTitleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
  },
  titleIcon: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  seeAllText: {
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
  categoriesList: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
  },
  categoryCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  categoryCardInner: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  categoryCardActive: {
    ...SHADOWS.base,
  },
  categoryCardGradient: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    minWidth: 80,
    gap: 4,
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    overflow: 'hidden',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  serviceList: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
  },
  serviceCardContainer: {
    width: width * 0.75,
  },
  barberShopCard: {
    borderRadius: RADIUS.xl,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.base,
    borderWidth: 1,
    ...SHADOWS.md,
    overflow: 'hidden',
  },
  barberShopCardInner: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
  },
  barberShopImageContainer: {
    position: 'relative',
    width: 120,
    height: 120,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  barberShopImage: {
    width: '100%',
    height: '100%',
  },
  barberShopImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  barberShopRatingBadge: {
    position: 'absolute',
    bottom: SPACING[2],
    right: SPACING[2],
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  ratingBadgeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    gap: 4,
  },
  barberShopRatingText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  locationPinButton: {
    position: 'absolute',
    top: SPACING[2],
    right: SPACING[2],
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  locationPinGradient: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barberShopHeader: {
    marginBottom: SPACING[1],
  },
  barberShopNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[1],
  },
  barberShopVerified: {
    marginLeft: SPACING[1],
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[1],
    marginBottom: SPACING[2],
    paddingVertical: SPACING[1],
  },
  addressText: {
    fontSize: FONTS.sizes.sm,
    flex: 1,
  },
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    borderRadius: RADIUS.md,
    gap: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    gap: 4,
  },
  barberShopStatus: {
    position: 'absolute',
    top: SPACING.xs,
    left: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  statusIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  barberShopContent: {
    flex: 1,
    padding: SPACING.base,
    justifyContent: 'space-between',
  },
  barberShopName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
    marginBottom: 0,
    letterSpacing: 0.3,
  },
  barberShopDescription: {
    fontSize: FONTS.sizes.sm,
    marginBottom: SPACING[2],
    lineHeight: 18,
  },
  barberShopInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
    flexWrap: 'wrap',
    marginBottom: SPACING[2],
  },
  navigateIcon: {
    marginLeft: 4,
  },
  locationButton: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    marginTop: SPACING[2],
    ...SHADOWS.sm,
  },
  locationButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING[2],
    paddingHorizontal: SPACING[3],
    gap: SPACING[1],
  },
  locationButtonText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  serviceText: {
    fontSize: FONTS.sizes.xs,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingText: {
    marginTop: 12,
    fontSize: FONTS.sizes.base,
    fontWeight: '500',
  },
  errorContainer: {
    margin: 16,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  errorText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
  },
  emptyContainer: {
    paddingVertical: SPACING['3xl'],
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.base,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.base,
  },
  emptyText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    marginTop: SPACING.base,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: FONTS.sizes.base,
    marginTop: SPACING[2],
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default HomeScreen;
