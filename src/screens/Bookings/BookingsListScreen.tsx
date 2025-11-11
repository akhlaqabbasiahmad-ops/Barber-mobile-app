import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/apiService';
import { useLanguage } from '../../contexts/LanguageContext';

interface Booking {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  services: Array<{
    id: string;
    serviceId: string;
    serviceName: string;
  }>;
}

const BookingsListScreen: React.FC = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchBookings = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getBookings({
        page: 1,
        limit: 50,
      });

      if (response.success && response.data) {
        setBookings(response.data.bookings || []);
      } else {
        Alert.alert(t('common.error'), response.error || 'Failed to fetch bookings');
      }
    } catch (error: any) {
      Alert.alert(t('common.error'), error.message || 'Failed to fetch bookings');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [t]);

  useFocusEffect(
    useCallback(() => {
      fetchBookings();
    }, [fetchBookings])
  );

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchBookings();
  }, [fetchBookings]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return COLORS.success;
      case 'cancelled':
        return COLORS.error;
      case 'completed':
        return COLORS.info;
      default:
        return COLORS.warning;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return t('booking.status.pending') || 'Pending';
      case 'confirmed':
        return t('booking.status.confirmed') || 'Confirmed';
      case 'cancelled':
        return t('booking.status.cancelled') || 'Cancelled';
      case 'completed':
        return t('booking.status.completed') || 'Completed';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (timeString: string) => {
    // Handle both HH:MM:SS and HH:MM formats
    const time = timeString.split(':');
    const hours = parseInt(time[0]);
    const minutes = time[1];
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes} ${ampm}`;
  };

  const renderBookingItem = ({ item }: { item: Booking }) => {
    return (
      <TouchableOpacity
        style={[styles.bookingCard, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
        activeOpacity={0.9}
      >
        <View style={styles.bookingContent}>
          <View style={styles.bookingHeader}>
            <View style={styles.bookingInfo}>
              <Text style={styles.bookingId}>
                {t('booking.orderId') || 'Booking'} #{item.id.substring(0, 8)}
              </Text>
              <Text style={styles.bookingDate}>
                {formatDate(item.date)} • {formatTime(item.time)}
              </Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(item.status) + '20' },
              ]}
            >
              <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                {getStatusLabel(item.status)}
              </Text>
            </View>
          </View>

          <View style={styles.servicesContainer}>
            <Text style={styles.servicesTitle}>
              {t('booking.selectedServices') || 'Services'}:
            </Text>
            {item.services.map((service, index) => (
              <View
                key={index}
                style={[styles.serviceItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
              >
                <Ionicons name="checkmark-circle" size={16} color={COLORS.secondary} />
                <Text style={styles.serviceName}>{service.serviceName}</Text>
              </View>
            ))}
          </View>

          {item.notes && (
            <View style={styles.notesContainer}>
              <Ionicons name="information-circle-outline" size={16} color={COLORS.gray[500]} />
              <Text style={styles.notesText}>{item.notes}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="calendar-outline" size={64} color={COLORS.gray[400]} />
      <Text style={styles.emptyTitle}>
        {t('booking.noBookings') || 'No Bookings Yet'}
      </Text>
      <Text style={styles.emptyText}>
        {t('booking.noBookingsDescription') ||
          'You haven\'t made any bookings yet. Book your first appointment to see it here.'}
      </Text>
      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => router.push('/(tabs)/booking')}
      >
        <LinearGradient
          colors={[COLORS.secondary, COLORS.secondaryDark]}
          style={styles.bookButtonGradient}
        >
          <Ionicons name="calendar" size={20} color={COLORS.white} />
          <Text style={styles.bookButtonText}>
            {t('booking.bookButton') || 'Book Appointment'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  if (isLoading && bookings.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>
            {t('common.loading') || 'Loading bookings...'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {t('tabs.orders') || 'My Bookings'}
        </Text>
      </View>

      {/* Bookings List */}
      <FlatList
        data={bookings}
        renderItem={renderBookingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={!isLoading ? renderEmptyState : null}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[4],
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING[3],
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
  },
  listContainer: {
    padding: SPACING[4],
    flexGrow: 1,
  },
  bookingCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING[4],
    marginBottom: SPACING[4],
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    ...SHADOWS.md,
  },
  bookingContent: {
    flex: 1,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING[3],
  },
  bookingInfo: {
    flex: 1,
  },
  bookingId: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING[1],
  },
  bookingDate: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[1.5],
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
  },
  servicesContainer: {
    marginBottom: SPACING[2],
    paddingTop: SPACING[3],
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  servicesTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: SPACING[2],
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING[1.5],
    gap: SPACING[2],
  },
  serviceName: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
  },
  notesContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: SPACING[2],
    padding: SPACING[3],
    backgroundColor: COLORS.gray[50],
    borderRadius: RADIUS.lg,
    gap: SPACING[2],
  },
  notesText: {
    flex: 1,
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING[6],
  },
  emptyTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontWeight: '700',
    color: COLORS.text.primary,
    marginTop: SPACING[4],
    marginBottom: SPACING[2],
  },
  emptyText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING[6],
  },
  bookButton: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  bookButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING[6],
    paddingVertical: SPACING[4],
    gap: SPACING[2],
  },
  bookButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default BookingsListScreen;

